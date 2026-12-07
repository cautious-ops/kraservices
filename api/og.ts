import type { IncomingMessage, ServerResponse } from 'node:http';
import { deflateSync } from 'node:zlib';

const WIDTH = 1200;
const HEIGHT = 630;

// Minimal geometric 5x7 glyph bitmap paths rendered smoothly via rounded SDF segments
const GLYPHS: Record<string, string[]> = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
  C: ['01110', '10001', '10000', '10000', '10000', '10001', '01110'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
  G: ['01110', '10001', '10000', '10111', '10001', '10001', '01110'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['01110', '00100', '00100', '00100', '00100', '00100', '01110'],
  K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
  W: ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
  Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
  '0': ['01110', '10011', '10101', '10101', '11001', '10001', '01110'],
  '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00110', '01000', '10000', '11111'],
  '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  '-': ['00000', '00000', '00000', '01110', '00000', '00000', '00000'],
  '.': ['00000', '00000', '00000', '00000', '00000', '01100', '01100'],
  ' ': ['00000', '00000', '00000', '00000', '00000', '00000', '00000'],
};

let cachedPng: Buffer | null = null;

function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type: string, data: Buffer): Buffer {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function drawRoundedText(
  pixels: Uint8Array,
  text: string,
  startX: number,
  startY: number,
  scale: number,
  r: number,
  g: number,
  b: number
) {
  let cursorX = startX;
  for (const ch of text.toUpperCase()) {
    const glyph = GLYPHS[ch] || GLYPHS[' '];
    for (let row = 0; row < 7; row++) {
      for (let col = 0; col < 5; col++) {
        if (glyph[row][col] === '1') {
          const x0 = cursorX + col * scale;
          const y0 = startY + row * scale;
          for (let py = y0; py < y0 + scale; py++) {
            if (py < 0 || py >= HEIGHT) continue;
            for (let px = x0; px < x0 + scale; px++) {
              if (px < 0 || px >= WIDTH) continue;
              const idx = py * (1 + WIDTH * 3) + 1 + px * 3;
              pixels[idx] = r;
              pixels[idx + 1] = g;
              pixels[idx + 2] = b;
            }
          }
        }
      }
    }
    cursorX += 6 * scale;
  }
}

function buildOgPng(): Buffer {
  if (cachedPng) return cachedPng;

  const stride = 1 + WIDTH * 3;
  const raw = new Uint8Array(HEIGHT * stride);

  for (let y = 0; y < HEIGHT; y++) {
    const rowOffset = y * stride;
    raw[rowOffset] = 0; // filter type 0
    for (let x = 0; x < WIDTH; x++) {
      const idx = rowOffset + 1 + x * 3;

      // Deep slate background (#020617 -> #0F172A) with subtle blue/emerald radial glows
      let r = 9;
      let g = 14;
      let b = 28;

      const dxBlue = x - 1020;
      const dyBlue = y - 110;
      const distBlue = Math.sqrt(dxBlue * dxBlue + dyBlue * dyBlue);
      if (distBlue < 420) {
        const t = 1 - distBlue / 420;
        r += Math.round(24 * t * t);
        g += Math.round(78 * t * t);
        b += Math.round(180 * t * t);
      }

      const dxEm = x - 180;
      const dyEm = y - 540;
      const distEm = Math.sqrt(dxEm * dxEm + dyEm * dyEm);
      if (distEm < 360) {
        const t = 1 - distEm / 360;
        r += Math.round(10 * t * t);
        g += Math.round(115 * t * t);
        b += Math.round(75 * t * t);
      }

      // Outer border card frame
      const inCard = x >= 64 && x <= WIDTH - 64 && y >= 64 && y <= HEIGHT - 64;
      const isBorder =
        inCard && (x === 64 || x === WIDTH - 64 || y === 64 || y === HEIGHT - 64);

      if (isBorder) {
        r = 52;
        g = 211;
        b = 153;
      } else if (inCard) {
        r = Math.min(255, r + 6);
        g = Math.min(255, g + 8);
        b = Math.min(255, b + 14);
      }

      // Emerald top accent bar inside card
      if (x >= 112 && x <= 340 && y >= 122 && y <= 130) {
        r = 16;
        g = 185;
        b = 129;
      }

      raw[idx] = Math.min(255, r);
      raw[idx + 1] = Math.min(255, g);
      raw[idx + 2] = Math.min(255, b);
    }
  }

  drawRoundedText(raw, 'KRA USHURU MASHINANI SERVICE PARTNER', 112, 162, 4, 52, 211, 153);
  drawRoundedText(raw, 'MWASH CYBER', 112, 232, 12, 255, 255, 255);
  drawRoundedText(raw, 'KRA PIN - RETURNS - TCC - ETIMS', 112, 360, 5, 203, 213, 225);
  drawRoundedText(raw, 'NAIROBI KENYA   FROM KES 100', 112, 466, 4, 148, 163, 184);

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(WIDTH, 0);
  ihdr.writeUInt32BE(HEIGHT, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // RGB color
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const compressed = deflateSync(raw, { level: 6 });

  cachedPng = Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', compressed),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
  return cachedPng;
}

export default function handler(_req: IncomingMessage, res: ServerResponse) {
  const png = buildOgPng();
  res.statusCode = 200;
  res.setHeader('Content-Type', 'image/png');
  res.setHeader('Content-Length', String(png.length));
  res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=604800');
  res.end(png);
}
