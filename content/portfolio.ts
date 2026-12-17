export interface CumulativeMetric {
  id: string;
  figure: string;
  verb: string;
  label: string;
  context: string;
  featured?: boolean;
}

export interface Fy2627Metric {
  id: string;
  figure: string;
  category: string;
  title: string;
  detail: string;
  featured?: boolean;
}

export interface CareerMove {
  id: string;
  phase: "Opening" | "Development" | "Middlegame";
  notation: string;
  square: string;
  period: string;
  role: string;
  organization: string;
  employmentType: string;
  location: string;
  summary: string;
  actions: string[];
  resultHeadline: string;
  resultDetail: string;
}

export interface SkillGroup {
  id: string;
  name: string;
  shortLabel: string;
  skills: string[];
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  href: string;
}

export const portfolio = {
  person: {
    name: "Shubham Sharma",
    initials: "SS",
    role: "Senior Business Coordinator, Defence Business Unit",
    organization: "Mantra Softech Private Limited",
    location: "Ahmedabad, Gujarat, India",
    experience: "5+ years",
    oneLineValue:
      "I coordinate defence-sector bids, B2B sales pipelines, and cross-functional project execution so complex deals move from enquiry to closure without losing momentum.",
    primaryPhoto: "/images/profile.webp",
    fallbackPhoto:
      "https://raw.githubusercontent.com/Shubhamsharma10x563/shubhamsharma-portfolio/main/public/images/profile.webp",
    resumePath: "/assets/Shubham_Sharma_Resume.pdf",
    resumeFilename: "Shubham_Sharma_Resume.pdf",
    // Base64-encoded so raw address/phone never appear in static HTML or JS bundles
    emailEncoded: "c2hhcm1hc2h1YmhhbTAzNzFAZ21haWwuY29t",
    phoneDisplayEncoded: "KzkxIDgzMjA4IDE0NDQ5",
    phoneHrefEncoded: "KzkxODMyMDgxNDQ0OQ==",
  },

  seo: {
    title: "Shubham Sharma — Business Development & Defence Business Coordination",
    description:
      "Work-first portfolio of Shubham Sharma, Senior Business Coordinator (Defence Business Unit) at Mantra Softech in Ahmedabad. 5+ years across B2B sales, defence bid coordination, and cross-functional execution.",
    ogImage: "/images/og-image.png",
  },

  nav: [
    { label: "Results", href: "#results" },
    { label: "Career", href: "#career" },
    { label: "Skills", href: "#skills" },
    { label: "Speaking", href: "#speaking" },
    { label: "Beyond Work", href: "#beyond" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ],

  results: {
    heading: "Verified Results",
    subheading:
      "Every figure below carries its exact scope — whether directly driven, influenced, generated, contributed to, or coordinated during FY 2026–27.",
    fy2627Period: "FY 2026–27 Work Report (Apr–Dec 2026)",
    fy2627Note:
      "Public-safe operational summary from the Defence Business Unit. Defence customers, installations, and internal order references are kept strictly confidential.",
    fy2627Metrics: [
      {
        id: "erp-sales-orders",
        figure: "INR 51.25 lakh",
        category: "ERP Order Execution",
        title: "51 ERP sales orders coordinated",
        detail:
          "Deduplicated net commercial value (incl. 18% GST) across 8 billable orders and 43 FOC, project, and sample deployments for defence-sector and B2G institutional accounts (Apr–Dec 2026).",
        featured: true,
      },
      {
        id: "payment-reconciliation",
        figure: "INR 22.73 lakh",
        category: "Receivables & Ledger",
        title: "72 ledger entries reconciled",
        detail:
          "Client payment adjustments verified across 65 debit and 7 credit entries, alongside INR 5.13 lakh in institutional AMC receivables recovery (Jul 2026) and an earlier INR 14 lakh recovery drive (70–80% collection rate).",
        featured: true,
      },
      {
        id: "tender-intelligence",
        figure: "253 matches",
        category: "Bid Intelligence",
        title: "Filtered from 19,158 MoD & MHA tenders",
        detail:
          "Built a private, on-premises daily bid-screening workflow across 4 central government procurement portals, tracking INR 1.09 crore+ in participatable defence opportunities.",
      },
      {
        id: "inter-bu-billing",
        figure: "INR 15.80 lakh",
        category: "Inter-BU Billing",
        title: "31 vouchers across 6 partner units",
        detail:
          "28 journal entries posted (90.3% completion) with a 1.4-day average turnaround across internal business units.",
      },
      {
        id: "execution-turnaround",
        figure: "90.3%",
        category: "Execution Discipline",
        title: "28 of 31 inter-BU vouchers posted (1.4-day avg)",
        detail:
          "Maintained a 90.3% journal posting rate across 6 partner business units alongside tracking 118 weekly management review deliverables (Oct–Dec 2026).",
      },
      {
        id: "defence-solutions",
        figure: "5 architectures",
        category: "Solutions & B2B Marketing",
        title: "Defence security workflows & 2 LinkedIn videos",
        detail:
          "Contributed to Visitor, Vehicle, Dual Visitor + Vehicle Permit, Perimeter Guard Post, and KOTE Weapon Issuance & Return workflows, plus 2 product solution videos for LinkedIn.",
      },
    ] as Fy2627Metric[],

    cumulativeNote:
      "Cumulative career benchmarks verified against prior performance summaries. Each figure preserves its exact attribution.",
    cumulativeMetrics: [
      {
        id: "influenced-turnover",
        figure: "INR 1.25 crore+",
        verb: "Influenced",
        label: "Turnover influenced across NMC, NCISM & PCI opportunities",
        context:
          "Business turnover influenced through coordination, follow-through, and stakeholder support — not solely individual ownership.",
        featured: true,
      },
      {
        id: "directly-driven",
        figure: "INR 60 lakh+",
        verb: "Directly driven",
        label: "Business directly driven",
        context: "Recorded in the April 2025 performance summary.",
        featured: true,
      },
      {
        id: "pci-contributed",
        figure: "INR 80 lakh+",
        verb: "Contributed to",
        label: "PCI project value contributed to",
        context:
          "Supported bid coordination, stakeholder alignment, and execution milestones on a high-value PCI project.",
      },
      {
        id: "nmc-ncism-generated",
        figure: "INR 46.48 lakh",
        verb: "Generated",
        label: "Generated across NMC and NCISM projects",
        context:
          "Commercial value generated through structured B2B follow-up, demonstrations, and closure coordination.",
      },
      {
        id: "client-connections",
        figure: "570+",
        verb: "Built",
        label: "Client connections",
        context:
          "Active B2B, institutional, and channel relationships built across 5+ years in sales and business coordination.",
      },
    ] as CumulativeMetric[],
  },

  career: {
    heading: "Every Move Counts",
    subheading:
      "Like a classical chess game, my career has moved from building a wide base in the Opening, to structuring commercial execution in Development, to coordinating high-stakes defence workflows in the Middlegame.",
    moves: [
      {
        id: "opening",
        phase: "Opening",
        notation: "1. e4",
        square: "e4",
        period: "April 2021 – April 2024",
        role: "Affiliate Marketing Strategist & Business Development Leader",
        organization: "LeadsGuru",
        employmentType: "Freelance",
        location: "Ahmedabad, Gujarat",
        summary:
          "Built commercial instincts from scratch — generating inbound and outbound demand, handling live objections, and coaching teams to close consistently.",
        actions: [
          "Led lead generation, nurturing, and conversion workflows across digital and affiliate channels.",
          "Handled high-volume sales conversations, objection handling, and deal closing.",
          "Trained and mentored peers through structured webinars and live training sessions.",
        ],
        resultHeadline: "Foundation in conversion & public speaking",
        resultDetail:
          "Addressed audiences of up to 1,000+ people and established repeatable sales conversion playbooks.",
      },
      {
        id: "development",
        phase: "Development",
        notation: "2. Nf3",
        square: "f3",
        period: "April 2024 – March 2026",
        role: "Business Coordinator",
        organization: "Mantra Softech Private Limited",
        employmentType: "Full-time · On-site",
        location: "Ahmedabad, Gujarat",
        summary:
          "Transitioned into enterprise B2B and institutional sales support — connecting sales teams, ERP operations, technical POCs, and billing across regulated sectors.",
        actions: [
          "Coordinated quotations, sales orders, BOQs, dispatches, installations, and payment follow-ups.",
          "Supported NMC, NCISM, and PCI institutional opportunities from demonstration through delivery.",
          "Managed senior management reporting and cross-functional follow-through across teams.",
        ],
        resultHeadline: "INR 60 lakh+ directly driven · INR 1.25 crore+ influenced",
        resultDetail:
          "Generated INR 46.48 lakh across NMC & NCISM projects, contributed to an INR 80 lakh+ PCI project, and grew to 570+ client connections.",
      },
      {
        id: "middlegame",
        phase: "Middlegame",
        notation: "3. Bb5",
        square: "b5",
        period: "April 2026 – Present",
        role: "Senior Business Coordinator, Defence Business Unit",
        organization: "Mantra Softech Private Limited",
        employmentType: "Full-time · On-site",
        location: "Ahmedabad, Gujarat",
        summary:
          "Promoted to Senior Business Coordinator in the Defence Business Unit — owning end-to-end commercial coordination, tender intelligence, ledger reconciliation, and inter-BU billing.",
        actions: [
          "Coordinated 51 ERP sales orders (INR 51.25 lakh net unique value) across defence-sector and B2G accounts.",
          "Built an in-house daily bid-intelligence workflow screening 19,158 MoD & MHA tenders down to 253 qualified matches.",
          "Verified INR 22.73 lakh in payment adjustments across 72 ledger entries and processed 31 inter-BU billing vouchers (INR 15.80 lakh, 1.4-day turnaround).",
          "Contributed to 5 defence security solution workflows and produced 2 LinkedIn product solution videos.",
        ],
        resultHeadline: "90.3% inter-BU posting rate · 51 ERP sales orders coordinated",
        resultDetail:
          "Tracking INR 1.09 crore+ in participatable defence opportunities while keeping defence customer details strictly confidential.",
      },
    ] as CareerMove[],
  },

  skills: {
    heading: "Skills Architecture",
    subheading:
      "32 practical capabilities grouped across six working disciplines — from defence tender documentation and ERP execution to sales conversion and short-form content.",
    groups: [
      {
        id: "defence-ops",
        name: "Defence & Business Operations",
        shortLabel: "Operations",
        skills: [
          "Defence Business Coordination",
          "Project Coordination",
          "Time-Critical Follow-through",
          "Cross-functional Coordination",
          "Tender/Bid Documentation",
          "BOQ Coordination",
          "Billing and Dispatch Coordination",
          "Installation Coordination",
        ],
      },
      {
        id: "sales-bd",
        name: "Sales & Business Development",
        shortLabel: "Sales & BD",
        skills: [
          "Business Development",
          "B2B Sales Support",
          "Lead Generation and Nurturing",
          "Sales Conversion",
          "Objection Handling",
          "Sales Closing",
          "Affiliate Marketing",
          "Digital and Email Marketing",
        ],
      },
      {
        id: "client-stakeholder",
        name: "Client & Stakeholder",
        shortLabel: "Stakeholders",
        skills: [
          "Client Relationship Management",
          "Key Account Support",
          "Stakeholder Management",
          "Senior Management Coordination",
          "Customer Presentations",
          "POC and Product Demonstrations",
          "Payment Follow-up",
        ],
      },
      {
        id: "comm-leadership",
        name: "Communication & Leadership",
        shortLabel: "Leadership",
        skills: [
          "Public Speaking",
          "Webinars",
          "Team Training",
          "Team Management",
        ],
      },
      {
        id: "tools-systems",
        name: "Tools & Systems",
        shortLabel: "Systems",
        skills: [
          "ERP Coordination",
          "MS Excel Reporting",
          "Quotation and Sales Order Coordination",
        ],
      },
      {
        id: "content",
        name: "Content",
        shortLabel: "Content",
        skills: ["Travel Content Creation", "Short-form Video"],
      },
    ] as SkillGroup[],
  },

  speaking: {
    heading: "Speaking & Training",
    headline: "Audiences up to 1,000+ people",
    summary:
      "Before moving into defence business coordination, I spent three years on stage and on camera — running webinars, coaching teams on objection handling, and breaking down sales closing into repeatable steps.",
    topics: [
      "Webinars",
      "Team Training",
      "Team Management",
      "Objection Handling",
      "Sales Closing",
    ],
  },

  beyond: {
    heading: "Beyond Work",
    subheading:
      "Curiosity, calm under pressure, and the belief that happiness comes from what we give.",
    chess: {
      rating: "1,330",
      label: "All-time high Chess.com rating",
      detail:
        "Learned chess from zero to a 1,330 all-time high rating on Chess.com — sharpening pattern recognition, patience, and thinking two moves ahead.",
    },
    vipassana: {
      title: "Vipassana & Curiosity",
      detail:
        "Practises Vipassana meditation to stay composed during high-stakes deadlines, paired with continuous learning across technology, markets, and systems.",
    },
    travel: {
      title: "Travel Content",
      handle: "@shubhamsharma10x",
      stats: "550+ posts · Reach peaking up to 1M views in a month",
      detail:
        "Created travel stories at Saputara, Matheran, and Phullo forest stay (backed by Google reviews) across 15 destinations visited.",
      places: [
        "Rishikesh",
        "Delhi",
        "Jaipur",
        "Manali",
        "Udaipur",
        "Chandigarh",
        "Ujjain",
        "Omkareshwar",
        "Indore",
        "Jaisalmer",
        "Jodhpur",
        "Mount Abu",
        "Pune",
        "Ekta Nagar",
        "Pavagarh",
      ],
    },
    groww: {
      title: "Featured in Groww",
      book: "Discovering India: Through the Eyes of Groww",
      author: "Rohit Raman",
      detail:
        'Investor story featured in Rohit Raman’s book from Groww’s "Ab India Karega Invest" campaign.',
    },
  },

  education: {
    heading: "Education & Languages",
    degree: {
      title: "Bachelor of Commerce (B.Com)",
      institution: "RCC College, Ahmedabad",
      year: "2024",
    },
    languages: [
      { name: "Gujarati", level: "Native" },
      { name: "Hindi", level: "Conversational" },
      { name: "English", level: "Professional working proficiency" },
    ],
  },

  contact: {
    heading: "Make the Next Move",
    subheading:
      "Open to conversations around Business Development, Defence & B2B Business Coordination, and high-ownership commercial roles.",
    socials: [
      {
        id: "linkedin",
        label: "LinkedIn",
        handle: "shubham-sharma-5659b320a",
        href: "https://www.linkedin.com/in/shubham-sharma-5659b320a/",
      },
      {
        id: "instagram",
        label: "Instagram",
        handle: "@shubhamsharma10x",
        href: "https://www.instagram.com/shubhamsharma10x/",
      },
      {
        id: "travel-instagram",
        label: "Travel Instagram",
        handle: "@shubhamtraveller_",
        href: "https://www.instagram.com/shubhamtraveller_/",
      },
      {
        id: "youtube",
        label: "YouTube",
        handle: "@shubhamsharma10x",
        href: "https://www.youtube.com/@shubhamsharma10x",
      },
      {
        id: "x",
        label: "X",
        handle: "@Shubham10t",
        href: "https://x.com/Shubham10t",
      },
      {
        id: "telegram",
        label: "Telegram",
        handle: "@shubhamsharma10x",
        href: "https://t.me/shubhamsharma10x",
      },
    ] as SocialLink[],
  },
};
