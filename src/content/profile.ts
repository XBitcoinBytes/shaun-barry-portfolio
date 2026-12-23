/**
 * Single source of truth for the site's content.
 * Anything set to `null` renders as a clearly-labeled "To confirm" placeholder.
 * Fill these in with Shaun and redeploy.
 */

export const profile = {
  name: "Shaun Barry",
  location: "Clarkston, Michigan",
  headline: "Mortgage loan originator with 25+ years in home lending, now building borrower-first AI for mortgage.",
  nmlsId: "30170",
  openTo: "Open to full-time roles",

  // ---- Needs Shaun's input ----
  email: "keeptheclient@yahoo.com" as string | null,
  phone: "248 842 7104" as string | null,
  linkedin: "https://www.linkedin.com/in/barryshaun/" as string | null,
  github: "https://github.com/XBitcoinBytes" as string | null,
  photo: null as string | null, // e.g. "/shaun.jpg" placed in /public
  resumePdf: "/Shaun-Barry-Resume.pdf" as string | null,
  // Top-of-page résumé link (hero + nav). Keep false until the corrected
  // primary résumé has no FLAG / PLACEHOLDER / [CONFIRM] tags or a
  // "do not submit" banner. The contact-section download stays as-is.
  publishResumeLink: true,
};

export type Role = {
  org: string;
  title: string | null; // null => "Title to confirm"
  dates: string | null; // null => "Dates to confirm"
  summary: string;
  highlights: (string | null)[]; // null entries render as placeholders
  current?: boolean;
};

export const experience: Role[] = [
  {
    org: "Independent — AI and Mortgage Technology",
    title: "Builder & researcher",
    dates: "Now",
    current: true,
    summary:
      "Building MortgageEval (https://mortgageeval.com) to test how accurately and compliantly AI models and mortgage chatbots answer mortgage questions; Loan Estimate Check (https://loanestimatecheck.com), a borrower-first TRID tool for consumers; a loan-officer-reviewed borrower-advice eval; a Loan Estimate advisor for consumers; and an AI adoption roadmap for lenders. Publishing BitcoinBytes on the side.",
    highlights: [
      "Built MortgageEval.com (https://mortgageeval.com): a public site where anyone can test a mortgage AI against an open-source 78-question mortgage benchmark (November 2026), graded by Grok 4.7 as the primary grader and the ChatGPT model gpt-6.1-sol as the secondary grader, a live leaderboard of five ranked models on strict two-grader scoring (GPT-6.1 Sol 71.3%, Claude Opus 5.5 70.4%), with partial runs and earlier-method scores listed separately, a test-first homepage, a category weight toggle, and no-gate PDF results checked against a licensed loan officer's answer key",
      "Built Loan Estimate Check (https://loanestimatecheck.com), a borrower-first TRID compliance checker powered by the ClearEstimate engine: measured on 200 synthetic Loan Estimate and Closing Disclosure documents with answer keys. A 10-step improvement loop applies a never-worse rule (every change must be a strict improvement) and a stop-at-perfection rule (the loop stops at or near 100% on all metrics). On the latest synthetic-200 scorecard it caught 59 of 59 planted TRID problems, with signature checks 8/8, fees and key fields 100%, and 0 false findings on 160 valid documents. Scanned or photographed documents may need manual review.",
      "Designed and published the Mortgage Borrower Advice Eval (v1.1): 78 loan-officer-reviewed items testing whether AI assistants give borrowers safe, useful advice",
      "Alongside the open-source 78-question mortgage benchmark, a larger private question bank (922 questions) is used for vendor testing. The private bank stays unpublished",
      "Built a 393-term, bilingual (English and Spanish) Mortgage Compliance Glossary with Loan Estimate and Closing Disclosure examples and regulation citations (live at https://mortgagecomplianceglossary.com)",
      "Built a clickable Loan Estimate Advisor demo: plain-English explanations, lender questions, and offer comparison",
      "Drafting a phased, compliance-aware AI roadmap for mortgage lenders",
      "Created 25+ financial education podcast episodes on YouTube (@MyBitcoinBytes), using AI to simplify complex finance topics",
    ],
  },
  {
    org: "Refi.com / Veterans United",
    title: "Mortgage Loan Originator",
    dates: "Nov 2025 – Nov 2026; role ended Nov 2026",
    summary:
      "Originated refinance and purchase loans, working directly in the process that takes a borrower from application to closing.",
    highlights: [
      "Cultivated client relationships by collecting financial information and running credit to determine loan eligibility",
      "Advised borrowers on suitable loan options, clearly explaining terms, rates, and the entire loan process",
      "Managed client paperwork and loan files from initial application to final closing",
    ],
  },
  {
    org: "Perry Johnson Mortgage",
    title: "Executive Mortgage Loan Originator · Remote",
    dates: "Mar 2024 – Mar 2025",
    summary: "FHA, VA, Conventional, and Jumbo origination with AI-assisted workflows.",
    highlights: [
      "Streamlined origination and underwriting with AI tools for FHA, VA, Conventional, and Jumbo loans",
      "Ran data-driven risk assessments while achieving a 95% client satisfaction rate",
    ],
  },
  {
    org: "AmeriSave Mortgage Corp",
    title: "Senior Mortgage Loan Originator – Chat Team · Remote",
    dates: "May 2014 – Mar 2024",
    summary:
      "High-volume digital originator — most production came through online and chat channels.",
    highlights: [
      "Originated and closed 1,400+ residential mortgage loans totaling $400M+, managing a 70+ client pipeline in Salesforce, Botsplash, and LendingTree",
      "Funded $80M+ in 2020, ranking in the top 5% of U.S. mortgage originators",
      "Maintained a 95%+ client satisfaction rating with repeat and referral business",
    ],
  },
  {
    org: "Guaranteed Rate",
    title: "Senior Mortgage Originator",
    dates: "Mar 2014 – May 2014",
    summary: "Brief origination role between AmeriSave stints.",
    highlights: [],
  },
  {
    org: "AmeriSave Mortgage Corp",
    title: "Senior Mortgage Loan Originator – Chat Team · Remote",
    dates: "Apr 2010 – Dec 2013",
    summary:
      "High-volume digital originator — most production came through online and chat channels.",
    highlights: [],
  },
  {
    org: "Quicken Loans",
    title: "Executive Mortgage Banker – Chat Team · Troy, MI",
    dates: "Mar 2005 – Feb 2010",
    summary: "Personalized mortgage solutions with long-term client relationships and repeat business.",
    highlights: [
      "Originated $36M+ in annual loan funding, consistently exceeding sales and performance targets",
      "Pioneered adoption of chat to improve client communication and streamline loan processing",
    ],
  },
  {
    org: "Earlier career",
    title: "Wells Fargo · Home Quarters · Citizens Mortgage",
    dates: "Before 2005",
    summary:
      "Sr. Home Mortgage Consultant at Wells Fargo, Director of Mortgage Banking at Home Quarters, and Presidents Club Loan Officer at Citizens Mortgage Inc.",
    highlights: [],
  },
];

export type Certification = { name: string; issuer: string; date: string; href?: string };
export type CertificationGroup = { title: string; items: Certification[] };

export const certificationsLinkedIn = "https://www.linkedin.com/in/barryshaun/details/certifications/";

/**
 * Add a new certification as ONE line at the top of the right group (newest first).
 * date format: "Mon YYYY". Credential IDs are intentionally not shown on the site.
 */
export const certificationGroups: CertificationGroup[] = [
  {
    title: "AI certifications",
    items: [
      { name: "Generative AI Leader Professional Certificate (Google Cloud via Verizon AI Skills for America / Coursera)", issuer: "Google Cloud", date: "Dec 2026", href: "https://www.coursera.org/account/accomplishments/specialization/HAVIPKMXC75P" },
      { name: "Google AI Professional Certificate", issuer: "Google", date: "Dec 2026", href: "https://www.coursera.org/account/accomplishments/specialization/BF4Y0XS4J2T4" },
      { name: "AI for App Deployment (Course 8 of the Google AI Professional Certificate)", issuer: "Google", date: "Dec 2026", href: "https://www.coursera.org/account/accomplishments/verify/EYQFIEVJFM5W" },
      { name: "AI for App Building (Course 7 of the Google AI Professional Certificate)", issuer: "Google", date: "Dec 2026", href: "https://www.coursera.org/account/accomplishments/verify/USY135HCF6LJ" },
      { name: "AI for Data Analysis (Course 6 of the Google AI Professional Certificate)", issuer: "Google", date: "Dec 2026", href: "https://www.coursera.org/account/accomplishments/verify/5LS7OW9WQJEM" },
      { name: "AI for Content Creation (Course 5 of the Google AI Professional Certificate)", issuer: "Google", date: "Dec 2026", href: "https://www.coursera.org/account/accomplishments/verify/4225XPEFQBY4" },
      { name: "AI for Writing and Communicating (Course 4 of the Google AI Professional Certificate)", issuer: "Google", date: "Dec 2026", href: "https://www.coursera.org/account/accomplishments/verify/GR8Q58ILZX7Y" },
      { name: "AI for Research and Insights (Course 3 of the Google AI Professional Certificate)", issuer: "Google", date: "Dec 2026", href: "https://www.coursera.org/account/accomplishments/verify/4M9ZAQNWEDQ3" },
      { name: "AI for Brainstorming and Planning (Course 2 of the Google AI Professional Certificate)", issuer: "Google", date: "Dec 2026", href: "https://www.coursera.org/account/accomplishments/verify/PD14YTDQT5F6" },
      { name: "AI Fundamentals (Course 1 of the Google AI Professional Certificate)", issuer: "Google", date: "Dec 2026", href: "https://www.coursera.org/account/accomplishments/verify/K1WGY20V26ZN" },
      { name: "Getting Started with Generative AI", issuer: "IBM SkillsBuild", date: "Nov 2026", href: "https://www.credly.com/badges/f9586185-dc8d-4acc-aa42-94c7b95d8115" },
      { name: "Scope AI Solutions", issuer: "OpenAI Academy", date: "Nov 2026", href: "https://oaiacademy.credential.net/af011026-7214-4ec9-85da-780b6fa1ae7b" },
      { name: "Foundations in Generative AI", issuer: "IBM SkillsBuild", date: "Nov 2026" },
      { name: "Building effective human-agent teams (beta)", issuer: "Claude Academy (Anthropic)", date: "Nov 2026", href: "https://academy.claude.com/verify/c0b18a120591ca2f9293ab033b9e3bb0" },
      { name: "Generative AI Fundamentals", issuer: "Pragmatic AI Labs", date: "Aug 2025" },
      { name: "End to End LLM with Azure", issuer: "Pragmatic AI Labs · edX", date: "Aug 2025" },
      { name: "Small Language Models", issuer: "Pragmatic AI Labs · edX", date: "Aug 2025" },
      { name: "Using GenAI to Automate Software Development Tasks", issuer: "Pragmatic AI Labs · edX", date: "Jul 2025" },
      { name: "Introduction to Generative AI", issuer: "Pragmatic AI Labs · edX", date: "Jul 2025" },
      { name: "Generative AI and LLMs on AWS", issuer: "Pragmatic AI Labs · edX", date: "Jul 2025" },
      { name: "Beginning Llamafile", issuer: "Pragmatic AI Labs · edX", date: "Jun 2025" },
      { name: "Agile with AI", issuer: "Pragmatic AI Labs · edX", date: "Jun 2025" },
      { name: "Applied Local Large Language Models", issuer: "Pragmatic AI Labs · edX", date: "Jun 2025" },
      { name: "Introduction to LLM Vulnerabilities", issuer: "edX", date: "Jun 2025" },
      { name: "Introduction to Data Science", issuer: "IBM · edX", date: "Jun 2025" },
      { name: "Models and Platforms for Generative AI", issuer: "IBM · edX", date: "May 2025" },
      { name: "Impact, Ethics, and Issues with Generative AI", issuer: "IBM · edX", date: "May 2025" },
      { name: "Foundations of AI", issuer: "IBM", date: "May 2025" },
      { name: "Introduction to Generative AI", issuer: "IBM · edX", date: "May 2025" },
      { name: "Beginner: Introduction to Generative AI", issuer: "Google Skills", date: "Apr 2025" },
      { name: "Prompt Design in Vertex AI Skill Badge", issuer: "Google", date: "Apr 2025" },
      { name: "Introduction to Prompt Engineering", issuer: "IBM · edX", date: "Apr 2025" },
      { name: "AI for Everyone: Master the Basics", issuer: "IBM · edX", date: "Apr 2025" },
      { name: "Responsible AI: Applying AI Principles with Google Cloud", issuer: "Google Skills", date: "Oct 2024" },
      { name: "Introduction to Responsible AI", issuer: "Google Skills", date: "Sep 2024" },
      { name: "Introduction to Large Language Models", issuer: "Google Skills", date: "Sep 2024" },
      { name: "Introduction to Generative AI", issuer: "Google Skills", date: "Sep 2024" },
    ],
  },
  {
    title: "Bitcoin & economics",
    items: [
      { name: "ECON120 Monetary History", issuer: "Saylor University", date: "Apr 2025" },
      { name: "ECON104 Principles of Austrian Economics II", issuer: "Saylor University", date: "Apr 2025" },
      { name: "ECON105 Hard Questions on Hard Money", issuer: "Saylor University", date: "Mar 2025" },
      { name: "ECON103 Principles of Austrian Economics I", issuer: "Saylor University", date: "Mar 2025" },
      { name: "PRDV151 Bitcoin for Everybody", issuer: "Saylor University", date: "Feb 2025 · also Dec 2022" },
      { name: "ECON135 What is Money?", issuer: "Saylor University", date: "Feb 2025" },
      { name: "CS198.1x Bitcoin and Cryptocurrencies", issuer: "UC Berkeley · edX", date: "Jan 2023" },
      { name: "Certified Bitcoin Professional (CBP)", issuer: "CryptoCurrency Certification Consortium (C4)", date: "Dec 2022" },
    ],
  },
];

export const certificationCount = certificationGroups.reduce((n, g) => n + g.items.length, 0);

export type Credential = { label: string; value: string | null; href?: string };

export const credentials: Credential[] = [
  { label: "NMLS ID", value: profile.nmlsId },
  {
    label: "Licenses",
    value: "Currently licensed in 36 states plus DC (NMLS #30170): AK, AZ, AR, CA, CO, CT, DC, FL, GA, ID, IL, IN, IA, KS, KY, MD, MA, MI, MN, MS, MO, MT, NM, NC, ND, OH, OK, OR, PA, RI, SD, TN, TX, VT, VA, WA, WV",
  },
  { label: "Certifications", value: `${certificationCount} certifications — full list below` },
  { label: "Education", value: "Cincinnati State — coursework in Marketing" },
];

export const skills = {
  mortgage: [
    "Home lending & refinance process",
    "Loan Estimate & Closing Disclosure literacy",
    "Borrower communication & education",
    "Pipeline from application to closing",
    "Regulated, compliance-first environments",
  ],
  ai: [
    "LLM-powered document understanding",
    "Prompt & workflow design",
    "AI product discovery for regulated industries",
    "Human-in-the-loop process design",
    "Responsible AI & fair-lending awareness",
  ],
  tools: [
    "Encompass",
    "Salesforce",
    "Botsplash",
    "Loan-Sifter",
    "DocuSign",
    "HubSpot",
    "Microsoft Office",
    "CRM & digital lending platforms",
    "Fintech & AI-driven tools",
  ] as string[] | null,
};

export const links = {
  bitcoinBytesSite: "https://bitcoinbytes.org",
  bitcoinBytesX: "https://x.com/xbitcoinbytes",
  youtube: "https://www.youtube.com/@MyBitcoinBytes",
};
