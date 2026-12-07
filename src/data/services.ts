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
  turnaround: string;
  title: string;
  meta: string;
  keywords: string[];
  h1: string;
  intro: string;
  description: string;
  deadlineNote: string;
  commonIssues: string[];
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

export const LEGACY_SLUG_ALIASES: Record<string, string> = {
  'kra-pin': 'kra-pin-registration',
  'pin-registration': 'kra-pin-registration',
  'pin-retrieval': 'kra-pin-retrieval',
  'lost-kra-pin': 'kra-pin-retrieval',
  'email-change': 'kra-email-change',
  'itax-email-change': 'kra-email-change',
  'nil-returns': 'nil-returns-filing',
  'kra-nil-returns': 'nil-returns-filing',
  'p9-return': 'p9-returns',
  'p9-filing': 'p9-returns',
  'individual-returns': 'individual-kra-returns',
  'business-returns': 'business-kra-returns',
  'company-returns': 'company-annual-return',
  'company-annual-returns': 'company-annual-return',
  tcc: 'kra-tcc-application',
  'kra-tcc': 'kra-tcc-application',
  waiver: 'kra-waiver-application',
  'kra-waiver': 'kra-waiver-application',
  etims: 'etims-onboarding',
  'etims-registration': 'etims-onboarding',
};

export const KRA_DEADLINES = [
  {
    obligation: 'Individual Income Tax & Nil Returns',
    deadline: '30th June every year (for previous year)',
    penalty: 'KES 2,000 or 5% of tax due (whichever is higher)',
    relatedSlug: 'nil-returns-filing',
    actionLabel: 'File Nil / Individual Return',
  },
  {
    obligation: 'Employed Taxpayers (P9 Returns)',
    deadline: '1st January – 30th June annually',
    penalty: 'KES 2,000 late filing penalty + monthly interest on unpaid tax',
    relatedSlug: 'p9-returns',
    actionLabel: 'Get P9 Filing Help',
  },
  {
    obligation: 'Company Annual Income Tax Return',
    deadline: 'Within 6 months after company financial year-end',
    penalty: 'KES 20,000 or 5% of tax due (whichever is higher)',
    relatedSlug: 'company-annual-return',
    actionLabel: 'Company Return Assistance',
  },
  {
    obligation: 'Turnover Tax (TOT) & Monthly VAT',
    deadline: '20th of the following month',
    penalty: 'Late filing & payment penalties apply monthly',
    relatedSlug: 'business-kra-returns',
    actionLabel: 'Business Returns Help',
  },
] as const;

export const KENYA_COUNTIES_SERVED = [
  'Nairobi',
  'Mombasa',
  'Kisumu',
  'Nakuru',
  'Eldoret (Uasin Gishu)',
  'Kiambu & Thika',
  'Machakos',
  'Nyeri',
  'Meru',
  'Kakamega',
  'Kisii',
  'Kilifi',
] as const;

export const HOME_FAQS: ServiceFaq[] = [
  {
    q: 'What KRA services does Mwash Cyber assist with in Kenya?',
    a: 'Mwash Cyber is a KRA Ushuru Mashinani Service Partner assisting individuals and businesses across Kenya with KRA PIN registration, KRA PIN retrieval, KRA iTax email changes, nil returns, P9 returns, individual and business income tax returns, company annual returns, Tax Compliance Certificates (TCC), penalty waiver requests, and eTIMS onboarding.',
  },
  {
    q: 'How can I check my KRA PIN using my National ID if I do not have it?',
    a: 'If you do not have or cannot remember your KRA PIN, you can check and verify your KRA PIN using your National ID in the Mwash KRA PIN Checker at https://krachecker.mwashcyber.co.ke/, or request our KRA PIN Retrieval or KRA PIN Registration assistance on WhatsApp.',
  },
  {
    q: 'What happens if I miss the 30th June KRA tax return deadline in Kenya?',
    a: 'Filing individual or nil returns after the 30th June deadline attracts a statutory late-filing penalty of KES 2,000 for individuals (and KES 20,000 for companies). Mwash Cyber can help you file overdue returns quickly and guide you on submitting a KRA penalty waiver request where applicable.',
  },
  {
    q: 'Can you change my KRA iTax email if I lost access to my old email address?',
    a: 'Yes. Many taxpayers lose access to old Yahoo or Gmail accounts linked to iTax. We assist you with the KRA iTax email change process for KES 150 so you can receive OTP codes, reset your password, and file returns.',
  },
  {
    q: 'How much do Mwash Cyber KRA services cost and how fast is turnaround?',
    a: 'All KRA service requests are handled in under 10 minutes (typically 5–9 minutes, subject to iTax portal availability). Service assistance fees are KES 100 for KRA PIN registration, PIN retrieval, nil returns, individual returns, and TCC applications; KES 150 for iTax email changes and P9 returns; KES 200 for waivers and eTIMS onboarding; KES 300 for business returns; and KES 500 for company annual returns.',
  },
  {
    q: 'Can I access Mwash Cyber KRA services outside Nairobi?',
    a: 'Yes. Although Mwash Cyber is based in Nairobi, we serve taxpayers across all 47 counties in Kenya online via WhatsApp and our online request form from Monday to Sunday, 8:00 AM to 9:30 PM EAT.',
  },
];

export const SERVICES: KraService[] = [
  {
    slug: 'kra-pin-registration',
    category: 'KRA PIN & Registration',
    icon: 'id-card',
    name: 'KRA PIN Registration',
    price: 100,
    turnaround: 'Under 10 mins (5–9 mins)',
    title: 'KRA PIN Registration Kenya | Apply & Get Your KRA PIN Online | Mwash Cyber',
    meta: 'Need a KRA PIN in Kenya? Mwash Cyber helps Kenyan citizens, students, and businesses apply for a KRA PIN on iTax and get the PIN certificate same day for KES 100.',
    keywords: [
      'KRA PIN registration Kenya',
      'apply KRA PIN online',
      'how to get KRA PIN in Kenya',
      'KRA iTax PIN registration',
      'KRA PIN certificate Kenya',
      'Mwash Cyber KRA PIN',
    ],
    h1: 'KRA PIN Registration Service in Kenya',
    intro:
      'Need to register for a new KRA PIN? Mwash Cyber assists individuals, students, employees, and businesses with fast iTax KRA PIN registration and delivers your official KRA PIN certificate.',
    description:
      'A Kenya Revenue Authority (KRA) Personal Identification Number (PIN) is mandatory in Kenya for employment, opening bank or M-Pesa business accounts, HELB applications, NTSA TIMS vehicle transfers, land transactions, and business registration. Our Ushuru Mashinani team guides you cleanly through iTax registration without errors or duplicate-ID rejections.',
    deadlineNote:
      'Once your KRA PIN is issued, remember to file annual income tax or nil returns before 30th June each year to avoid a KES 2,000 late-filing penalty.',
    commonIssues: [
      'Error showing your National ID already has an existing KRA PIN registered',
      'Confusion choosing the correct resident individual vs business tax obligation',
      'Missing confirmation email or failure to download the PDF PIN certificate',
      'First-time registration for students, job seekers, and newly employed staff',
    ],
    who: [
      'Kenyan citizens applying for a KRA PIN for the first time using a National ID',
      'University and college students registering for HELB or attachment',
      'Job seekers needing a KRA PIN certificate for onboarding or bank account opening',
      'Businesses and sole proprietors setting up KRA tax obligations',
    ],
    requirements: [
      'Original National ID (or valid identification details)',
      'An active mobile phone number',
      'A working email address you can currently access',
      'If unsure whether you already have a KRA PIN, check using your National ID in the Mwash KRA PIN Checker first',
    ],
    steps: [
      'Submit your details in our request form or message Mwash Cyber on WhatsApp',
      'We verify whether your National ID already holds a KRA PIN',
      'We complete the iTax KRA PIN registration application accurately',
      'Receive your new KRA PIN number and downloadable PDF PIN certificate',
    ],
    faqs: [
      {
        q: 'How much does KRA PIN registration cost at Mwash Cyber?',
        a: 'Mwash Cyber service assistance for KRA PIN registration is KES 100. KRA itself does not charge a registration fee, so you only pay our cyber assistance fee.',
      },
      {
        q: 'How long does it take to get my KRA PIN certificate?',
        a: 'Individual KRA PIN registrations are completed in under 10 minutes during our operating hours (8:00 AM – 9:30 PM EAT), depending on iTax system availability.',
      },
      {
        q: 'What if the system says my National ID already has a KRA PIN?',
        a: 'You can check using your National ID in the Mwash KRA PIN Checker or ask us for KRA PIN Retrieval (KES 100) and KRA Email Change (KES 150) if you lost access to the email used earlier.',
      },
      {
        q: 'What do I need for KRA PIN registration in Kenya?',
        a: 'You need your National ID details, an active Kenyan mobile number, a working email address, and basic residential details (county, constituency, and town).',
      },
    ],
  },
  {
    slug: 'kra-pin-retrieval',
    category: 'KRA PIN & Registration',
    icon: 'file-check',
    name: 'KRA PIN Retrieval',
    price: 100,
    turnaround: 'Under 10 mins (5–8 mins)',
    title: 'KRA PIN Retrieval Kenya | Recover & Download KRA PIN Certificate | Mwash Cyber',
    meta: 'Lost your KRA PIN or certificate? Get fast KRA PIN retrieval in Kenya from Mwash Cyber. Check with your National ID and download your certificate for KES 100.',
    keywords: [
      'KRA PIN retrieval Kenya',
      'lost KRA PIN certificate',
      'how to recover KRA PIN using ID number',
      'download KRA PIN certificate online',
      'KRA PIN checker by ID',
    ],
    h1: 'KRA PIN Retrieval & Certificate Download',
    intro:
      'Lost your KRA PIN certificate or cannot remember your KRA PIN number? Mwash Cyber helps you recover your PIN details and download a fresh KRA PIN certificate.',
    description:
      'If you registered for a KRA PIN years ago and misplaced the document—or forgot your PIN number when applying for a job, loan, or NTSA service—our retrieval assistance helps you verify your existing PIN using your National ID and regain access to your certificate.',
    deadlineNote:
      'Having an old or forgotten KRA PIN still carries an annual filing obligation. Once retrieved, check if any prior years are unfiled to prevent accumulating KES 2,000 annual penalties.',
    commonIssues: [
      'Forgotten KRA PIN number when you only have your National ID',
      'Lost printed KRA PIN certificate needed urgently for employer onboarding',
      'Old KRA PIN linked to an inaccessible email address or phone number',
      'iTax account locked after multiple wrong password attempts',
    ],
    who: [
      'Individuals who forgot their KRA PIN number',
      'Taxpayers who know their PIN but need a clean PDF copy of the certificate',
      'People whose old email is no longer accessible and need recovery guidance',
      'Job applicants and bank customers needing urgent KRA PIN verification',
    ],
    requirements: [
      'Your National ID (or valid identification details)',
      'Your KRA PIN (if you do not have or remember your PIN, check with your National ID in the Mwash KRA PIN Checker)',
      'An active phone number',
      'A working email address where applicable',
    ],
    steps: [
      'Submit your National ID details in the form or contact us on WhatsApp',
      'Check or confirm your existing KRA PIN record',
      'We assist with retrieving your KRA PIN certificate and iTax access',
      'Receive your KRA PIN details and PDF certificate ready for printing or upload',
    ],
    faqs: [
      {
        q: 'Can I retrieve my KRA PIN using only my National ID?',
        a: 'Yes. You can check your KRA PIN status using your National ID in the Mwash KRA PIN Checker, and we can assist you in retrieving your KRA PIN certificate for KES 100.',
      },
      {
        q: 'How much is KRA PIN retrieval?',
        a: 'Mwash Cyber charges KES 100 for KRA PIN retrieval assistance. If your iTax email also needs updating to download the certificate, we will advise upfront.',
      },
      {
        q: 'What if I also forgot my iTax password and old email?',
        a: 'We can combine retrieval with a KRA iTax Email Change (KES 150) so you can reset your password and receive your PIN certificate directly.',
      },
      {
        q: 'How fast can I get my lost KRA PIN certificate?',
        a: 'When your iTax email is active, retrieval takes under 10 minutes during working hours (8:00 AM – 9:30 PM EAT).',
      },
    ],
  },
  {
    slug: 'kra-email-change',
    category: 'KRA PIN & Registration',
    icon: 'mail-check',
    name: 'KRA Email Change',
    price: 150,
    turnaround: 'Under 10 mins',
    title: 'KRA Email Change Kenya | Update iTax Email Address Without Old Email | Mwash Cyber',
    meta: 'Lost access to your old KRA iTax email? Mwash Cyber helps Kenyan taxpayers change their KRA PIN email address safely on iTax. Service fee KES 150.',
    keywords: [
      'KRA email change Kenya',
      'how to change KRA iTax email without old email',
      'update email on KRA PIN',
      'change KRA PIN email online',
      'Mwash Cyber KRA email change',
    ],
    h1: 'KRA Email Change Service in Kenya',
    intro:
      'Locked out of your iTax account because your KRA PIN is linked to an old, lost, or cyber-registered email? Mwash Cyber assists you with updating your KRA iTax email address.',
    description:
      'Your iTax email address is where KRA sends password reset links, One-Time Passwords (OTPs), return acknowledgements, and TCC notifications. When a cyber café registered your PIN years ago using their email, or you lost access to an old Yahoo/Gmail address, we guide you through the official KRA email update procedure.',
    deadlineNote:
      'Do not wait until 30th June to fix an inaccessible iTax email—high portal traffic near deadlines slows verification. Update your email early so you can file returns on time.',
    commonIssues: [
      'PIN was registered years ago using someone else’s or a cyber café’s email',
      'Lost password or deleted old Yahoo/Gmail account linked to iTax',
      'Not receiving iTax password reset or OTP verification emails',
      'Updating business or individual contact email for official KRA notices',
    ],
    who: [
      'Taxpayers who no longer have access to their old KRA email address',
      'People whose KRA PIN was created with a cyber café or relative’s email',
      'Taxpayers unable to receive iTax OTP or password reset links',
      'Individuals and businesses updating their official iTax contact email',
    ],
    requirements: [
      'Your National ID',
      'Your KRA PIN (if you do not have your PIN, check using your National ID in the Mwash KRA PIN Checker)',
      'A valid new email address you actively control',
      'An active mobile phone number',
    ],
    steps: [
      'Enter your National ID, KRA PIN, and new email address in the form or on WhatsApp',
      'Confirm whether you still have access to the old email or need verification',
      'We guide and process the applicable KRA iTax email update steps',
      'Confirm the new email is active so you can reset your iTax password and log in',
    ],
    faqs: [
      {
        q: 'Can I change my KRA email if I lost access to the old email?',
        a: 'Yes. KRA provides verification routes when the old email is inaccessible. Share your details with us and we will guide you through the applicable update procedure.',
      },
      {
        q: 'How much does KRA email change cost?',
        a: 'Mwash Cyber charges KES 150 for KRA email change assistance.',
      },
      {
        q: 'How long does a KRA iTax email change take?',
        a: 'Your iTax email update is processed in under 10 minutes, though final activation can depend on KRA verification and iTax portal availability.',
      },
      {
        q: 'Will changing my email affect my KRA PIN number?',
        a: 'No. Your KRA PIN remains permanently the same; only the contact email linked to your iTax profile changes.',
      },
    ],
  },
  {
    slug: 'nil-returns-filing',
    category: 'KRA Returns & Filing',
    icon: 'file-text',
    name: 'KRA Nil Returns Filing',
    price: 100,
    turnaround: 'Under 5 mins',
    title: 'KRA Nil Returns Filing Kenya | File Nil Returns Online Fast | Mwash Cyber',
    meta: 'File your KRA nil returns online in minutes with Mwash Cyber. Assistance for students, unemployed taxpayers, and dormant PINs in Kenya. Fee KES 100.',
    keywords: [
      'KRA nil returns filing Kenya',
      'file KRA nil returns online',
      'how to file KRA nil returns',
      'student KRA nil returns Kenya',
      'KRA nil return acknowledgement receipt',
    ],
    h1: 'KRA Nil Returns Filing Service in Kenya',
    intro:
      'Have a KRA PIN with no taxable income for the year? Mwash Cyber helps eligible taxpayers file KRA nil returns accurately on iTax and delivers your official KRA acknowledgement receipt.',
    description:
      'Every active KRA PIN holder with a Resident Individual Income Tax obligation is legally required to submit an annual return—even if they earned zero income during the year. Filing a nil return keeps your tax status compliant, protects you from automatic KES 2,000 late-filing penalties, and keeps you eligible for a Tax Compliance Certificate (TCC).',
    deadlineNote:
      'KRA annual nil returns for the previous calendar year are due on or before 30th June. Late filing triggers an automatic KES 2,000 penalty per missed year for individuals.',
    commonIssues: [
      'Missed previous tax years showing pending returns on iTax',
      'Students or unemployed youth unsure whether they qualify for a nil return',
      'Need the KRA Nil Return Acknowledgement Receipt urgently for a job or loan',
      'Forgotten iTax password blocking self-filing before the 30th June deadline',
    ],
    who: [
      'University/college students and unemployed Kenyans holding a KRA PIN',
      'Eligible individuals with zero income to declare for the relevant tax year',
      'Taxpayers clearing pending prior-year nil returns to stay compliant',
      'Anyone needing a quick KRA Nil Return Acknowledgement Receipt PDF',
    ],
    requirements: [
      'Your National ID',
      'Your KRA PIN (if you do not have your PIN, check using your National ID in the Mwash KRA PIN Checker)',
      'iTax login details where required',
      'Relevant return year or period (e.g. 2025 or prior missed years)',
    ],
    steps: [
      'Submit your National ID, KRA PIN, and return year in our form or on WhatsApp',
      'Confirm that a nil return applies to your tax obligation for that period',
      'We prepare and submit the nil return on KRA iTax',
      'Receive your official KRA Return Acknowledgement Receipt PDF',
    ],
    faqs: [
      {
        q: 'How much does KRA nil return filing cost?',
        a: 'Mwash Cyber charges KES 100 per nil return filing assistance.',
      },
      {
        q: 'Who is eligible to file a KRA nil return?',
        a: 'Taxpayers who hold an active KRA PIN obligation (such as Resident Individual Income Tax) and had zero income or transactions to declare during that tax period.',
      },
      {
        q: 'Can an employed person with a P9 file a nil return?',
        a: 'No. If you earned employment income or received a P9 form, you must file an employment income return using your P9 figures—not a nil return. Use our P9 Return Assistance (KES 150).',
      },
      {
        q: 'What is the penalty if I do not file KRA nil returns by June 30?',
        a: 'Missing the 30th June deadline attracts a KES 2,000 penalty for individuals (and KES 20,000 for companies) for each unfiled year.',
      },
    ],
  },
  {
    slug: 'p9-returns',
    category: 'KRA Returns & Filing',
    icon: 'banknote',
    name: 'P9 Return Assistance',
    price: 150,
    turnaround: 'Under 10 mins',
    title: 'KRA P9 Returns Kenya | File Income Tax Using P9 Form Online | Mwash Cyber',
    meta: 'Have your P9 form? Mwash Cyber assists employed Kenyans with accurate KRA P9 income tax return filing on iTax and delivers your filing receipt for KES 150.',
    keywords: [
      'P9 returns Kenya',
      'how to file KRA returns using P9 form',
      'KRA P9 form filing online',
      'employee PAYE tax return Kenya',
      'Mwash Cyber P9 return',
    ],
    h1: 'P9 Return & KRA Filing Assistance',
    intro:
      'Have your employer P9 form ready and want your annual KRA tax return filed accurately without calculation mistakes? Mwash Cyber completes your iTax P9 return for KES 150.',
    description:
      'Employed Kenyans must file an annual Resident Individual Income Tax return using figures from their P9A tax deduction card—including gross pay, PAYE deducted, NSSF, SHIF/NHIF, housing levy, and personal relief. Entering figures in the wrong iTax sheet can create false tax balances; our team verifies your P9 entries carefully before submission.',
    deadlineNote:
      'Employment P9 returns must be filed between 1st January and 30th June every year. Late submission results in a KES 2,000 fine even if your employer already deducted PAYE every month.',
    commonIssues: [
      'Employer figures pre-populated on iTax needing verification against your P9 PDF',
      'Working for two employers in the same year and combining two P9 forms',
      'Applying mortgage interest, life insurance, or SHIF/NHIF relief accurately',
      'Avoiding accidental tax-due errors caused by entering wrong PAYE fields',
    ],
    who: [
      'Salaried employees in Kenya with one or more P9 forms',
      'Civil servants, teachers (TSC), and corporate staff filing annual returns',
      'Employees who changed jobs mid-year and hold multiple P9 forms',
      'Employed taxpayers needing a clean filing receipt for TCC or loan applications',
    ],
    requirements: [
      'Your National ID',
      'Your KRA PIN (if you do not have your PIN, check using your National ID in the Mwash KRA PIN Checker)',
      'Your P9 form (or employer PAYE/income details)',
      'Relevant tax year (plus insurance/mortgage relief certificates if claiming)',
    ],
    steps: [
      'Submit your details in the form or send your P9 photo/PDF on WhatsApp',
      'We verify your tax year, PAYE deductions, and applicable reliefs',
      'We complete and submit the Resident Individual return on KRA iTax',
      'Receive your official KRA Return Acknowledgement Receipt',
    ],
    faqs: [
      {
        q: 'Do I still need to file KRA returns if my employer deducts PAYE every month?',
        a: 'Yes. Even when PAYE is deducted at source, Kenyan law requires every employee with a KRA PIN to file an annual return using their P9 before 30th June.',
      },
      {
        q: 'How much does P9 return filing assistance cost?',
        a: 'Mwash Cyber charges KES 150 for P9 return filing assistance.',
      },
      {
        q: 'What if I worked for two employers in one year?',
        a: 'Both P9 forms must be combined in the same annual iTax return. Send both P9 forms on WhatsApp and we will consolidate them accurately.',
      },
      {
        q: 'What if my employer has not given me a P9 form?',
        a: 'You can request your P9 from your HR/payroll office or check if employer PAYE totals are auto-populated inside your iTax portal, which we can verify together.',
      },
    ],
  },
  {
    slug: 'individual-kra-returns',
    category: 'KRA Returns & Filing',
    icon: 'user-check',
    name: 'Individual KRA Returns',
    price: 100,
    turnaround: 'Under 10 mins',
    title: 'Individual KRA Returns Kenya | File Personal Income Tax Online | Mwash Cyber',
    meta: 'File your individual KRA income tax return in Kenya with Mwash Cyber. Assistance for employed, freelance, and self-employed individuals from KES 100.',
    keywords: [
      'individual KRA returns Kenya',
      'file personal income tax return Kenya',
      'KRA iTax individual return',
      'freelancer KRA tax return Kenya',
    ],
    h1: 'Individual KRA Income Tax Returns',
    intro:
      'Mwash Cyber helps individuals across Kenya prepare and submit accurate annual KRA income tax returns on iTax—whether you earned employment, side-hustle, rental, or zero income.',
    description:
      'Individual KRA returns cover Resident Individual Income Tax (IT1) declarations for the calendar year. Depending on your income sources, you may declare employment income, consultancy/freelance earnings, or submit a nil declaration. We ensure your return matches your actual obligation cleanly.',
    deadlineNote:
      'Individual income tax returns are due by 30th June each year. Any tax payable (balance of tax) must also be settled on or before 30th April / 30th June as applicable to avoid interest.',
    commonIssues: [
      'Unsure whether to file a nil return or declare side-hustle / freelance income',
      'Withholding tax certificates (WHT) from clients needing proper declaration',
      'Clearing multiple unfiled past years to unblock a Tax Compliance Certificate',
      'IT1 Excel macro errors when uploading returns manually on iTax',
    ],
    who: [
      'Salaried individuals and contract workers',
      'Freelancers, consultants, and digital creators in Kenya',
      'Individuals combining employment income with side-business income',
      'Taxpayers clearing overdue annual individual returns',
    ],
    requirements: [
      'Your National ID',
      'Your KRA PIN (if you do not have your PIN, check using your National ID in the Mwash KRA PIN Checker)',
      'P9 or income and withholding certificate details',
      'Details of other income or expenses where applicable',
    ],
    steps: [
      'Submit your details in our form or chat on WhatsApp',
      'Share your income summary or P9/withholding certificates',
      'We prepare and validate the Individual Income Tax (IT1) return',
      'Receive your KRA filing confirmation and acknowledgement receipt',
    ],
    faqs: [
      {
        q: 'How much is individual KRA return filing at Mwash Cyber?',
        a: 'Individual KRA return filing assistance starts at KES 100 (KES 150 where full P9 computation is included).',
      },
      {
        q: 'Can freelancers or online workers file individual KRA returns?',
        a: 'Yes. Freelancers and consultants can declare income and expenses under their individual KRA PIN.',
      },
      {
        q: 'What if I missed filing returns for previous years?',
        a: 'We can help file pending prior-year returns one by one and advise on applying for a penalty waiver where applicable.',
      },
    ],
  },
  {
    slug: 'business-kra-returns',
    category: 'KRA Returns & Filing',
    icon: 'store',
    name: 'Business KRA Returns',
    price: 300,
    turnaround: 'Under 10 mins',
    title: 'Business KRA Returns Kenya | Turnover Tax, Sole Trader & VAT Filing | Mwash Cyber',
    meta: 'Need help filing business KRA returns in Kenya? Mwash Cyber assists sole proprietors, shops, and SMEs with Turnover Tax, IT1, and business tax filing for KES 300.',
    keywords: [
      'business KRA returns Kenya',
      'sole proprietor KRA tax return',
      'Turnover Tax TOT filing Kenya',
      'small business KRA returns',
    ],
    h1: 'Business KRA Tax Return Filing',
    intro:
      'Mwash Cyber assists sole proprietors, shop owners, contractors, and self-employed Kenyans with preparing and submitting accurate business KRA returns, including Turnover Tax (TOT) and annual business IT1 filings.',
    description:
      'Running a business in Kenya comes with recurring KRA obligations—whether monthly Turnover Tax (1.5% on gross sales for eligible SMEs), VAT, or annual profit-and-loss declarations under your personal PIN. We organize your sales and allowable business expenses and guide your filing smoothly.',
    deadlineNote:
      'Monthly Turnover Tax (TOT) and VAT returns are due on or before the 20th of the following month. Annual business income tax returns are due by 30th June.',
    commonIssues: [
      'Missed monthly Turnover Tax (TOT) or VAT nil/active filings',
      'Organizing business revenue and allowable expenses for annual IT1 submission',
      'Aligning business KRA returns with eTIMS invoices and bank/M-Pesa records',
      'Fixing compliance gaps required to win tenders or renew business permits',
    ],
    who: [
      'Sole traders and registered Business Name (BN) owners',
      'Retail shops, wholesalers, contractors, and service providers',
      'Self-employed professionals and SMEs filing Turnover Tax or annual accounts',
      'Business owners preparing compliance records for tenders or bank loans',
    ],
    requirements: [
      'Your National ID',
      'Your KRA PIN (if you do not have your PIN, check using your National ID in the Mwash KRA PIN Checker)',
      'Business income, sales, and expense totals where applicable',
      'Relevant tax period (monthly or annual year)',
    ],
    steps: [
      'Share your business name, KRA PIN, and period via our form or WhatsApp',
      'Confirm your active KRA tax obligations (IT1, TOT, or VAT)',
      'We prepare the return and generate any applicable e-slip or nil receipt',
      'Receive official KRA filing confirmation and compliance summary',
    ],
    faqs: [
      {
        q: 'How much does business KRA return filing cost?',
        a: 'Mwash Cyber charges KES 300 for business KRA return filing assistance. Any statutory tax payable to KRA is paid directly by the taxpayer via M-Pesa Paybill 222222 / bank e-slip.',
      },
      {
        q: 'Do sole proprietors use a separate company PIN?',
        a: 'No. In Kenya, a sole proprietorship uses the owner’s individual KRA PIN, whereas a Limited Company (Ltd) has its own separate Company KRA PIN.',
      },
      {
        q: 'When is Turnover Tax (TOT) due in Kenya?',
        a: 'Turnover Tax is filed and paid monthly on or before the 20th day of the following month.',
      },
    ],
  },
  {
    slug: 'company-annual-return',
    category: 'Business & Compliance',
    icon: 'building-2',
    name: 'Company Annual Tax Return',
    price: 500,
    turnaround: 'Under 10 mins',
    title: 'Company Annual Tax Return Kenya | Corporate KRA IT2C Filing | Mwash Cyber',
    meta: 'Need assistance with company annual KRA tax returns (IT2C) in Kenya? Mwash Cyber helps Limited Companies file nil or active corporate returns for KES 500.',
    keywords: [
      'company annual tax return Kenya',
      'KRA IT2C corporate tax return',
      'limited company KRA nil return',
      'company iTax filing Kenya',
    ],
    h1: 'Company Annual Tax Return Assistance',
    intro:
      'Mwash Cyber helps registered Limited Companies (Ltd), NGOs, and organizations in Kenya prepare and file their applicable KRA Company Income Tax (IT2C) annual returns.',
    description:
      'Every registered company with a KRA PIN—even a dormant or newly incorporated company that has not yet started trading—must file an annual Corporate Income Tax return (IT2C) on iTax. Missing a single year triggers a heavy KES 20,000 late-filing penalty and blocks your company Tax Compliance Certificate.',
    deadlineNote:
      'Company annual tax returns are due within 6 months after the company’s financial year-end (for example, 30th June for companies with a 31st December year-end). Late penalty is KES 20,000 per missed year.',
    commonIssues: [
      'Newly registered Limited Companies unaware they must file IT2C nil returns',
      'Dormant companies blocked from getting a TCC due to unfiled past returns',
      'Companies needing to check director or corporate PIN status first',
      'Navigating iTax IT2C balance sheet & profit/loss schedules cleanly',
    ],
    who: [
      'Private Limited Companies (Ltd) in Kenya (active or dormant)',
      'Company directors, secretaries, and administrators',
      'Startups and tender-ready companies maintaining KRA compliance',
      'Organizations seeking assistance with annual IT2C filings',
    ],
    requirements: [
      'Director National ID details',
      'Company KRA PIN (check director or taxpayer PIN using National ID in Mwash KRA PIN Checker if needed)',
      'Company financial statements or confirmation of dormant/nil status',
      'Relevant accounting / tax year period',
    ],
    steps: [
      'Submit company name, Company PIN, and tax year via our form or WhatsApp',
      'Confirm whether the company traded or requires a dormant/nil IT2C filing',
      'We prepare and upload the applicable Company Income Tax return on iTax',
      'Receive your official KRA IT2C filing acknowledgement receipt',
    ],
    faqs: [
      {
        q: 'How much is company annual tax return assistance?',
        a: 'Mwash Cyber charges KES 500 for company annual tax return assistance.',
      },
      {
        q: 'Does a dormant or newly registered company have to file KRA returns?',
        a: 'Yes. Once a company receives a KRA PIN, it must file an annual IT2C return (nil if it had zero transactions) every year to avoid the KES 20,000 penalty.',
      },
      {
        q: 'What is the penalty for late company KRA returns in Kenya?',
        a: 'Late filing of a company income tax return attracts a KES 20,000 statutory penalty or 5% of the tax due, whichever is higher.',
      },
    ],
  },
  {
    slug: 'kra-tcc-application',
    category: 'KRA Compliance',
    icon: 'award',
    name: 'KRA Tax Compliance Certificate',
    price: 100,
    turnaround: 'Under 10 mins',
    title: 'KRA TCC Application Kenya | Apply & Download Tax Compliance Certificate | Mwash Cyber',
    meta: 'Need a KRA Tax Compliance Certificate (TCC) for a job, tender, or bank? Mwash Cyber helps check compliance gaps and apply for your KRA TCC for KES 100.',
    keywords: [
      'KRA TCC application Kenya',
      'how to get Tax Compliance Certificate KRA',
      'apply KRA TCC online',
      'download KRA TCC certificate',
      'KRA TCC checker',
    ],
    h1: 'KRA Tax Compliance Certificate (TCC) Application',
    intro:
      'Need a KRA Tax Compliance Certificate (TCC) urgently for employment, government tenders, PSV licensing, or bank financing? Mwash Cyber checks your compliance status and processes your TCC application.',
    description:
      'A KRA Tax Compliance Certificate confirms that a taxpayer has filed all required tax returns and cleared any outstanding tax obligations up to date. Before submitting a TCC request, our team checks for hidden pending returns or ledger balances that often cause instant rejections on iTax.',
    deadlineNote:
      'A KRA TCC is typically valid for 12 months from the date of issue. Ensure all annual and monthly returns are up to date before applying so your TCC is not rejected.',
    commonIssues: [
      'TCC application rejected due to an unfiled previous-year nil or P9 return',
      'Unpaid penalties or small ledger balances blocking automatic TCC approval',
      'Needing a TCC urgently for a job interview, TSC/government hiring, or tender',
      'Downloading and printing an already-approved TCC PDF from iTax',
    ],
    who: [
      'Job applicants and public-sector candidates requiring a valid TCC',
      'Contractors and suppliers bidding for government or corporate tenders',
      'Business owners, PSV operators, and real-estate professionals',
      'Taxpayers renewing an expired Tax Compliance Certificate',
    ],
    requirements: [
      'Your National ID',
      'Your KRA PIN (if you do not have your PIN, check using your National ID in the Mwash KRA PIN Checker)',
      'Up-to-date tax filing history (all prior returns filed)',
      'Purpose of application (employment, tender, or general compliance)',
    ],
    steps: [
      'Submit your National ID, KRA PIN, and TCC purpose via our form or WhatsApp',
      'We inspect your iTax compliance ledger for any pending returns or blocks',
      'We submit the TCC application on iTax and track its status',
      'Receive your downloadable KRA Tax Compliance Certificate PDF once approved',
    ],
    faqs: [
      {
        q: 'How much does KRA TCC application assistance cost?',
        a: 'Mwash Cyber charges KES 100 for KRA TCC application assistance.',
      },
      {
        q: 'How long does it take to get a KRA Tax Compliance Certificate?',
        a: 'If all returns are filed and your ledger has zero arrears, individual TCC approvals are often generated automatically within minutes; some applications undergo KRA officer review.',
      },
      {
        q: 'Why was my KRA TCC application rejected?',
        a: 'The most common reasons are unfiled past returns (including nil returns), unpaid tax/penalty balances, or non-compliant linked obligations. We help identify and clear these blocks.',
      },
      {
        q: 'Is TCC approval guaranteed?',
        a: 'No. KRA issues a TCC only when all statutory filing and payment conditions are met. We assist with the check and submission process.',
      },
    ],
  },
  {
    slug: 'kra-waiver-application',
    category: 'KRA Compliance',
    icon: 'scale',
    name: 'KRA Waiver Application',
    price: 200,
    turnaround: 'Under 10 mins',
    title: 'KRA Waiver Application Kenya | Tax Penalty & Interest Waiver Help | Mwash Cyber',
    meta: 'Facing KRA late filing penalties or interest? Mwash Cyber assists Kenyan taxpayers with formal KRA penalty waiver applications on iTax. Fee KES 200.',
    keywords: [
      'KRA waiver application Kenya',
      'how to apply for KRA penalty waiver',
      'remove KRA 2000 penalty',
      'KRA interest and penalty waiver iTax',
    ],
    h1: 'KRA Waiver Application Assistance',
    intro:
      'Accumulated KES 2,000 or KES 20,000 KRA late-filing penalties or interest on your iTax ledger? Mwash Cyber helps you prepare and submit a formal KRA penalty and interest waiver application.',
    description:
      'KRA penalties can build up quickly if you missed filing nil returns or annual returns while out of work, studying, or unaware of an obligation. Under Kenyan tax procedures, taxpayers who have brought their returns up to date and cleared any principal tax can apply on iTax for a waiver/remission of penalties and interest.',
    deadlineNote:
      'Before KRA can consider any penalty waiver request, all pending tax returns for every missed period must first be filed on iTax and any principal tax paid.',
    commonIssues: [
      'Students or job seekers surprised by KES 2,000+ penalties on missed nil returns',
      'Penalties blocking approval of a Tax Compliance Certificate (TCC)',
      'Writing a clear, compliant waiver justification statement on iTax',
      'Checking ledger status after filing overdue returns',
    ],
    who: [
      'Individuals with KES 2,000+ late-filing penalties on missed nil/annual returns',
      'Companies facing KES 20,000 corporate late-filing penalties',
      'Taxpayers clearing legacy iTax arrears to unlock a TCC',
      'Business owners needing structured assistance with iTax waiver submissions',
    ],
    requirements: [
      'Your National ID',
      'Your KRA PIN (if you do not have your PIN, check using your National ID in the Mwash KRA PIN Checker)',
      'Details of the affected tax obligation (Individual, Company, VAT, PAYE, TOT)',
      'Confirmation that all pending returns have been filed (we can help file them first)',
    ],
    steps: [
      'Share your KRA PIN and affected obligation via our form or WhatsApp',
      'We inspect your iTax ledger to confirm all pending returns are filed',
      'We prepare and submit your KRA penalty/interest waiver application on iTax',
      'Receive your waiver application acknowledgement receipt and tracking guidance',
    ],
    faqs: [
      {
        q: 'How do I remove a KES 2,000 KRA penalty in Kenya?',
        a: 'First file all pending overdue returns on iTax, then submit a formal penalty waiver application explaining your circumstances (such as unemployment, student status, or system issues).',
      },
      {
        q: 'How much does KRA waiver application assistance cost?',
        a: 'Mwash Cyber charges KES 200 for preparing and submitting the waiver application.',
      },
      {
        q: 'Is a KRA penalty waiver guaranteed?',
        a: 'No. Waiver approval is strictly at the discretion of KRA and subject to current tax laws and amnesty/remission guidelines. We ensure your application is properly filed and documented.',
      },
    ],
  },
  {
    slug: 'etims-onboarding',
    category: 'Business & Compliance',
    icon: 'receipt',
    name: 'eTIMS Onboarding',
    price: 200,
    turnaround: 'Under 10 mins',
    title: 'KRA eTIMS Onboarding Kenya | Register & Set Up eTIMS Business | Mwash Cyber',
    meta: 'Need KRA eTIMS onboarding in Kenya? Mwash Cyber helps small businesses, freelancers, and companies register and set up eTIMS Lite/Online for KES 200.',
    keywords: [
      'eTIMS onboarding Kenya',
      'KRA eTIMS registration',
      'eTIMS Lite for small business Kenya',
      'how to register for eTIMS on eCitizen',
      'Mwash Cyber eTIMS setup',
    ],
    h1: 'eTIMS Onboarding & Registration Assistance',
    intro:
      'Need to issue eTIMS-compliant tax invoices for corporate clients, tenders, or business expenses? Mwash Cyber helps small businesses, sole traders, freelancers, and companies complete KRA eTIMS onboarding.',
    description:
      'KRA’s Electronic Tax Invoice Management System (eTIMS) applies to both VAT-registered and non-VAT-registered businesses in Kenya—including small traders, service providers, and consultants whose corporate clients require eTIMS invoices to claim deductible expenses. We help you select the right eTIMS channel (eTIMS Lite via *222#, eCitizen portal, or Online Portal) and complete onboarding smoothly.',
    deadlineNote:
      'Corporate clients and government agencies increasingly require eTIMS-generated invoices before processing supplier payments.',
    commonIssues: [
      'Choosing between eTIMS Lite (USSD/Web), Online Portal, and Client software',
      'Non-VAT small businesses needing eTIMS invoices for corporate clients',
      'Linking your eCitizen / iTax profile properly during eTIMS sign-up',
      'Generating your first eTIMS invoice and configuring business details',
    ],
    who: [
      'Small businesses, shops, and service providers (VAT and non-VAT)',
      'Freelancers, consultants, and contractors invoicing companies',
      'Limited Companies (Ltd) and Partnerships setting up eTIMS',
      'Suppliers onboarding onto eTIMS for tender compliance',
    ],
    requirements: [
      'Your National ID',
      'Your KRA PIN (if you do not have your PIN, check using your National ID in the Mwash KRA PIN Checker)',
      'Business name, location, and active email / mobile number',
      'Access to your iTax / eCitizen credentials for verification',
    ],
    steps: [
      'Submit your business name, National ID, and KRA PIN in our form or WhatsApp',
      'We help select the right eTIMS solution for your business size',
      'We guide and complete the KRA eTIMS registration and onboarding process',
      'Confirm your eTIMS portal is active so you can start issuing compliant invoices',
    ],
    faqs: [
      {
        q: 'Do non-VAT small businesses need eTIMS in Kenya?',
        a: 'Yes. Businesses without VAT obligations still use eTIMS (such as eTIMS Lite or Online Portal) when invoicing corporate clients or keeping compliant business expense records.',
      },
      {
        q: 'How much does eTIMS onboarding assistance cost?',
        a: 'Mwash Cyber charges KES 200 for eTIMS onboarding and setup assistance.',
      },
      {
        q: 'Can I use eTIMS on my smartphone without buying a POS machine?',
        a: 'Yes. Non-VAT and small businesses can use eTIMS Lite via web/eCitizen or USSD (*222#) without purchasing dedicated hardware.',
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

export function normalizeService(raw: Partial<KraService>): KraService {
  const fallback = raw.slug ? getServiceBySlug(raw.slug) : undefined;
  return {
    slug: String(raw.slug ?? fallback?.slug ?? ''),
    category: (raw.category ?? fallback?.category ?? 'KRA Compliance') as KraService['category'],
    icon: String(raw.icon ?? fallback?.icon ?? 'file-text'),
    name: String(raw.name ?? fallback?.name ?? ''),
    price: Number(raw.price ?? fallback?.price ?? 100),
    turnaround: String(raw.turnaround || fallback?.turnaround || 'Under 10 mins'),
    title: String(raw.title ?? fallback?.title ?? ''),
    meta: String(raw.meta ?? fallback?.meta ?? ''),
    keywords:
      Array.isArray(raw.keywords) && raw.keywords.length > 0
        ? raw.keywords
        : (fallback?.keywords ?? []),
    h1: String(raw.h1 ?? fallback?.h1 ?? ''),
    intro: String(raw.intro ?? fallback?.intro ?? ''),
    description: String(raw.description ?? fallback?.description ?? ''),
    deadlineNote: String(raw.deadlineNote ?? fallback?.deadlineNote ?? ''),
    commonIssues:
      Array.isArray(raw.commonIssues) && raw.commonIssues.length > 0
        ? raw.commonIssues
        : (fallback?.commonIssues ?? []),
    who: Array.isArray(raw.who) && raw.who.length > 0 ? raw.who : (fallback?.who ?? []),
    requirements:
      Array.isArray(raw.requirements) && raw.requirements.length > 0
        ? raw.requirements
        : (fallback?.requirements ?? []),
    steps: Array.isArray(raw.steps) && raw.steps.length > 0 ? raw.steps : (fallback?.steps ?? []),
    faqs: Array.isArray(raw.faqs) && raw.faqs.length > 0 ? raw.faqs : (fallback?.faqs ?? []),
  };
}

export function resolveLegacySlugRedirect(slugInput: string): string | null {
  const cleaned = slugInput
    .replace(/^\/+|\/+$/g, '')
    .replace(/\.php$/i, '')
    .toLowerCase();

  if (cleaned.startsWith('services/') || cleaned.startsWith('service/')) {
    const inner = cleaned.replace(/^services?\//, '');
    if (getServiceBySlug(inner)) return inner;
    if (LEGACY_SLUG_ALIASES[inner]) return LEGACY_SLUG_ALIASES[inner];
  }

  if (LEGACY_SLUG_ALIASES[cleaned]) {
    return LEGACY_SLUG_ALIASES[cleaned];
  }

  // If original input ended with .php and stripped slug is a real service, redirect to clean slug
  if (slugInput.toLowerCase().endsWith('.php') && getServiceBySlug(cleaned)) {
    return cleaned;
  }

  return null;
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
  const ogImageUrl = getSiteUrl('api/og', baseUrl);

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebSite',
      '@id': `${rootUrl}#website`,
      name: SITE_CONFIG.SITE_NAME,
      alternateName: 'Mwash Cyber KRA Services Kenya',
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
      alternateName: [SITE_CONFIG.SITE_NAME, 'Mwash Cyber KRA Ushuru Mashinani Service Partner'],
      url: rootUrl,
      image: ogImageUrl,
      sameAs: [checkerUrl],
      telephone: `+${SITE_CONFIG.WHATSAPP_NUMBER}`,
      priceRange: 'KES 100 - KES 500',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Nairobi',
        addressRegion: 'Nairobi County',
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
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: `+${SITE_CONFIG.WHATSAPP_NUMBER}`,
        contactType: 'customer service',
        areaServed: 'KE',
        availableLanguage: ['English', 'Swahili'],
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
    graph.push(
      {
        '@type': 'WebPage',
        '@id': `${rootUrl}#webpage`,
        url: rootUrl,
        name: 'KRA Services Kenya | KRA PIN, Returns, TCC, eTIMS | Mwash Cyber',
        isPartOf: { '@id': `${rootUrl}#website` },
        about: { '@id': `${rootUrl}#business` },
        primaryImageOfPage: { '@type': 'ImageObject', url: ogImageUrl },
        inLanguage: 'en-KE',
      },
      {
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
      }
    );
  } else {
    const canonical = getSiteUrl(service.slug, baseUrl);
    graph.push(
      {
        '@type': 'WebPage',
        '@id': `${canonical}#webpage`,
        url: canonical,
        name: service.title,
        description: service.meta,
        keywords: (service.keywords ?? []).join(', '),
        isPartOf: { '@id': `${rootUrl}#website` },
        about: { '@id': `${canonical}#service` },
        primaryImageOfPage: { '@type': 'ImageObject', url: ogImageUrl },
        inLanguage: 'en-KE',
      },
      {
        '@type': 'Service',
        '@id': `${canonical}#service`,
        name: service.name,
        serviceType: service.name,
        category: service.category,
        description: `${service.intro} ${service.description}`,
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
          availability: 'https://schema.org/InStock',
          url: canonical,
        },
      },
      {
        '@type': 'HowTo',
        '@id': `${canonical}#howto`,
        name: `How ${service.name} Works`,
        description: service.intro,
        supply: (service.requirements ?? []).map((req) => ({
          '@type': 'HowToSupply',
          name: req,
        })),
        step: (service.steps ?? []).map((stepText, idx) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          name: stepText,
          text: stepText,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonical}#faq`,
        mainEntity: (service.faqs ?? []).map((faq) => ({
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
    'Disallow: /api/status',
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
