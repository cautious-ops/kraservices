export interface ServiceFaq {
  q: string;
  a: string;
}

export interface KraService {
  slug: string;
  category:
    | 'KRA PIN & Registration'
    | 'KRA Returns & Filing'
    | 'Business & Compliance'
    | 'KRA Compliance';
  icon: string;
  name: string;
  price: number;
  title: string;
  meta: string;
  keywords: string[];
  h1: string;
  intro: string;
  description: string;
  who: string[];
  requirements: string[];
  steps: string[];
  faqs: ServiceFaq[];
}

export const SITE_CONFIG = {
  SITE_URL: 'https://kraservices.mwashcyber.co.ke',
  KRA_CHECKER_URL: 'https://krachecker.mwashcyber.co.ke/',
  SITE_NAME: 'Mwash Cyber',
  BUSINESS_NAME: 'Mr Izzla Technologies',
  BUSINESS_LOCATION: 'Nairobi, Kenya',
  WHATSAPP_NUMBER: '254707637143',
  BUSINESS_HOURS: 'Monday to Sunday, 8:00 AM - 9:30 PM',
  TIMEZONE: 'Africa/Nairobi',
  OPEN_HOUR: 8,
  OPEN_MINUTE: 0,
  CLOSE_HOUR: 21,
  CLOSE_MINUTE: 30,
} as const;

export const HOME_FAQS: ServiceFaq[] = [
  {
    q: 'What KRA services does Mwash Cyber assist with in Kenya?',
    a: 'Mwash Cyber assists individuals and businesses across Kenya with KRA PIN registration, KRA PIN retrieval, KRA iTax email changes, nil returns, P9 returns, individual and business income tax returns, company annual returns, Tax Compliance Certificates (TCC), penalty waiver requests, and eTIMS onboarding.',
  },
  {
    q: 'How can I check my KRA PIN using my National ID if I do not have it?',
    a: 'If you do not have or cannot remember your KRA PIN, you can verify and check your KRA PIN using your National ID in the Mwash KRA PIN Checker at https://krachecker.mwashcyber.co.ke/, or request our KRA PIN Retrieval or KRA PIN Registration assistance on WhatsApp.',
  },
  {
    q: 'How much do Mwash Cyber KRA services cost?',
    a: 'Service assistance fees start at KES 100 for KRA PIN registration, PIN retrieval, nil returns, individual returns, and TCC applications, KES 150 for iTax email changes and P9 returns, KES 200 for waivers and eTIMS onboarding, KES 300 for business returns, and KES 500 for company annual returns.',
  },
  {
    q: 'Can I access Mwash Cyber KRA services outside Nairobi?',
    a: 'Yes. Although Mwash Cyber is based in Nairobi, we serve taxpayers across all 47 counties in Kenya online via WhatsApp from Monday to Sunday, 8:00 AM to 9:30 PM EAT.',
  },
];

export const SERVICES: KraService[] = [
  {
    slug: 'kra-pin-registration',
    category: 'KRA PIN & Registration',
    icon: 'id-card',
    name: 'KRA PIN Registration',
    price: 100,
    title: 'KRA PIN Registration Kenya | Apply & Get Your KRA PIN | Mwash Cyber',
    meta: 'Need a KRA PIN in Kenya? Mwash Cyber assists with fast KRA PIN registration on iTax and PIN certificate processing. Service fee KES 100.',
    keywords: [
      'KRA PIN registration Kenya',
      'apply KRA PIN online',
      'KRA iTax PIN registration',
      'KRA PIN certificate Kenya',
      'Mwash Cyber KRA PIN',
    ],
    h1: 'KRA PIN Registration Service in Kenya',
    intro:
      'Need to register for a KRA PIN? Mwash Cyber assists individuals and businesses with the KRA PIN registration process and helps you obtain your KRA PIN certificate.',
    description:
      'A KRA PIN is commonly required when accessing various government, employment, financial and business services in Kenya. If you need help registering for a KRA PIN, our team can guide you through the required process.',
    who: [
      'People applying for a KRA PIN for the first time',
      'Individuals who need a KRA PIN certificate',
      'People who need assistance navigating iTax registration',
      'Businesses and individuals requiring KRA registration assistance',
    ],
    requirements: [
      'Original National ID (or valid identification details)',
      'An active mobile phone number',
      'A working email address',
      'If unsure whether you already have a KRA PIN, check using your National ID in the Mwash KRA PIN Checker first',
    ],
    steps: [
      'Contact Mwash Cyber through WhatsApp',
      'Provide the information required for registration',
      'We assist with the KRA PIN registration process',
      'Receive confirmation and your KRA PIN details',
    ],
    faqs: [
      {
        q: 'How much does KRA PIN registration cost?',
        a: 'Mwash Cyber service assistance for KRA PIN registration is KES 100. Any government charges, penalties or other applicable fees are separate.',
      },
      {
        q: 'Can you help me get my KRA PIN certificate?',
        a: 'Yes. We can assist with the registration process and help you access your KRA PIN certificate where applicable.',
      },
      {
        q: 'What do I need for KRA PIN registration?',
        a: 'You will generally need identification details, a mobile number, an email address and other information required during the registration process.',
      },
    ],
  },
  {
    slug: 'kra-pin-retrieval',
    category: 'KRA PIN & Registration',
    icon: 'file-check',
    name: 'KRA PIN Retrieval',
    price: 100,
    title: 'KRA PIN Retrieval Kenya | Download KRA PIN Certificate | Mwash Cyber',
    meta: 'Lost your KRA PIN certificate? Get KRA PIN retrieval assistance in Kenya from Mwash Cyber. Download or recover your KRA PIN certificate for KES 100.',
    keywords: [
      'KRA PIN retrieval Kenya',
      'lost KRA PIN certificate',
      'download KRA PIN certificate',
      'recover KRA PIN using ID',
      'KRA PIN checker',
    ],
    h1: 'KRA PIN Retrieval & Certificate Download',
    intro:
      'Lost your KRA PIN certificate or cannot find your KRA PIN details? Mwash Cyber can assist you with KRA PIN retrieval and certificate access.',
    description:
      'If you already have a KRA PIN but have misplaced your certificate, our KRA PIN retrieval service can help you navigate the process of recovering your details and obtaining the certificate.',
    who: [
      'People who have lost their KRA PIN certificate',
      'People who know their PIN but need a new certificate',
      'People who cannot locate their previous KRA documents',
      'Anyone who needs assistance retrieving KRA PIN information',
    ],
    requirements: [
      'Your National ID (or valid identification details)',
      'Your KRA PIN (if you do not have or remember your PIN, check with your National ID in the Mwash KRA PIN Checker)',
      'An active phone number',
      'Email address where applicable',
    ],
    steps: [
      'Contact us through WhatsApp',
      'Confirm the details required for verification',
      'We assist with the KRA PIN retrieval process',
      'Receive your available KRA PIN information or certificate',
    ],
    faqs: [
      {
        q: 'Can I retrieve my KRA PIN if I lost the certificate?',
        a: 'Yes. If you already have a KRA PIN, we can assist you with the process of retrieving your PIN details or certificate.',
      },
      {
        q: 'How much is KRA PIN retrieval?',
        a: 'Mwash Cyber charges KES 100 for KRA PIN retrieval assistance.',
      },
      {
        q: 'Do I need to know my KRA PIN?',
        a: 'Not necessarily. We can discuss the available retrieval options based on the identification information you have.',
      },
    ],
  },
  {
    slug: 'kra-email-change',
    category: 'KRA PIN & Registration',
    icon: 'mail-check',
    name: 'KRA Email Change',
    price: 150,
    title: 'KRA Email Change Kenya | Change Email on iTax | Mwash Cyber',
    meta: 'Need a KRA email change? Mwash Cyber assists taxpayers with changing the email linked to their KRA iTax account in Kenya. Service fee KES 150.',
    keywords: [
      'KRA email change Kenya',
      'change KRA iTax email',
      'update email on KRA PIN',
      'reset KRA iTax email',
      'Mwash Cyber KRA email',
    ],
    h1: 'KRA Email Change Service in Kenya',
    intro:
      'Need to change the email address linked to your KRA iTax account? Mwash Cyber provides assistance with the KRA email change process.',
    description:
      'If you no longer use the email address connected to your KRA account, changing your email can be important for receiving tax notifications and accessing your account. We assist taxpayers through the applicable KRA process.',
    who: [
      'People who no longer have access to their old KRA email',
      'Taxpayers who want to update their email address',
      'People experiencing problems receiving KRA emails',
      'People who need assistance updating their iTax contact details',
    ],
    requirements: [
      'Your National ID',
      'Your KRA PIN (if you do not have your PIN, check using your National ID in the Mwash KRA PIN Checker)',
      'A valid new email address',
      'An active phone number',
    ],
    steps: [
      'Contact Mwash Cyber on WhatsApp',
      'Provide your KRA PIN and new email address',
      'We guide you through the applicable email update process',
      'Confirm that the new email address has been updated where applicable',
    ],
    faqs: [
      {
        q: 'How do I change my KRA email address?',
        a: 'The email linked to your KRA iTax account can be updated through the applicable KRA process. Mwash Cyber can assist you with the procedure.',
      },
      {
        q: 'How much does KRA email change cost?',
        a: 'Mwash Cyber charges KES 150 for KRA email change assistance.',
      },
      {
        q: 'Can you change my KRA email if I cannot access the old email?',
        a: 'Depending on your account situation, there are applicable verification procedures. Contact us and we will guide you through the available process.',
      },
      {
        q: 'How long does KRA email change take?',
        a: 'Routine requests may be completed the same day, but the actual turnaround can depend on verification and KRA system availability.',
      },
    ],
  },
  {
    slug: 'nil-returns-filing',
    category: 'KRA Returns & Filing',
    icon: 'file-text',
    name: 'KRA Nil Returns Filing',
    price: 100,
    title: 'KRA Nil Returns Filing Kenya | File Nil Returns Online | Mwash Cyber',
    meta: 'Need to file KRA nil returns in Kenya? Mwash Cyber assists eligible taxpayers with fast nil return filing on iTax. Service fee KES 100.',
    keywords: [
      'KRA nil returns filing Kenya',
      'file KRA nil returns online',
      'how to file nil returns iTax',
      'student KRA nil returns',
      'Mwash Cyber nil returns',
    ],
    h1: 'KRA Nil Returns Filing Service',
    intro:
      'Need help filing your KRA nil returns? Mwash Cyber assists eligible taxpayers with filing nil returns through the applicable KRA process.',
    description:
      'If you have a KRA tax obligation that requires a return but have no income or information to declare for the relevant period, you may need to file a nil return. We can assist with the filing process.',
    who: [
      'Eligible taxpayers with no income to declare',
      'Students and unemployed taxpayers with applicable obligations',
      'Taxpayers who need assistance filing nil returns',
      'People who want help keeping their KRA filing status up to date',
    ],
    requirements: [
      'Your National ID',
      'Your KRA PIN (if you do not have your PIN, check using your National ID in the Mwash KRA PIN Checker)',
      'iTax login details where required',
      'Relevant return period information',
    ],
    steps: [
      'Contact us through WhatsApp',
      'Confirm your KRA PIN and return details',
      'We assist with the applicable nil return',
      'Receive confirmation of the filing',
    ],
    faqs: [
      {
        q: 'How much does KRA nil return filing cost?',
        a: 'Mwash Cyber charges KES 100 for nil return filing assistance.',
      },
      {
        q: 'Who should file KRA nil returns?',
        a: 'A nil return may apply to taxpayers with a relevant tax obligation but no income or tax information to declare for the period. Your specific tax obligation should be considered before filing.',
      },
      {
        q: 'Can I file nil returns online?',
        a: 'Yes. KRA returns are filed through the applicable online tax systems. Mwash Cyber can assist you with the process.',
      },
    ],
  },
  {
    slug: 'p9-returns',
    category: 'KRA Returns & Filing',
    icon: 'banknote',
    name: 'P9 Return Assistance',
    price: 150,
    title: 'P9 Returns Kenya | KRA P9 Return Filing Assistance | Mwash Cyber',
    meta: 'Need help with P9 returns in Kenya? Mwash Cyber assists employees with KRA individual income tax return filing using P9 information for KES 150.',
    keywords: [
      'P9 returns Kenya',
      'file KRA returns with P9',
      'P9 form KRA iTax filing',
      'employee tax returns Kenya',
      'Mwash Cyber P9 filing',
    ],
    h1: 'P9 Return & KRA Filing Assistance',
    intro:
      'Have your P9 but need help filing your KRA individual income tax return? Mwash Cyber can assist you with the filing process.',
    description:
      'Employees commonly use information from their P9 form when completing their annual individual income tax return. We help you navigate the filing process and enter the relevant information correctly.',
    who: [
      'Employed taxpayers with a P9 form',
      'Employees filing their annual individual tax return',
      'Taxpayers who need help understanding P9 information',
      'People who want assistance completing their KRA return',
    ],
    requirements: [
      'Your National ID',
      'Your KRA PIN (if you do not have your PIN, check using your National ID in the Mwash KRA PIN Checker)',
      'P9 form or employment income information',
      'Relevant tax year',
    ],
    steps: [
      'Send your P9 details or contact us',
      'Confirm the tax year and taxpayer details',
      'We assist with the return filing process',
      'Receive filing confirmation',
    ],
    faqs: [
      {
        q: 'What is a P9 used for?',
        a: 'A P9 contains employment income and tax information that is commonly used when completing an employee’s annual individual income tax return.',
      },
      {
        q: 'How much is P9 return assistance?',
        a: 'Mwash Cyber charges KES 150 for P9 return filing assistance.',
      },
      {
        q: 'Do I need my P9 form?',
        a: 'Having your P9 makes the filing process easier because it contains important employment income and tax information.',
      },
    ],
  },
  {
    slug: 'individual-kra-returns',
    category: 'KRA Returns & Filing',
    icon: 'user-check',
    name: 'Individual KRA Returns',
    price: 100,
    title: 'Individual KRA Returns Kenya | File Income Tax Returns | Mwash Cyber',
    meta: 'Need help filing individual KRA returns in Kenya? Mwash Cyber assists taxpayers with annual individual income tax return filing from KES 100.',
    keywords: [
      'individual KRA returns Kenya',
      'file income tax return Kenya',
      'KRA annual tax return',
      'iTax individual return',
    ],
    h1: 'Individual KRA Income Tax Returns',
    intro:
      'Mwash Cyber assists individuals in Kenya with their annual KRA income tax return filing, including taxpayers with employment or other applicable income.',
    description:
      'Individual income tax returns require accurate information for the relevant tax year. We assist taxpayers who need help preparing and submitting their individual KRA returns.',
    who: [
      'Employed individuals',
      'Individuals with additional income',
      'Taxpayers who need annual return filing assistance',
      'People who want help navigating the KRA return process',
    ],
    requirements: [
      'Your National ID',
      'Your KRA PIN (if you do not have your PIN, check using your National ID in the Mwash KRA PIN Checker)',
      'P9 or income information',
      'Details of other income where applicable',
    ],
    steps: [
      'Contact Mwash Cyber',
      'Provide your tax and income information',
      'We assist with preparing the applicable return',
      'Submit and confirm the filing',
    ],
    faqs: [
      {
        q: 'Who needs individual KRA returns?',
        a: 'Tax obligations depend on the taxpayer and registration details. If you have an individual income tax obligation, you may need to submit an annual return.',
      },
      {
        q: 'How much is individual KRA return filing?',
        a: 'Mwash Cyber charges KES 100 for individual KRA return filing assistance.',
      },
      {
        q: 'Can you file an individual return using my P9?',
        a: 'Yes. P9 information can be used when completing an employee’s individual income tax return.',
      },
    ],
  },
  {
    slug: 'business-kra-returns',
    category: 'KRA Returns & Filing',
    icon: 'store',
    name: 'Business KRA Returns',
    price: 300,
    title: 'Business KRA Returns Kenya | Business Tax Return Filing | Mwash Cyber',
    meta: 'Need help with business KRA returns in Kenya? Mwash Cyber assists sole traders and business owners with KRA tax return filing for KES 300.',
    keywords: [
      'business KRA returns Kenya',
      'sole proprietor KRA returns',
      'turnover tax filing Kenya',
      'self-employed KRA tax return',
    ],
    h1: 'Business KRA Tax Return Filing',
    intro:
      'Mwash Cyber assists business owners and self-employed taxpayers with the preparation and filing of applicable KRA business tax returns.',
    description:
      'Business tax filing can involve more information than a simple nil return. We help business owners understand the information needed and navigate the applicable KRA filing process.',
    who: [
      'Sole traders',
      'Self-employed taxpayers',
      'Small business owners',
      'Business owners who need assistance with KRA returns',
    ],
    requirements: [
      'Your National ID',
      'Your KRA PIN (if you do not have your PIN, check using your National ID in the Mwash KRA PIN Checker)',
      'Business income and expense information where applicable',
      'Relevant tax period',
    ],
    steps: [
      'Contact us through WhatsApp',
      'Provide the required business information',
      'We assist with preparing the applicable return',
      'Complete the filing and provide confirmation',
    ],
    faqs: [
      {
        q: 'Can you help with business KRA returns?',
        a: 'Yes. Mwash Cyber assists business owners with applicable KRA return filing.',
      },
      {
        q: 'How much does business KRA return filing cost?',
        a: 'Mwash Cyber charges KES 300 for business KRA return filing assistance.',
      },
      {
        q: 'What information is needed for a business return?',
        a: 'The information depends on the taxpayer and tax obligation, but business income and relevant financial information may be required.',
      },
    ],
  },
  {
    slug: 'company-annual-return',
    category: 'Business & Compliance',
    icon: 'building-2',
    name: 'Company Annual Tax Return',
    price: 500,
    title: 'Company Annual Tax Return Kenya | KRA Company Filing | Mwash Cyber',
    meta: 'Need assistance with company annual tax returns in Kenya? Mwash Cyber provides KRA company tax filing assistance. Service fee KES 500.',
    keywords: [
      'company annual tax return Kenya',
      'KRA corporate tax filing',
      'limited company KRA returns',
      'company iTax filing Kenya',
    ],
    h1: 'Company Annual Tax Return Assistance',
    intro:
      'Mwash Cyber provides assistance to companies that need help with their applicable annual tax return and compliance filing requirements.',
    description:
      'Company tax returns can require more detailed financial and taxpayer information. Our service is designed to help businesses navigate the applicable KRA filing process.',
    who: [
      'Registered companies',
      'Company directors and administrators',
      'Businesses requiring annual tax filing assistance',
      'Companies seeking help with KRA compliance filings',
    ],
    requirements: [
      'Director National ID details',
      'Company KRA PIN (check director or taxpayer PIN using National ID in Mwash KRA PIN Checker if needed)',
      'Company tax and financial information',
      'Relevant tax period',
    ],
    steps: [
      'Contact Mwash Cyber',
      'Confirm company and tax details',
      'Provide the information required for the filing',
      'Complete the applicable filing and receive confirmation',
    ],
    faqs: [
      {
        q: 'How much is company annual tax return assistance?',
        a: 'Mwash Cyber charges KES 500 for company annual tax return assistance.',
      },
      {
        q: 'Can you help a company with KRA filing?',
        a: 'Yes. We assist companies with the applicable KRA tax filing process.',
      },
      {
        q: 'What documents are needed?',
        a: 'Requirements depend on the company’s tax obligation and filing period. Contact us for the specific information needed for your return.',
      },
    ],
  },
  {
    slug: 'kra-tcc-application',
    category: 'KRA Compliance',
    icon: 'award',
    name: 'KRA Tax Compliance Certificate',
    price: 100,
    title: 'KRA TCC Application Kenya | Tax Compliance Certificate | Mwash Cyber',
    meta: 'Need a KRA Tax Compliance Certificate? Mwash Cyber assists taxpayers with TCC application and compliance checks in Kenya for KES 100.',
    keywords: [
      'KRA TCC application Kenya',
      'Tax Compliance Certificate Kenya',
      'apply KRA TCC online',
      'check KRA TCC status',
      'KRA compliance certificate',
    ],
    h1: 'KRA Tax Compliance Certificate (TCC) Application',
    intro:
      'Need your KRA Tax Compliance Certificate? Mwash Cyber assists taxpayers with the TCC application process and helps identify issues that may affect compliance.',
    description:
      'A Tax Compliance Certificate can be required for various official, employment, procurement and business-related purposes. We assist you with the applicable application process.',
    who: [
      'Individuals applying for a Tax Compliance Certificate',
      'Business owners',
      'People requiring a TCC for official purposes',
      'Taxpayers who need assistance with the KRA TCC process',
    ],
    requirements: [
      'Your National ID',
      'Your KRA PIN (if you do not have your PIN, check using your National ID in the Mwash KRA PIN Checker)',
      'Up-to-date tax filing information where applicable',
      'Access to relevant taxpayer information',
    ],
    steps: [
      'Contact Mwash Cyber',
      'Check the relevant taxpayer details',
      'We assist with the TCC application process',
      'Receive the available application outcome',
    ],
    faqs: [
      {
        q: 'What is a KRA TCC?',
        a: 'A Tax Compliance Certificate is a document issued by KRA to taxpayers who meet the applicable compliance requirements.',
      },
      {
        q: 'How much is KRA TCC application assistance?',
        a: 'Mwash Cyber charges KES 100 for TCC application assistance.',
      },
      {
        q: 'Is TCC approval guaranteed?',
        a: 'No. Issuance depends on meeting the applicable KRA compliance requirements. We assist with the application process but cannot guarantee issuance.',
      },
    ],
  },
  {
    slug: 'kra-waiver-application',
    category: 'KRA Compliance',
    icon: 'scale',
    name: 'KRA Waiver Application',
    price: 200,
    title: 'KRA Waiver Application Kenya | Tax Penalty Waiver Assistance | Mwash Cyber',
    meta: 'Need help with a KRA waiver application? Mwash Cyber assists taxpayers with KRA tax penalty and interest waiver requests in Kenya for KES 200.',
    keywords: [
      'KRA waiver application Kenya',
      'KRA penalty waiver request',
      'remove KRA penalties iTax',
      'KRA interest waiver',
    ],
    h1: 'KRA Waiver Application Assistance',
    intro:
      'If you have KRA penalties or interest and need to apply for a waiver, Mwash Cyber can assist you with the applicable waiver application process.',
    description:
      'Tax penalty and interest waiver requests are subject to KRA requirements and approval. Our role is to assist you with preparing and navigating the applicable application process.',
    who: [
      'Taxpayers with applicable KRA penalties',
      'Individuals seeking assistance with waiver requests',
      'Business owners dealing with tax compliance issues',
      'Taxpayers who need help navigating the waiver application',
    ],
    requirements: [
      'Your National ID',
      'Your KRA PIN (if you do not have your PIN, check using your National ID in the Mwash KRA PIN Checker)',
      'Details of the relevant tax obligation and penalties or interest',
      'Supporting information where required',
    ],
    steps: [
      'Contact us and explain your situation',
      'Provide the relevant taxpayer information',
      'We assist with the applicable waiver application',
      'Track the application and available outcome',
    ],
    faqs: [
      {
        q: 'What is a KRA waiver?',
        a: 'A KRA waiver application is a request for relief from applicable tax penalties or interest, subject to KRA rules and approval.',
      },
      {
        q: 'How much is KRA waiver application assistance?',
        a: 'Mwash Cyber charges KES 200 for waiver application assistance.',
      },
      {
        q: 'Is a KRA waiver guaranteed?',
        a: 'No. Approval depends on the circumstances and the applicable KRA requirements. Mwash Cyber cannot guarantee approval.',
      },
    ],
  },
  {
    slug: 'etims-onboarding',
    category: 'Business & Compliance',
    icon: 'receipt',
    name: 'eTIMS Onboarding',
    price: 200,
    title: 'eTIMS Onboarding Kenya | eTIMS Registration & Setup | Mwash Cyber',
    meta: 'Need eTIMS onboarding in Kenya? Mwash Cyber assists businesses with eTIMS registration, onboarding and setup. Service fee KES 200.',
    keywords: [
      'eTIMS onboarding Kenya',
      'KRA eTIMS registration',
      'eTIMS setup small business',
      'eTIMS Lite Kenya',
      'Mwash Cyber eTIMS',
    ],
    h1: 'eTIMS Onboarding & Registration Assistance',
    intro:
      'Need help getting started with eTIMS? Mwash Cyber assists businesses and taxpayers with eTIMS onboarding and the applicable registration process.',
    description:
      'eTIMS is part of Kenya’s electronic tax invoicing environment. We help businesses navigate the onboarding process and understand the information required for setup.',
    who: [
      'Small businesses',
      'Sole traders',
      'Companies',
      'Businesses that need assistance with eTIMS onboarding',
    ],
    requirements: [
      'Your National ID',
      'Your KRA PIN (if you do not have your PIN, check using your National ID in the Mwash KRA PIN Checker)',
      'Business details and contact information',
      'Other information required during eTIMS onboarding',
    ],
    steps: [
      'Contact Mwash Cyber',
      'Confirm your business details',
      'We assist with the eTIMS onboarding process',
      'Complete the applicable setup and confirmation',
    ],
    faqs: [
      {
        q: 'What is eTIMS?',
        a: 'eTIMS is an electronic tax invoicing system used within Kenya’s tax administration environment.',
      },
      {
        q: 'How much is eTIMS onboarding assistance?',
        a: 'Mwash Cyber charges KES 200 for eTIMS onboarding assistance.',
      },
      {
        q: 'Can you help a small business with eTIMS?',
        a: 'Yes. We assist small businesses, sole traders and companies with the applicable onboarding process.',
      },
    ],
  },
];

export const SERVICE_CATEGORIES = [
  'All Services',
  'KRA PIN & Registration',
  'KRA Returns & Filing',
  'KRA Compliance',
  'Business & Compliance',
] as const;

export function getServiceBySlug(slug: string): KraService | undefined {
  const normalized = slug.replace(/^\/+|\/+$/g, '').toLowerCase();
  return SERVICES.find((s) => s.slug === normalized);
}

export function getRelatedServices(slug: string): KraService[] {
  return SERVICES.filter((s) => s.slug !== slug);
}

export function getSiteUrl(path = '', baseUrl?: string): string {
  const base = (baseUrl || SITE_CONFIG.SITE_URL).replace(/\/+$/, '');
  const cleanPath = path.replace(/^\/+/, '');
  return cleanPath ? `${base}/${cleanPath}` : `${base}/`;
}

export function getWhatsAppUrl(serviceName = '', customNotes = ''): string {
  let message = serviceName
    ? `Hello Mwash Cyber, I need assistance with ${serviceName}.`
    : 'Hello Mwash Cyber, I need assistance with KRA services.';
  if (customNotes.trim()) {
    message += ` ${customNotes.trim()}`;
  }
  return `https://wa.me/${SITE_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface BusinessStatus {
  isOpen: boolean;
  label: string;
  nairobiTime: string;
  hours: string;
}

export function getBusinessOpenStatus(date = new Date()): BusinessStatus {
  const formatter = new Intl.DateTimeFormat('en-KE', {
    timeZone: SITE_CONFIG.TIMEZONE,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const currentMinutes = hour * 60 + minute;

  const openingMinutes = SITE_CONFIG.OPEN_HOUR * 60 + SITE_CONFIG.OPEN_MINUTE;
  const closingMinutes = SITE_CONFIG.CLOSE_HOUR * 60 + SITE_CONFIG.CLOSE_MINUTE;
  const isOpen = currentMinutes >= openingMinutes && currentMinutes < closingMinutes;

  const displayTime = new Intl.DateTimeFormat('en-KE', {
    timeZone: SITE_CONFIG.TIMEZONE,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date);

  return {
    isOpen,
    label: isOpen ? 'Open now' : 'Currently closed',
    nairobiTime: `${displayTime} EAT`,
    hours: SITE_CONFIG.BUSINESS_HOURS,
  };
}

export function buildJsonLdGraph(
  service?: KraService | null,
  baseUrl?: string,
  allServices: KraService[] = SERVICES
) {
  const rootUrl = getSiteUrl('', baseUrl);
  const checkerUrl = SITE_CONFIG.KRA_CHECKER_URL;

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebSite',
      '@id': `${rootUrl}#website`,
      name: SITE_CONFIG.SITE_NAME,
      url: rootUrl,
      inLanguage: 'en-KE',
      publisher: {
        '@id': `${rootUrl}#business`,
      },
      relatedLink: [checkerUrl],
    },
    {
      '@type': 'WebApplication',
      '@id': `${checkerUrl}#checker`,
      name: 'Mwash KRA PIN Checker',
      alternateName: ['KRA PIN Checker by ID', 'KRA PIN Verification Tool Kenya'],
      url: checkerUrl,
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'All',
      inLanguage: 'en-KE',
      keywords: 'check KRA PIN using ID, KRA PIN checker Kenya, verify KRA PIN with National ID',
      description:
        'Verify and check your KRA PIN using your National ID or PIN online with the Mwash KRA PIN Checker before filing returns or applying for KRA services.',
      featureList: [
        'Check KRA PIN using National ID',
        'Verify KRA PIN status and taxpayer details',
        'Mobile-friendly instant lookup in Kenya',
      ],
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'KES',
      },
      provider: {
        '@id': `${rootUrl}#business`,
      },
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${rootUrl}#business`,
      name: SITE_CONFIG.BUSINESS_NAME,
      alternateName: SITE_CONFIG.SITE_NAME,
      url: rootUrl,
      sameAs: [checkerUrl],
      telephone: `+${SITE_CONFIG.WHATSAPP_NUMBER}`,
      priceRange: 'KES 100 - KES 500',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Nairobi',
        addressCountry: 'KE',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: -1.286389,
        longitude: 36.817223,
      },
      areaServed: {
        '@type': 'Country',
        name: 'Kenya',
      },
      availableLanguage: ['English', 'Swahili'],
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday',
          ],
          opens: '08:00',
          closes: '21:30',
        },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'KRA Services in Kenya',
        itemListElement: allServices.map((s) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: s.name,
            url: getSiteUrl(s.slug, baseUrl),
          },
          price: String(s.price),
          priceCurrency: 'KES',
        })),
      },
    },
  ];

  if (!service) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${rootUrl}#faq`,
      mainEntity: HOME_FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    });
  } else {
    const canonical = getSiteUrl(service.slug, baseUrl);
    graph.push(
      {
        '@type': 'Service',
        '@id': `${canonical}#service`,
        name: service.name,
        serviceType: service.name,
        description: service.description,
        url: canonical,
        provider: {
          '@id': `${rootUrl}#business`,
        },
        areaServed: {
          '@type': 'Country',
          name: 'Kenya',
        },
        isRelatedTo: {
          '@id': `${checkerUrl}#checker`,
        },
        offers: {
          '@type': 'Offer',
          price: String(service.price),
          priceCurrency: 'KES',
          url: canonical,
        },
      },
      {
        '@type': 'HowTo',
        '@id': `${canonical}#howto`,
        name: `How ${service.name} Works`,
        description: service.intro,
        supply: service.requirements.map((req) => ({
          '@type': 'HowToSupply',
          name: req,
        })),
        step: service.steps.map((stepText, idx) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          name: stepText,
          text: stepText,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonical}#faq`,
        mainEntity: service.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'KRA Services',
            item: rootUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: service.name,
            item: canonical,
          },
        ],
      }
    );
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function generateSitemapXml(baseUrl?: string, lastmod?: string): string {
  const modifiedDate = lastmod || new Date().toISOString().split('T')[0];
  const urls = [
    `  <url>\n    <loc>${getSiteUrl('', baseUrl)}</loc>\n    <lastmod>${modifiedDate}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>`,
    ...SERVICES.map(
      (service) =>
        `  <url>\n    <loc>${getSiteUrl(service.slug, baseUrl)}</loc>\n    <lastmod>${modifiedDate}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.9</priority>\n  </url>`
    ),
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>`;
}

export function generateRobotsTxt(baseUrl?: string): string {
  const sitemapUrl = getSiteUrl('sitemap.xml', baseUrl);
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/inquiries',
    '',
    'User-agent: Googlebot',
    'Allow: /',
    '',
    'User-agent: Bingbot',
    'Allow: /',
    '',
    `Sitemap: ${sitemapUrl}`,
    '',
  ].join('\n');
}
