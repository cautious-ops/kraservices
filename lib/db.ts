import { Pool } from 'pg';
import { SERVICES, type KraService } from '../src/data/services.ts';

declare global {
  // Cached across warm Vercel serverless invocations to prevent connection pool exhaustion
  var __mwashPgPool: Pool | undefined;
  var __mwashCatalogCache: { data: KraService[]; expiresAt: number } | undefined;
  var __mwashSchemaReady: boolean | undefined;
}

const CATALOG_CACHE_TTL_MS = 5 * 60 * 1000;

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.trim().length > 0);
}

/**
 * Serverless-optimized connection pooler.
 * Reuses a single Pool instance on globalThis across warm Lambda invocations,
 * caps pool size (`max: 3`), and enforces short idle/connect timeouts.
 */
export function getDbPool(): Pool | null {
  if (!isDatabaseConfigured()) {
    return null;
  }

  if (!globalThis.__mwashPgPool) {
    const connectionString = process.env.DATABASE_URL!;
    const requiresSsl =
      process.env.NODE_ENV === 'production' ||
      connectionString.includes('sslmode=require') ||
      connectionString.includes('neon.tech') ||
      connectionString.includes('supabase.co');

    globalThis.__mwashPgPool = new Pool({
      connectionString,
      max: 3,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 5_000,
      allowExitOnIdle: true,
      ssl: requiresSsl ? { rejectUnauthorized: false } : undefined,
    });

    globalThis.__mwashPgPool.on('error', (err) => {
      console.error('Unexpected PostgreSQL pool error:', err.message);
    });
  }

  return globalThis.__mwashPgPool;
}

async function ensureTables(pool: Pool): Promise<void> {
  if (globalThis.__mwashSchemaReady) {
    return;
  }

  await pool.query(`
    CREATE TABLE IF NOT EXISTS services (
      slug VARCHAR(120) PRIMARY KEY,
      category VARCHAR(120) NOT NULL,
      icon VARCHAR(64) NOT NULL,
      name VARCHAR(180) NOT NULL,
      price INTEGER NOT NULL,
      turnaround VARCHAR(120) NOT NULL DEFAULT 'Under 10 mins',
      title TEXT NOT NULL,
      meta TEXT NOT NULL,
      keywords JSONB NOT NULL DEFAULT '[]'::jsonb,
      h1 TEXT NOT NULL,
      intro TEXT NOT NULL,
      description TEXT NOT NULL,
      deadline_note TEXT NOT NULL DEFAULT '',
      common_issues JSONB NOT NULL DEFAULT '[]'::jsonb,
      who JSONB NOT NULL DEFAULT '[]'::jsonb,
      requirements JSONB NOT NULL DEFAULT '[]'::jsonb,
      steps JSONB NOT NULL DEFAULT '[]'::jsonb,
      faqs JSONB NOT NULL DEFAULT '[]'::jsonb,
      sort_order INTEGER NOT NULL DEFAULT 0,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    ALTER TABLE services ADD COLUMN IF NOT EXISTS keywords JSONB NOT NULL DEFAULT '[]'::jsonb;
    ALTER TABLE services ADD COLUMN IF NOT EXISTS turnaround VARCHAR(120) NOT NULL DEFAULT 'Under 10 mins';
    ALTER TABLE services ADD COLUMN IF NOT EXISTS deadline_note TEXT NOT NULL DEFAULT '';
    ALTER TABLE services ADD COLUMN IF NOT EXISTS common_issues JSONB NOT NULL DEFAULT '[]'::jsonb;

    CREATE TABLE IF NOT EXISTS service_inquiries (
      id BIGSERIAL PRIMARY KEY,
      reference_code VARCHAR(32) NOT NULL,
      service_slug VARCHAR(120) NOT NULL,
      service_name VARCHAR(180) NOT NULL,
      client_name VARCHAR(120) NOT NULL,
      phone VARCHAR(32) NOT NULL,
      details JSONB NOT NULL DEFAULT '{}'::jsonb,
      notes TEXT DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    ALTER TABLE service_inquiries ADD COLUMN IF NOT EXISTS details JSONB NOT NULL DEFAULT '{}'::jsonb;
  `);

  globalThis.__mwashSchemaReady = true;
}

/**
 * Fetches services from PostgreSQL when DATABASE_URL is configured,
 * with a 5-minute warm-invocation TTL cache and instant static fallback.
 */
export async function getCatalogServices(): Promise<{
  services: KraService[];
  source: 'database-cache' | 'database' | 'static-fallback';
}> {
  const now = Date.now();
  if (globalThis.__mwashCatalogCache && globalThis.__mwashCatalogCache.expiresAt > now) {
    return {
      services: globalThis.__mwashCatalogCache.data,
      source: isDatabaseConfigured() ? 'database-cache' : 'static-fallback',
    };
  }

  const pool = getDbPool();
  if (!pool) {
    return { services: SERVICES, source: 'static-fallback' };
  }

  try {
    await ensureTables(pool);
    const { rows } = await pool.query(`
      SELECT slug, category, icon, name, price, turnaround, title, meta, keywords, h1, intro, description, deadline_note, common_issues, who, requirements, steps, faqs
      FROM services
      ORDER BY sort_order ASC, name ASC
    `);

    if (rows.length > 0) {
      const mapped: KraService[] = rows.map((row) => {
        const staticMatch = SERVICES.find((s) => s.slug === String(row.slug));
        const rowKeywords =
          Array.isArray(row.keywords) && row.keywords.length > 0
            ? row.keywords
            : staticMatch?.keywords ?? [];
        const rowIssues =
          Array.isArray(row.common_issues) && row.common_issues.length > 0
            ? row.common_issues
            : staticMatch?.commonIssues ?? [];
        return {
          slug: String(row.slug),
          category: row.category,
          icon: String(row.icon),
          name: String(row.name),
          price: Number(row.price),
          turnaround: String(row.turnaround || staticMatch?.turnaround || 'Under 10 mins'),
          title: String(row.title),
          meta: String(row.meta),
          keywords: rowKeywords,
          h1: String(row.h1),
          intro: String(row.intro),
          description: String(row.description),
          deadlineNote: String(row.deadline_note || staticMatch?.deadlineNote || ''),
          commonIssues: rowIssues,
          who: Array.isArray(row.who) ? row.who : [],
          requirements: Array.isArray(row.requirements) ? row.requirements : [],
          steps: Array.isArray(row.steps) ? row.steps : [],
          faqs: Array.isArray(row.faqs) ? row.faqs : [],
        };
      });
      globalThis.__mwashCatalogCache = { data: mapped, expiresAt: now + CATALOG_CACHE_TTL_MS };
      return { services: mapped, source: 'database' };
    }

    // Seed static catalog if table is newly created and empty
    for (let i = 0; i < SERVICES.length; i++) {
      const s = SERVICES[i];
      await pool.query(
        `
          INSERT INTO services (slug, category, icon, name, price, turnaround, title, meta, keywords, h1, intro, description, deadline_note, common_issues, who, requirements, steps, faqs, sort_order)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, $10, $11, $12, $13, $14::jsonb, $15::jsonb, $16::jsonb, $17::jsonb, $18::jsonb, $19)
          ON CONFLICT (slug) DO NOTHING
        `,
        [
          s.slug,
          s.category,
          s.icon,
          s.name,
          s.price,
          s.turnaround,
          s.title,
          s.meta,
          JSON.stringify(s.keywords),
          s.h1,
          s.intro,
          s.description,
          s.deadlineNote,
          JSON.stringify(s.commonIssues),
          JSON.stringify(s.who),
          JSON.stringify(s.requirements),
          JSON.stringify(s.steps),
          JSON.stringify(s.faqs),
          i + 1,
        ]
      );
    }

    globalThis.__mwashCatalogCache = { data: SERVICES, expiresAt: now + CATALOG_CACHE_TTL_MS };
    return { services: SERVICES, source: 'database' };
  } catch (error) {
    console.warn('Database catalog lookup fell back to static catalog:', (error as Error).message);
    return { services: SERVICES, source: 'static-fallback' };
  }
}

export interface InquiryPayload {
  serviceSlug: string;
  serviceName: string;
  clientName: string;
  phone: string;
  details?: Record<string, string>;
  notes?: string;
}

export async function saveServiceInquiry(
  payload: InquiryPayload
): Promise<{ referenceCode: string; persistedToDb: boolean }> {
  const referenceCode = `MW-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
  const pool = getDbPool();

  if (!pool) {
    return { referenceCode, persistedToDb: false };
  }

  try {
    await ensureTables(pool);
    await pool.query(
      `
        INSERT INTO service_inquiries (reference_code, service_slug, service_name, client_name, phone, details, notes)
        VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7)
      `,
      [
        referenceCode,
        payload.serviceSlug,
        payload.serviceName,
        payload.clientName,
        payload.phone,
        JSON.stringify(payload.details ?? {}),
        payload.notes ?? '',
      ]
    );
    return { referenceCode, persistedToDb: true };
  } catch (error) {
    console.warn('Failed to persist inquiry to PostgreSQL:', (error as Error).message);
    return { referenceCode, persistedToDb: false };
  }
}

export async function pingDatabase(): Promise<{
  configured: boolean;
  connected: boolean;
  latencyMs: number | null;
}> {
  const pool = getDbPool();
  if (!pool) {
    return { configured: false, connected: false, latencyMs: null };
  }

  const start = Date.now();
  try {
    await pool.query('SELECT 1');
    return { configured: true, connected: true, latencyMs: Date.now() - start };
  } catch {
    return { configured: true, connected: false, latencyMs: null };
  }
}
