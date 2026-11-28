<?php
/**
 * ============================================================
 * MWASH CYBER — KRA SERVICES SEO LANDING PAGE SYSTEM
 * ============================================================
 *
 * Upload ONLY this file as:
 *
 *     index.php
 *
 * The file automatically creates:
 *
 *     .htaccess
 *     sitemap.xml
 *     robots.txt
 *
 * Site:
 *     https://kraservices.mwashcyber.co.ke
 *
 * ============================================================
 */

declare(strict_types=1);

/* ============================================================
   CONFIGURATION
   ============================================================ */

const SITE_URL = 'https://kraservices.mwashcyber.co.ke';
const SITE_NAME = 'Mwash Cyber';
const BUSINESS_NAME = 'Mr Izzla Technologies';
const BUSINESS_LOCATION = 'Nairobi, Kenya';
const WHATSAPP_NUMBER = '254707637143';

const BUSINESS_HOURS = 'Monday to Sunday, 8:00 AM - 9:30 PM';


/* ============================================================
   SERVICE DATA
   ============================================================ */

$services = [

    'kra-pin-registration' => [
        'category' => 'KRA PIN & Registration',
        'icon' => 'fa-id-card',
        'name' => 'KRA PIN Registration',
        'price' => 100,

        'title' => 'KRA PIN Registration Kenya | Get Your KRA PIN | Mwash Cyber',

        'meta' => 'Need a KRA PIN in Kenya? Mwash Cyber assists with KRA PIN registration and PIN certificate processing. Service fee KES 100.',

        'h1' => 'KRA PIN Registration Service in Kenya',

        'intro' => 'Need to register for a KRA PIN? Mwash Cyber assists individuals and businesses with the KRA PIN registration process and helps you obtain your KRA PIN certificate.',

        'description' => 'A KRA PIN is commonly required when accessing various government, employment, financial and business services in Kenya. If you need help registering for a KRA PIN, our team can guide you through the required process.',

        'who' => [
            'People applying for a KRA PIN for the first time',
            'Individuals who need a KRA PIN certificate',
            'People who need assistance navigating iTax registration',
            'Businesses and individuals requiring KRA registration assistance'
        ],

        'requirements' => [
            'Valid identification details',
            'An active mobile phone number',
            'A working email address',
            'Additional information requested during registration'
        ],

        'steps' => [
            'Contact Mwash Cyber through WhatsApp',
            'Provide the information required for registration',
            'We assist with the KRA PIN registration process',
            'Receive confirmation and your KRA PIN details'
        ],

        'faqs' => [
            [
                'q' => 'How much does KRA PIN registration cost?',
                'a' => 'Mwash Cyber service assistance for KRA PIN registration is KES 100. Any government charges, penalties or other applicable fees are separate.'
            ],
            [
                'q' => 'Can you help me get my KRA PIN certificate?',
                'a' => 'Yes. We can assist with the registration process and help you access your KRA PIN certificate where applicable.'
            ],
            [
                'q' => 'What do I need for KRA PIN registration?',
                'a' => 'You will generally need identification details, a mobile number, an email address and other information required during the registration process.'
            ]
        ]
    ],


    'kra-pin-retrieval' => [
        'category' => 'KRA PIN & Registration',
        'icon' => 'fa-file-circle-check',
        'name' => 'KRA PIN Retrieval',
        'price' => 100,

        'title' => 'KRA PIN Retrieval Kenya | Download KRA PIN Certificate | Mwash Cyber',

        'meta' => 'Lost your KRA PIN certificate? Get KRA PIN retrieval assistance in Kenya from Mwash Cyber. Download or recover your KRA PIN certificate.',

        'h1' => 'KRA PIN Retrieval & Certificate Download',

        'intro' => 'Lost your KRA PIN certificate or cannot find your KRA PIN details? Mwash Cyber can assist you with KRA PIN retrieval and certificate access.',

        'description' => 'If you already have a KRA PIN but have misplaced your certificate, our KRA PIN retrieval service can help you navigate the process of recovering your details and obtaining the certificate.',

        'who' => [
            'People who have lost their KRA PIN certificate',
            'People who know their PIN but need a new certificate',
            'People who cannot locate their previous KRA documents',
            'Anyone who needs assistance retrieving KRA PIN information'
        ],

        'requirements' => [
            'Your identification details',
            'KRA PIN details if available',
            'An active phone number',
            'Email address where applicable'
        ],

        'steps' => [
            'Contact us through WhatsApp',
            'Confirm the details required for verification',
            'We assist with the KRA PIN retrieval process',
            'Receive your available KRA PIN information or certificate'
        ],

        'faqs' => [
            [
                'q' => 'Can I retrieve my KRA PIN if I lost the certificate?',
                'a' => 'Yes. If you already have a KRA PIN, we can assist you with the process of retrieving your PIN details or certificate.'
            ],
            [
                'q' => 'How much is KRA PIN retrieval?',
                'a' => 'Mwash Cyber charges KES 100 for KRA PIN retrieval assistance.'
            ],
            [
                'q' => 'Do I need to know my KRA PIN?',
                'a' => 'Not necessarily. We can discuss the available retrieval options based on the identification information you have.'
            ]
        ]
    ],


    'kra-email-change' => [
        'category' => 'KRA PIN & Registration',
        'icon' => 'fa-envelope-circle-check',
        'name' => 'KRA Email Change',
        'price' => 150,

        'title' => 'KRA Email Change Kenya | Change Email on iTax | Mwash Cyber',

        'meta' => 'Need a KRA email change? Mwash Cyber assists taxpayers with changing the email linked to their KRA iTax account. Service fee KES 150.',

        'h1' => 'KRA Email Change Service in Kenya',

        'intro' => 'Need to change the email address linked to your KRA iTax account? Mwash Cyber provides assistance with the KRA email change process.',

        'description' => 'If you no longer use the email address connected to your KRA account, changing your email can be important for receiving tax notifications and accessing your account. We assist taxpayers through the applicable KRA process.',

        'who' => [
            'People who no longer have access to their old KRA email',
            'Taxpayers who want to update their email address',
            'People experiencing problems receiving KRA emails',
            'People who need assistance updating their iTax contact details'
        ],

        'requirements' => [
            'Your KRA PIN',
            'A valid new email address',
            'Identification information where required',
            'An active phone number'
        ],

        'steps' => [
            'Contact Mwash Cyber on WhatsApp',
            'Provide your KRA PIN and new email address',
            'We guide you through the applicable email update process',
            'Confirm that the new email address has been updated where applicable'
        ],

        'faqs' => [
            [
                'q' => 'How do I change my KRA email address?',
                'a' => 'The email linked to your KRA iTax account can be updated through the applicable KRA process. Mwash Cyber can assist you with the procedure.'
            ],
            [
                'q' => 'How much does KRA email change cost?',
                'a' => 'Mwash Cyber charges KES 150 for KRA email change assistance.'
            ],
            [
                'q' => 'Can you change my KRA email if I cannot access the old email?',
                'a' => 'Depending on your account situation, there are applicable verification procedures. Contact us and we will guide you through the available process.'
            ],
            [
                'q' => 'How long does KRA email change take?',
                'a' => 'Routine requests may be completed the same day, but the actual turnaround can depend on verification and KRA system availability.'
            ]
        ]
    ],


    'nil-returns-filing' => [
        'category' => 'KRA Returns & Filing',
        'icon' => 'fa-file-invoice',
        'name' => 'KRA Nil Returns Filing',
        'price' => 100,

        'title' => 'KRA Nil Returns Filing Kenya | File Nil Returns Online | Mwash Cyber',

        'meta' => 'Need to file KRA nil returns in Kenya? Mwash Cyber assists eligible taxpayers with nil return filing on iTax. Service fee KES 100.',

        'h1' => 'KRA Nil Returns Filing Service',

        'intro' => 'Need help filing your KRA nil returns? Mwash Cyber assists eligible taxpayers with filing nil returns through the applicable KRA process.',

        'description' => 'If you have a KRA tax obligation that requires a return but have no income or information to declare for the relevant period, you may need to file a nil return. We can assist with the filing process.',

        'who' => [
            'Eligible taxpayers with no income to declare',
            'Students and unemployed taxpayers with applicable obligations',
            'Taxpayers who need assistance filing nil returns',
            'People who want help keeping their KRA filing status up to date'
        ],

        'requirements' => [
            'KRA PIN',
            'iTax login details where required',
            'Relevant return period information',
            'Confirmation that a nil return is applicable'
        ],

        'steps' => [
            'Contact us through WhatsApp',
            'Confirm your KRA PIN and return details',
            'We assist with the applicable nil return',
            'Receive confirmation of the filing'
        ],

        'faqs' => [
            [
                'q' => 'How much does KRA nil return filing cost?',
                'a' => 'Mwash Cyber charges KES 100 for nil return filing assistance.'
            ],
            [
                'q' => 'Who should file KRA nil returns?',
                'a' => 'A nil return may apply to taxpayers with a relevant tax obligation but no income or tax information to declare for the period. Your specific tax obligation should be considered before filing.'
            ],
            [
                'q' => 'Can I file nil returns online?',
                'a' => 'Yes. KRA returns are filed through the applicable online tax systems. Mwash Cyber can assist you with the process.'
            ]
        ]
    ],


    'p9-returns' => [
        'category' => 'KRA Returns & Filing',
        'icon' => 'fa-money-check-dollar',
        'name' => 'P9 Return Assistance',
        'price' => 150,

        'title' => 'P9 Returns Kenya | KRA P9 Return Filing Assistance | Mwash Cyber',

        'meta' => 'Need help with P9 returns in Kenya? Mwash Cyber assists employees with KRA individual income tax return filing using P9 information.',

        'h1' => 'P9 Return & KRA Filing Assistance',

        'intro' => 'Have your P9 but need help filing your KRA individual income tax return? Mwash Cyber can assist you with the filing process.',

        'description' => 'Employees commonly use information from their P9 form when completing their annual individual income tax return. We help you navigate the filing process and enter the relevant information correctly.',

        'who' => [
            'Employed taxpayers with a P9 form',
            'Employees filing their annual individual tax return',
            'Taxpayers who need help understanding P9 information',
            'People who want assistance completing their KRA return'
        ],

        'requirements' => [
            'KRA PIN',
            'P9 form or employment income information',
            'Relevant tax year',
            'Other income information where applicable'
        ],

        'steps' => [
            'Send your P9 details or contact us',
            'Confirm the tax year and taxpayer details',
            'We assist with the return filing process',
            'Receive filing confirmation'
        ],

        'faqs' => [
            [
                'q' => 'What is a P9 used for?',
                'a' => 'A P9 contains employment income and tax information that is commonly used when completing an employee’s annual individual income tax return.'
            ],
            [
                'q' => 'How much is P9 return assistance?',
                'a' => 'Mwash Cyber charges KES 150 for P9 return filing assistance.'
            ],
            [
                'q' => 'Do I need my P9 form?',
                'a' => 'Having your P9 makes the filing process easier because it contains important employment income and tax information.'
            ]
        ]
    ],


    'individual-kra-returns' => [
        'category' => 'KRA Returns & Filing',
        'icon' => 'fa-person-circle-check',
        'name' => 'Individual KRA Returns',
        'price' => 100,

        'title' => 'Individual KRA Returns Kenya | File Income Tax Returns | Mwash Cyber',

        'meta' => 'Need help filing individual KRA returns in Kenya? Mwash Cyber assists taxpayers with annual individual income tax return filing.',

        'h1' => 'Individual KRA Income Tax Returns',

        'intro' => 'Mwash Cyber assists individuals in Kenya with their annual KRA income tax return filing, including taxpayers with employment or other applicable income.',

        'description' => 'Individual income tax returns require accurate information for the relevant tax year. We assist taxpayers who need help preparing and submitting their individual KRA returns.',

        'who' => [
            'Employed individuals',
            'Individuals with additional income',
            'Taxpayers who need annual return filing assistance',
            'People who want help navigating the KRA return process'
        ],

        'requirements' => [
            'KRA PIN',
            'P9 or income information',
            'Details of other income where applicable',
            'Relevant tax year information'
        ],

        'steps' => [
            'Contact Mwash Cyber',
            'Provide your tax and income information',
            'We assist with preparing the applicable return',
            'Submit and confirm the filing'
        ],

        'faqs' => [
            [
                'q' => 'Who needs individual KRA returns?',
                'a' => 'Tax obligations depend on the taxpayer and registration details. If you have an individual income tax obligation, you may need to submit an annual return.'
            ],
            [
                'q' => 'How much is individual KRA return filing?',
                'a' => 'Mwash Cyber charges KES 100 for individual KRA return filing assistance.'
            ],
            [
                'q' => 'Can you file an individual return using my P9?',
                'a' => 'Yes. P9 information can be used when completing an employee’s individual income tax return.'
            ]
        ]
    ],


    'business-kra-returns' => [
        'category' => 'KRA Returns & Filing',
        'icon' => 'fa-store',
        'name' => 'Business KRA Returns',
        'price' => 300,

        'title' => 'Business KRA Returns Kenya | Business Tax Return Filing | Mwash Cyber',

        'meta' => 'Need help with business KRA returns in Kenya? Mwash Cyber assists business owners with applicable KRA tax return filing.',

        'h1' => 'Business KRA Tax Return Filing',

        'intro' => 'Mwash Cyber assists business owners and self-employed taxpayers with the preparation and filing of applicable KRA business tax returns.',

        'description' => 'Business tax filing can involve more information than a simple nil return. We help business owners understand the information needed and navigate the applicable KRA filing process.',

        'who' => [
            'Sole traders',
            'Self-employed taxpayers',
            'Small business owners',
            'Business owners who need assistance with KRA returns'
        ],

        'requirements' => [
            'KRA PIN',
            'Business income information',
            'Business expense information where applicable',
            'Relevant tax period'
        ],

        'steps' => [
            'Contact us through WhatsApp',
            'Provide the required business information',
            'We assist with preparing the applicable return',
            'Complete the filing and provide confirmation'
        ],

        'faqs' => [
            [
                'q' => 'Can you help with business KRA returns?',
                'a' => 'Yes. Mwash Cyber assists business owners with applicable KRA return filing.'
            ],
            [
                'q' => 'How much does business KRA return filing cost?',
                'a' => 'Mwash Cyber charges KES 300 for business KRA return filing assistance.'
            ],
            [
                'q' => 'What information is needed for a business return?',
                'a' => 'The information depends on the taxpayer and tax obligation, but business income and relevant financial information may be required.'
            ]
        ]
    ],


    'company-annual-return' => [
        'category' => 'Business & Compliance',
        'icon' => 'fa-building',
        'name' => 'Company Annual Tax Return',
        'price' => 500,

        'title' => 'Company Annual Tax Return Kenya | KRA Company Filing | Mwash Cyber',

        'meta' => 'Need assistance with company annual tax returns in Kenya? Mwash Cyber provides company tax filing assistance. Service fee KES 300.',

        'h1' => 'Company Annual Tax Return Assistance',

        'intro' => 'Mwash Cyber provides assistance to companies that need help with their applicable annual tax return and compliance filing requirements.',

        'description' => 'Company tax returns can require more detailed financial and taxpayer information. Our service is designed to help businesses navigate the applicable KRA filing process.',

        'who' => [
            'Registered companies',
            'Company directors and administrators',
            'Businesses requiring annual tax filing assistance',
            'Companies seeking help with KRA compliance filings'
        ],

        'requirements' => [
            'Company KRA PIN',
            'Company tax information',
            'Financial information required for the return',
            'Relevant tax period'
        ],

        'steps' => [
            'Contact Mwash Cyber',
            'Confirm company and tax details',
            'Provide the information required for the filing',
            'Complete the applicable filing and receive confirmation'
        ],

        'faqs' => [
            [
                'q' => 'How much is company annual tax return assistance?',
                'a' => 'Mwash Cyber charges KES 300 for company annual tax return assistance.'
            ],
            [
                'q' => 'Can you help a company with KRA filing?',
                'a' => 'Yes. We assist companies with the applicable KRA tax filing process.'
            ],
            [
                'q' => 'What documents are needed?',
                'a' => 'Requirements depend on the company’s tax obligation and filing period. Contact us for the specific information needed for your return.'
            ]
        ]
    ],


    'kra-tcc-application' => [
        'category' => 'KRA Compliance',
        'icon' => 'fa-certificate',
        'name' => 'KRA Tax Compliance Certificate',
        'price' => 100,

        'title' => 'KRA TCC Application Kenya | Tax Compliance Certificate | Mwash Cyber',

        'meta' => 'Need a KRA Tax Compliance Certificate? Mwash Cyber assists taxpayers with TCC application and compliance checks in Kenya.',

        'h1' => 'KRA Tax Compliance Certificate (TCC) Application',

        'intro' => 'Need your KRA Tax Compliance Certificate? Mwash Cyber assists taxpayers with the TCC application process and helps identify issues that may affect compliance.',

        'description' => 'A Tax Compliance Certificate can be required for various official, employment, procurement and business-related purposes. We assist you with the applicable application process.',

        'who' => [
            'Individuals applying for a Tax Compliance Certificate',
            'Business owners',
            'People requiring a TCC for official purposes',
            'Taxpayers who need assistance with the KRA TCC process'
        ],

        'requirements' => [
            'KRA PIN',
            'Access to relevant taxpayer information',
            'Up-to-date tax filing information where applicable',
            'Any additional information required by KRA'
        ],

        'steps' => [
            'Contact Mwash Cyber',
            'Check the relevant taxpayer details',
            'We assist with the TCC application process',
            'Receive the available application outcome'
        ],

        'faqs' => [
            [
                'q' => 'What is a KRA TCC?',
                'a' => 'A Tax Compliance Certificate is a document issued by KRA to taxpayers who meet the applicable compliance requirements.'
            ],
            [
                'q' => 'How much is KRA TCC application assistance?',
                'a' => 'Mwash Cyber charges KES 100 for TCC application assistance.'
            ],
            [
                'q' => 'Is TCC approval guaranteed?',
                'a' => 'No. Issuance depends on meeting the applicable KRA compliance requirements. We assist with the application process but cannot guarantee issuance.'
            ]
        ]
    ],


    'kra-waiver-application' => [
        'category' => 'KRA Compliance',
        'icon' => 'fa-scale-balanced',
        'name' => 'KRA Waiver Application',
        'price' => 200,

        'title' => 'KRA Waiver Application Kenya | Tax Penalty Waiver Assistance | Mwash Cyber',

        'meta' => 'Need help with a KRA waiver application? Mwash Cyber assists taxpayers with penalty and interest waiver requests in Kenya.',

        'h1' => 'KRA Waiver Application Assistance',

        'intro' => 'If you have KRA penalties or interest and need to apply for a waiver, Mwash Cyber can assist you with the applicable waiver application process.',

        'description' => 'Tax penalty and interest waiver requests are subject to KRA requirements and approval. Our role is to assist you with preparing and navigating the applicable application process.',

        'who' => [
            'Taxpayers with applicable KRA penalties',
            'Individuals seeking assistance with waiver requests',
            'Business owners dealing with tax compliance issues',
            'Taxpayers who need help navigating the waiver application'
        ],

        'requirements' => [
            'KRA PIN',
            'Details of the relevant tax obligation',
            'Information concerning the penalties or interest',
            'Supporting information where required'
        ],

        'steps' => [
            'Contact us and explain your situation',
            'Provide the relevant taxpayer information',
            'We assist with the applicable waiver application',
            'Track the application and available outcome'
        ],

        'faqs' => [
            [
                'q' => 'What is a KRA waiver?',
                'a' => 'A KRA waiver application is a request for relief from applicable tax penalties or interest, subject to KRA rules and approval.'
            ],
            [
                'q' => 'How much is KRA waiver application assistance?',
                'a' => 'Mwash Cyber charges KES 200 for waiver application assistance.'
            ],
            [
                'q' => 'Is a KRA waiver guaranteed?',
                'a' => 'No. Approval depends on the circumstances and the applicable KRA requirements. Mwash Cyber cannot guarantee approval.'
            ]
        ]
    ],


    'etims-onboarding' => [
        'category' => 'Business & Compliance',
        'icon' => 'fa-receipt',
        'name' => 'eTIMS Onboarding',
        'price' => 200,

        'title' => 'eTIMS Onboarding Kenya | eTIMS Registration & Setup | Mwash Cyber',

        'meta' => 'Need eTIMS onboarding in Kenya? Mwash Cyber assists businesses with eTIMS registration, onboarding and setup. Service fee KES 200.',

        'h1' => 'eTIMS Onboarding & Registration Assistance',

        'intro' => 'Need help getting started with eTIMS? Mwash Cyber assists businesses and taxpayers with eTIMS onboarding and the applicable registration process.',

        'description' => 'eTIMS is part of Kenya’s electronic tax invoicing environment. We help businesses navigate the onboarding process and understand the information required for setup.',

        'who' => [
            'Small businesses',
            'Sole traders',
            'Companies',
            'Businesses that need assistance with eTIMS onboarding'
        ],

        'requirements' => [
            'KRA PIN',
            'Business details',
            'Contact information',
            'Other information required during onboarding'
        ],

        'steps' => [
            'Contact Mwash Cyber',
            'Confirm your business details',
            'We assist with the eTIMS onboarding process',
            'Complete the applicable setup and confirmation'
        ],

        'faqs' => [
            [
                'q' => 'What is eTIMS?',
                'a' => 'eTIMS is an electronic tax invoicing system used within Kenya’s tax administration environment.'
            ],
            [
                'q' => 'How much is eTIMS onboarding assistance?',
                'a' => 'Mwash Cyber charges KES 200 for eTIMS onboarding assistance.'
            ],
            [
                'q' => 'Can you help a small business with eTIMS?',
                'a' => 'Yes. We assist small businesses, sole traders and companies with the applicable onboarding process.'
            ]
        ]
    ]
];


/* ============================================================
   HELPER FUNCTIONS
   ============================================================ */

function e(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES, 'UTF-8');
}


function siteUrl(string $path = ''): string
{
    return rtrim(SITE_URL, '/') . ($path ? '/' . ltrim($path, '/') : '');
}


function whatsappUrl(string $service = ''): string
{
    $message = $service
        ? "Hello Mwash Cyber, I need assistance with {$service}."
        : "Hello Mwash Cyber, I need assistance with KRA services.";

    return 'https://wa.me/' . WHATSAPP_NUMBER . '?text=' . rawurlencode($message);
}


/* ============================================================
   AUTO-CREATE .HTACCESS
   ============================================================ */

$htaccess = <<<'HTACCESS'
# ============================================================
# MWASH CYBER KRA SERVICES
# Automatically generated by index.php
# ============================================================

Options -MultiViews

RewriteEngine On

# Do not rewrite real files
RewriteCond %{REQUEST_FILENAME} -f
RewriteRule ^ - [L]

# Do not rewrite real directories
RewriteCond %{REQUEST_FILENAME} -d
RewriteRule ^ - [L]

# Sitemap
RewriteRule ^sitemap\.xml$ index.php?system=sitemap [L,QSA]

# Robots
RewriteRule ^robots\.txt$ index.php?system=robots [L,QSA]

# Clean service URLs
RewriteRule ^([a-zA-Z0-9-]+)/?$ index.php?service=$1 [L,QSA]

# Homepage
RewriteRule ^$ index.php [L]
HTACCESS;


/* ============================================================
   AUTO-CREATE SITEMAP
   ============================================================ */

$sitemap = '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
$sitemap .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";

$sitemap .= "  <url>\n";
$sitemap .= "    <loc>" . e(siteUrl('/')) . "</loc>\n";
$sitemap .= "    <changefreq>weekly</changefreq>\n";
$sitemap .= "    <priority>1.0</priority>\n";
$sitemap .= "  </url>\n";

foreach ($services as $slug => $service) {

    $sitemap .= "  <url>\n";
    $sitemap .= "    <loc>" . e(siteUrl('/' . $slug)) . "</loc>\n";
    $sitemap .= "    <changefreq>monthly</changefreq>\n";
    $sitemap .= "    <priority>0.9</priority>\n";
    $sitemap .= "  </url>\n";
}

$sitemap .= '</urlset>';


/* ============================================================
   AUTO-CREATE ROBOTS.TXT
   ============================================================ */

$robots = <<<ROBOTS
User-agent: *
Allow: /

Sitemap: https://kraservices.mwashcyber.co.ke/sitemap.xml
ROBOTS;


/* ============================================================
   WRITE FILES
   ============================================================ */

$directory = __DIR__;

@file_put_contents($directory . '/.htaccess', $htaccess);
@file_put_contents($directory . '/sitemap.xml', $sitemap);
@file_put_contents($directory . '/robots.txt', $robots);


/* ============================================================
   SYSTEM ROUTES
   ============================================================ */

if (isset($_GET['system'])) {

    if ($_GET['system'] === 'sitemap') {
        header('Content-Type: application/xml; charset=UTF-8');
        echo $sitemap;
        exit;
    }

    if ($_GET['system'] === 'robots') {
        header('Content-Type: text/plain; charset=UTF-8');
        echo $robots;
        exit;
    }
}


/* ============================================================
   GET CURRENT SERVICE
   ============================================================ */

$slug = isset($_GET['service'])
    ? trim((string)$_GET['service'], '/')
    : '';

$isHome = ($slug === '');

$currentService = $services[$slug] ?? null;


/* ============================================================
   REDIRECT OLD QUERY URLs TO CLEAN URL
   ============================================================ */

if (
    !$isHome &&
    $currentService !== null &&
    isset($_SERVER['REQUEST_URI']) &&
    strpos($_SERVER['REQUEST_URI'], 'index.php') !== false
) {
    header('Location: ' . siteUrl('/' . $slug), true, 301);
    exit;
}


/* ============================================================
   404 PAGE
   ============================================================ */

if (!$isHome && $currentService === null) {

    http_response_code(404);

    $pageTitle = 'Page Not Found | KRA Services | Mwash Cyber';
    $metaDescription = 'The requested KRA service page could not be found. Browse Mwash Cyber KRA services.';

} else {

    if ($isHome) {

        $pageTitle = 'KRA Services Kenya | KRA PIN, Returns, TCC, eTIMS | Mwash Cyber';

        $metaDescription = 'Mwash Cyber KRA services in Kenya. Get assistance with KRA PIN registration, email change, nil returns, P9 returns, TCC, eTIMS and more.';

    } else {

        $pageTitle = $currentService['title'];
        $metaDescription = $currentService['meta'];
    }
}


/* ============================================================
   CANONICAL URL
   ============================================================ */

$canonical = $isHome
    ? siteUrl('/')
    : siteUrl('/' . $slug);


/* ============================================================
   BUSINESS OPEN STATUS
   ============================================================ */

$timezone = new DateTimeZone('Africa/Nairobi');
$now = new DateTime('now', $timezone);

$currentMinutes = ((int)$now->format('H') * 60) + (int)$now->format('i');

$openingMinutes = 8 * 60;
$closingMinutes = 21 * 60 + 30;

$isOpen = (
    $currentMinutes >= $openingMinutes &&
    $currentMinutes < $closingMinutes
);

$openStatus = $isOpen
    ? 'Open now'
    : 'Currently closed';


/* ============================================================
   JSON-LD
   ============================================================ */

$schema = [];

$schema[] = [
    '@type' => 'ProfessionalService',
    '@id' => siteUrl('/') . '#business',
    'name' => BUSINESS_NAME,
    'url' => siteUrl('/'),
    'telephone' => '+254707637143',
    'priceRange' => 'KES 100 - KES 500',
    'address' => [
        '@type' => 'PostalAddress',
        'addressLocality' => 'Nairobi',
        'addressCountry' => 'KE'
    ],
    'areaServed' => [
        '@type' => 'Country',
        'name' => 'Kenya'
    ],
    'openingHoursSpecification' => [
        [
            '@type' => 'OpeningHoursSpecification',
            'dayOfWeek' => [
                'Monday',
                'Tuesday',
                'Wednesday',
                'Thursday',
                'Friday',
                'Saturday',
                'Sunday'
            ],
            'opens' => '08:00',
            'closes' => '21:30'
        ]
    ]
];


if ($currentService !== null) {

    $schema[] = [
        '@type' => 'Service',
        '@id' => $canonical . '#service',
        'name' => $currentService['name'],
        'serviceType' => $currentService['name'],
        'description' => $currentService['description'],
        'url' => $canonical,
        'provider' => [
            '@id' => siteUrl('/') . '#business'
        ],
        'areaServed' => [
            '@type' => 'Country',
            'name' => 'Kenya'
        ],
        'offers' => [
            '@type' => 'Offer',
            'price' => (string)$currentService['price'],
            'priceCurrency' => 'KES',
            'url' => $canonical
        ]
    ];

    $faqEntities = [];

    foreach ($currentService['faqs'] as $faq) {
        $faqEntities[] = [
            '@type' => 'Question',
            'name' => $faq['q'],
            'acceptedAnswer' => [
                '@type' => 'Answer',
                'text' => $faq['a']
            ]
        ];
    }

    $schema[] = [
        '@type' => 'FAQPage',
        '@id' => $canonical . '#faq',
        'mainEntity' => $faqEntities
    ];

    $schema[] = [
        '@type' => 'BreadcrumbList',
        'itemListElement' => [
            [
                '@type' => 'ListItem',
                'position' => 1,
                'name' => 'KRA Services',
                'item' => siteUrl('/')
            ],
            [
                '@type' => 'ListItem',
                'position' => 2,
                'name' => $currentService['name'],
                'item' => $canonical
            ]
        ]
    ];
}


/* ============================================================
   HTML
   ============================================================ */
?>
<!DOCTYPE html>
<html lang="en-KE">

<head>

    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
    >

    <title><?= e($pageTitle) ?></title>

    <meta
        name="description"
        content="<?= e($metaDescription) ?>"
    >

    <meta
        name="robots"
        content="<?= (!$isHome && $currentService === null) ? 'noindex, nofollow' : 'index, follow, max-image-preview:large' ?>"
    >

    <link
        rel="canonical"
        href="<?= e($canonical) ?>"
    >

    <!-- Open Graph -->

    <meta property="og:type" content="<?= $isHome ? 'website' : 'article' ?>">

    <meta
        property="og:title"
        content="<?= e($pageTitle) ?>"
    >

    <meta
        property="og:description"
        content="<?= e($metaDescription) ?>"
    >

    <meta
        property="og:url"
        content="<?= e($canonical) ?>"
    >

    <meta
        property="og:site_name"
        content="Mwash Cyber"
    >

    <meta
        property="og:image"
        content="<?= e(siteUrl('/logo.png')) ?>"
    >

    <meta
        property="og:image:alt"
        content="Mwash Cyber"
    >

    <!-- Twitter -->

    <meta name="twitter:card" content="summary_large_image">

    <meta
        name="twitter:title"
        content="<?= e($pageTitle) ?>"
    >

    <meta
        name="twitter:description"
        content="<?= e($metaDescription) ?>"
    >

    <meta
        name="twitter:image"
        content="<?= e(siteUrl('/logo.png')) ?>"
    >

    <meta
        name="theme-color"
        content="#111827"
    >

    <link
        rel="preconnect"
        href="https://fonts.googleapis.com"
    >

    <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossorigin
    >

    <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
        rel="stylesheet"
    >

    <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
    >

    <!-- Structured Data -->

    <script type="application/ld+json">
<?= json_encode(
    [
        '@context' => 'https://schema.org',
        '@graph' => $schema
    ],
    JSON_PRETTY_PRINT |
    JSON_UNESCAPED_SLASHES |
    JSON_UNESCAPED_UNICODE
) ?>
    </script>

    <style>

        :root {
            --primary: #111827;
            --secondary: #2563eb;
            --accent: #10b981;
            --light: #f8fafc;
            --border: #e5e7eb;
            --text: #1f2937;
            --muted: #64748b;
            --white: #ffffff;
        }

        * {
            box-sizing: border-box;
        }

        html {
            scroll-behavior: smooth;
        }

        body {
            margin: 0;
            font-family: Inter, Arial, sans-serif;
            background: var(--light);
            color: var(--text);
            line-height: 1.7;
        }

        a {
            color: inherit;
            text-decoration: none;
        }

        .container {
            width: min(1120px, 92%);
            margin: auto;
        }

        /* HEADER */

        header {
            background: rgba(17,24,39,.97);
            color: white;
            position: sticky;
            top: 0;
            z-index: 1000;
            backdrop-filter: blur(12px);
        }

        .nav {
            min-height: 72px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 20px;
        }

        .brand {
            font-weight: 800;
            font-size: 21px;
            letter-spacing: -.5px;
        }

        .brand span {
            color: #60a5fa;
        }

        .nav-links {
            display: flex;
            gap: 20px;
            align-items: center;
            font-size: 14px;
        }

        .nav-links a:hover {
            color: #93c5fd;
        }

        /* HERO */

        .hero {
            background:
                radial-gradient(circle at top right, rgba(37,99,235,.28), transparent 35%),
                linear-gradient(135deg,#0f172a,#111827);
            color: white;
            padding: 90px 0;
        }

        .hero-grid {
            display: grid;
            grid-template-columns: 1.4fr .8fr;
            gap: 50px;
            align-items: center;
        }

        .eyebrow {
            display: inline-flex;
            padding: 7px 13px;
            border-radius: 999px;
            background: rgba(255,255,255,.1);
            border: 1px solid rgba(255,255,255,.12);
            font-size: 13px;
            margin-bottom: 18px;
        }

        h1 {
            font-size: clamp(36px,5vw,58px);
            line-height: 1.08;
            letter-spacing: -2px;
            margin: 0 0 22px;
        }

        .hero p {
            font-size: 18px;
            color: #cbd5e1;
            max-width: 700px;
        }

        .buttons {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
            margin-top: 28px;
        }

        .btn {
            display: inline-flex;
            align-items: center;
            gap: 9px;
            padding: 13px 20px;
            border-radius: 12px;
            font-weight: 700;
            transition: .2s;
        }

        .btn-primary {
            background: #10b981;
            color: white;
        }

        .btn-secondary {
            background: white;
            color: #111827;
        }

        .btn:hover {
            transform: translateY(-2px);
        }

        .hero-card {
            background: rgba(255,255,255,.08);
            border: 1px solid rgba(255,255,255,.12);
            border-radius: 22px;
            padding: 28px;
        }

        .price {
            font-size: 38px;
            font-weight: 800;
            margin: 10px 0;
        }

        /* CONTENT */

        section {
            padding: 70px 0;
        }

        .section-title {
            text-align: center;
            max-width: 720px;
            margin: 0 auto 45px;
        }

        .section-title h2 {
            font-size: 34px;
            line-height: 1.2;
            margin-bottom: 12px;
        }

        .section-title p {
            color: var(--muted);
        }

        .services-grid {
            display: grid;
            grid-template-columns: repeat(3,1fr);
            gap: 20px;
        }

        .service-card {
            background: white;
            border: 1px solid var(--border);
            border-radius: 18px;
            padding: 24px;
            transition: .2s;
        }

        .service-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 15px 40px rgba(15,23,42,.08);
        }

        .service-icon {
            width: 48px;
            height: 48px;
            border-radius: 14px;
            display: grid;
            place-items: center;
            background: #eff6ff;
            color: var(--secondary);
            font-size: 20px;
            margin-bottom: 18px;
        }

        .service-card h3 {
            margin: 0 0 8px;
            font-size: 19px;
        }

        .service-card p {
            color: var(--muted);
            font-size: 14px;
        }

        .card-footer {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            margin-top: 20px;
        }

        .card-price {
            font-weight: 800;
        }

        .small-btn {
            padding: 9px 13px;
            border-radius: 9px;
            background: #eff6ff;
            color: #1d4ed8;
            font-size: 13px;
            font-weight: 700;
        }

        /* DETAIL PAGE */

        .detail {
            max-width: 850px;
            margin: auto;
        }

        .breadcrumb {
            padding: 22px 0 0;
            font-size: 13px;
            color: var(--muted);
        }

        .detail h2 {
            font-size: 29px;
            margin-top: 45px;
        }

        .detail-card {
            background: white;
            border: 1px solid var(--border);
            border-radius: 18px;
            padding: 28px;
            margin: 25px 0;
        }

        .detail-card ul,
        .detail-card ol {
            padding-left: 22px;
        }

        .detail-card li {
            margin-bottom: 9px;
        }

        .faq {
            border-bottom: 1px solid var(--border);
            padding: 18px 0;
        }

        .faq:last-child {
            border-bottom: none;
        }

        .faq h3 {
            font-size: 17px;
            margin: 0 0 7px;
        }

        .faq p {
            margin: 0;
            color: var(--muted);
        }

        .cta {
            background: #111827;
            color: white;
            border-radius: 25px;
            padding: 45px;
            margin-top: 50px;
        }

        .cta h2 {
            margin-top: 0;
        }

        .status {
            color: #34d399;
            font-weight: 700;
        }

        /* FOOTER */

        footer {
            background: #0f172a;
            color: #cbd5e1;
            padding: 45px 0;
            margin-top: 40px;
        }

        .footer-grid {
            display: grid;
            grid-template-columns: 2fr 1fr 1fr;
            gap: 35px;
        }

        footer h3 {
            color: white;
            margin-top: 0;
        }

        footer a:hover {
            color: white;
        }

        .copyright {
            border-top: 1px solid rgba(255,255,255,.1);
            margin-top: 35px;
            padding-top: 20px;
            font-size: 13px;
        }

        /* MOBILE */

        @media (max-width: 850px) {

            .hero-grid,
            .footer-grid {
                grid-template-columns: 1fr;
            }

            .services-grid {
                grid-template-columns: repeat(2,1fr);
            }

            .nav-links {
                display: none;
            }
        }

        @media (max-width: 600px) {

            .hero {
                padding: 65px 0;
            }

            h1 {
                font-size: 38px;
            }

            .services-grid {
                grid-template-columns: 1fr;
            }

            section {
                padding: 50px 0;
            }

            .cta {
                padding: 30px 22px;
            }
        }

    </style>

</head>


<body>


<header>

    <div class="container nav">

        <a href="<?= e(siteUrl('/')) ?>" class="brand">
            Mwash <span>Cyber</span>
        </a>

        <nav class="nav-links">

            <a href="<?= e(siteUrl('/')) ?>">
                KRA Services
            </a>

            <a href="#services">
                Services
            </a>

            <a href="<?= e(whatsappUrl()) ?>" target="_blank">
                Contact Us
            </a>

        </nav>

    </div>

</header>


<?php if ($isHome): ?>


<!-- ========================================================
     HOME PAGE
     ======================================================== -->

<section class="hero">

    <div class="container hero-grid">

        <div>

            <div class="eyebrow">
                KRA Ushuru Mashinani Service Partner
            </div>

            <h1>
                KRA Services in Kenya Made Easier
            </h1>

            <p>
                Get assistance with KRA PIN registration, PIN retrieval,
                KRA email changes, nil returns, P9 returns, Tax Compliance
                Certificates, eTIMS onboarding and other tax services.
            </p>

            <div class="buttons">

                <a
                    href="<?= e(whatsappUrl()) ?>"
                    target="_blank"
                    class="btn btn-primary"
                >
                    <i class="fa-brands fa-whatsapp"></i>
                    Chat on WhatsApp
                </a>

                <a
                    href="#services"
                    class="btn btn-secondary"
                >
                    View Services
                </a>

            </div>

        </div>


        <div class="hero-card">

            <div>
                <i class="fa-solid fa-clock"></i>
                <?= e(BUSINESS_HOURS) ?>
            </div>

            <div class="price">
                KES 100+
            </div>

            <div>
                Affordable assistance for common KRA services.
            </div>

            <p class="status">
                <i class="fa-solid fa-circle"></i>
                <?= e($openStatus) ?>
            </p>

        </div>

    </div>

</section>


<section id="services">

    <div class="container">

        <div class="section-title">

            <h2>
                KRA Services We Offer
            </h2>

            <p>
                Choose a service below to see the price, requirements,
                process and frequently asked questions.
            </p>

        </div>


        <div class="services-grid">

            <?php foreach ($services as $serviceSlug => $service): ?>

                <article class="service-card">

                    <div class="service-icon">

                        <i class="fa-solid <?= e($service['icon']) ?>"></i>

                    </div>

                    <small>
                        <?= e($service['category']) ?>
                    </small>

                    <h3>
                        <?= e($service['name']) ?>
                    </h3>

                    <p>
                        <?= e($service['intro']) ?>
                    </p>

                    <div class="card-footer">

                        <span class="card-price">
                            KES <?= number_format($service['price']) ?>
                        </span>

                        <a
                            href="<?= e(siteUrl('/' . $serviceSlug)) ?>"
                            class="small-btn"
                        >
                            View Service
                        </a>

                    </div>

                </article>

            <?php endforeach; ?>

        </div>

    </div>

</section>


<section>

    <div class="container">

        <div class="section-title">

            <h2>
                Why Use Mwash Cyber?
            </h2>

            <p>
                Convenient assistance for taxpayers and businesses
                looking for help with common KRA processes.
            </p>

        </div>


        <div class="services-grid">

            <div class="service-card">

                <div class="service-icon">
                    <i class="fa-solid fa-location-dot"></i>
                </div>

                <h3>
                    Local Assistance
                </h3>

                <p>
                    Based in Nairobi and serving taxpayers across Kenya
                    through online and assisted services.
                </p>

            </div>


            <div class="service-card">

                <div class="service-icon">
                    <i class="fa-solid fa-mobile-screen-button"></i>
                </div>

                <h3>
                    WhatsApp Support
                </h3>

                <p>
                    Contact us directly through WhatsApp to ask about
                    the service you need.
                </p>

            </div>


            <div class="service-card">

                <div class="service-icon">
                    <i class="fa-solid fa-shield-halved"></i>
                </div>

                <h3>
                    Straightforward Process
                </h3>

                <p>
                    We explain the information required and assist you
                    through the applicable process.
                </p>

            </div>

        </div>

    </div>

</section>


<?php else: ?>


<!-- ========================================================
     SERVICE LANDING PAGE
     ======================================================== -->

<div class="container">

    <div class="breadcrumb">

        <a href="<?= e(siteUrl('/')) ?>">
            KRA Services
        </a>

        &nbsp; / &nbsp;

        <?= e($currentService['name']) ?>

    </div>

</div>


<section class="hero">

    <div class="container hero-grid">

        <div>

            <div class="eyebrow">

                <?= e($currentService['category']) ?>

            </div>

            <h1>
                <?= e($currentService['h1']) ?>
            </h1>

            <p>
                <?= e($currentService['intro']) ?>
            </p>

            <div class="buttons">

                <a
                    href="<?= e(whatsappUrl($currentService['name'])) ?>"
                    target="_blank"
                    class="btn btn-primary"
                >
                    <i class="fa-brands fa-whatsapp"></i>
                    Get Assistance
                </a>

                <a
                    href="#requirements"
                    class="btn btn-secondary"
                >
                    Requirements
                </a>

            </div>

        </div>


        <div class="hero-card">

            <div>
                Service Fee
            </div>

            <div class="price">
                KES <?= number_format($currentService['price']) ?>
            </div>

            <div>
                Mwash Cyber service assistance fee.
            </div>

            <p class="status">
                <i class="fa-solid fa-circle"></i>
                <?= e($openStatus) ?>
            </p>

        </div>

    </div>

</section>


<section>

    <div class="container detail">

        <div class="detail-card">

            <h2>
                <?= e($currentService['name']) ?>
            </h2>

            <p>
                <?= e($currentService['description']) ?>
            </p>

            <p>
                Mwash Cyber is a KRA Ushuru Mashinani Service Partner
                providing assistance to taxpayers and businesses in Kenya.
            </p>

        </div>


        <h2>
            Who Is This Service For?
        </h2>

        <div class="detail-card">

            <ul>

                <?php foreach ($currentService['who'] as $item): ?>

                    <li>
                        <?= e($item) ?>
                    </li>

                <?php endforeach; ?>

            </ul>

        </div>


        <h2 id="requirements">
            What You May Need
        </h2>

        <div class="detail-card">

            <ul>

                <?php foreach ($currentService['requirements'] as $item): ?>

                    <li>
                        <?= e($item) ?>
                    </li>

                <?php endforeach; ?>

            </ul>

            <p>
                Requirements can vary depending on your taxpayer
                profile and the specific KRA process involved.
            </p>

        </div>


        <h2>
            How the Service Works
        </h2>

        <div class="detail-card">

            <ol>

                <?php foreach ($currentService['steps'] as $step): ?>

                    <li>
                        <?= e($step) ?>
                    </li>

                <?php endforeach; ?>

            </ol>

        </div>


        <h2>
            Frequently Asked Questions
        </h2>

        <div class="detail-card">

            <?php foreach ($currentService['faqs'] as $faq): ?>

                <div class="faq">

                    <h3>
                        <?= e($faq['q']) ?>
                    </h3>

                    <p>
                        <?= e($faq['a']) ?>
                    </p>

                </div>

            <?php endforeach; ?>

        </div>


        <div class="cta">

            <h2>
                Need <?= e($currentService['name']) ?> Assistance?
            </h2>

            <p>
                Contact Mwash Cyber through WhatsApp to get started.
            </p>

            <p>
                Service fee:
                <strong>
                    KES <?= number_format($currentService['price']) ?>
                </strong>
            </p>

            <a
                href="<?= e(whatsappUrl($currentService['name'])) ?>"
                target="_blank"
                class="btn btn-primary"
            >
                <i class="fa-brands fa-whatsapp"></i>
                Chat on WhatsApp
            </a>

        </div>


        <h2>
            Other KRA Services
        </h2>

        <div class="services-grid">

            <?php foreach ($services as $relatedSlug => $related): ?>

                <?php if ($relatedSlug === $slug) continue; ?>

                <article class="service-card">

                    <div class="service-icon">

                        <i class="fa-solid <?= e($related['icon']) ?>"></i>

                    </div>

                    <h3>
                        <?= e($related['name']) ?>
                    </h3>

                    <p>
                        <?= e($related['intro']) ?>
                    </p>

                    <div class="card-footer">

                        <span class="card-price">
                            KES <?= number_format($related['price']) ?>
                        </span>

                        <a
                            href="<?= e(siteUrl('/' . $relatedSlug)) ?>"
                            class="small-btn"
                        >
                            View
                        </a>

                    </div>

                </article>

            <?php endforeach; ?>

        </div>

    </div>

</section>


<?php endif; ?>


<!-- ========================================================
     FOOTER
     ======================================================== -->

<footer>

    <div class="container footer-grid">

        <div>

            <h3>
                Mwash Cyber
            </h3>

            <p>
                KRA Ushuru Mashinani Service Partner assisting taxpayers
                and businesses with common KRA services in Kenya.
            </p>

            <p>
                <?= e(BUSINESS_LOCATION) ?>
            </p>

        </div>


        <div>

            <h3>
                Popular Services
            </h3>

            <p>
                <a href="<?= e(siteUrl('/kra-email-change')) ?>">
                    KRA Email Change
                </a>
            </p>

            <p>
                <a href="<?= e(siteUrl('/kra-pin-registration')) ?>">
                    KRA PIN Registration
                </a>
            </p>

            <p>
                <a href="<?= e(siteUrl('/nil-returns-filing')) ?>">
                    KRA Nil Returns
                </a>
            </p>

            <p>
                <a href="<?= e(siteUrl('/kra-tcc-application')) ?>">
                    KRA TCC Application
                </a>
            </p>

        </div>


        <div>

            <h3>
                Contact
            </h3>

            <p>
                <a
                    href="<?= e(whatsappUrl()) ?>"
                    target="_blank"
                >
                    WhatsApp
                </a>
            </p>

            <p>
                <?= e(BUSINESS_HOURS) ?>
            </p>

        </div>

    </div>


    <div class="container copyright">

        © <?= date('Y') ?> Mwash Cyber.
        All rights reserved.

    </div>

</footer>


</body>
</html>