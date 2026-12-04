export const PORTRAIT_IMAGE = './assets/aistudio/engalirezk_4685682f.jpeg';
export const CV_PDF_URL = './assets/aistudio/Ali_Rezk_Asker_-_Official_Resume_6741134e.pdf';

export const WHATSAPP_NUMBER = '201201847164';
export const getWhatsAppUrl = (customMessage?: string) => {
  const defaultMsg =
    'Hello Ali Rezk! I visited your website and would like to discuss a new project with you.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    customMessage || defaultMsg
  )}`;
};

export const SOCIAL_LINKS = [
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/ali-rezk-asker-6b21a2434/',
  },
  {
    label: 'Instagram',
    url: 'https://www.instagram.com/eng.alirezkali/',
  },
  {
    label: 'GitHub',
    url: 'https://github.com/alirezk-asker',
  },
  {
    label: 'Facebook',
    url: 'https://www.facebook.com/profile.php?id=61590403145512',
  },
];

export type StudioRoute =
  | { page: 'home'; section?: string }
  | { page: 'work' }
  | { page: 'ux-design' }
  | { page: 'development' }
  | { page: 'security' }
  | { page: 'about' }
  | { page: 'case-study'; projectId: string };

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  tags: string[];
  linkLabel?: string;
  routeTarget?: StudioRoute;
}

export interface CapabilityCard {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  icon: 'architecture' | 'security' | 'ux' | 'pricing';
  routeTarget?: StudioRoute;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  client: string;
  year: string;
  category: 'Web App' | 'E-Commerce' | 'AI & Systems' | 'Editorial';
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  metrics: { label: string; value: string }[];
  outcome: string;
  stack: string[];
  image?: string;
  previewTheme?: 'dark-grid' | 'blue-wave';
  isNextCard?: boolean;
}

export interface PricingTier {
  id: string;
  name: string;
  badge?: string;
  headerTheme: 'gray' | 'blue' | 'black';
  priceLabel: string;
  price: string;
  priceSuffix?: string;
  description: string;
  features: string[];
  ctaLabel: string;
}

export interface FaqGroup {
  category: string;
  items: {
    question: string;
    answer: string;
  }[];
}

export interface TimelineEntry {
  num: string;
  period: string;
  title: string;
  place: string;
  badge: string;
  highlight?: boolean;
}

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    num: '01',
    period: '2021',
    title: 'Started Coding & Software Engineering',
    place: '900+ projects & 30+ GitHub tools',
    badge: 'Foundation',
    highlight: true,
  },
  {
    num: '02',
    period: '2023–2025',
    title: 'Faculty of Engineering',
    place: 'Delta University',
    badge: 'Education',
  },
  {
    num: '03',
    period: '2025–Now',
    title: 'Engineering & Computer Science',
    place: 'San Diego University, US',
    badge: 'Education',
  },
  {
    num: '04',
    period: '2021–Now',
    title: 'CEO & Founder (6+ Startups)',
    place: 'BracketSoft · 90view · Fasla · GO (300+ Devs)',
    badge: 'Leadership',
  },
  {
    num: '05',
    period: 'Mentorship',
    title: 'Programming Mentor · 14,000+ Students Trained',
    place: 'Fasla · Fasla.DEV · GO Community (300+ Devs)',
    badge: 'Mentorship',
  },
  {
    num: '06',
    period: 'Publications',
    title: 'Author of 31+ Technical Books & Papers',
    place: 'Software, AI, Data & Systems',
    badge: 'Authorship',
  },
];

export interface YearChronologyItem {
  year: string;
  milestone: string;
  learned: string;
  built: string;
  focusTag: string;
}

export const YEAR_BY_YEAR_LOG: YearChronologyItem[] = [
  {
    year: '2021',
    milestone: 'First Code & Core CS Foundations',
    learned: 'Learned C, C++, Python, algorithms, data structures, HTML/CSS, and foundational web engineering.',
    built: 'Built early CLI utilities, automation scripts, and foundational problem-solving tools.',
    focusTag: 'Foundations',
  },
  {
    year: '2022',
    milestone: 'Full-Stack Web & Mobile Systems',
    learned: 'Mastered JavaScript/TypeScript, React, Node.js, relational databases, and React Native mobile UI.',
    built: 'Shipped client web applications, REST APIs, and started authoring structured programming guides.',
    focusTag: 'Web & Mobile',
  },
  {
    year: '2023',
    milestone: 'Delta University (2023–2025) & First Startups',
    learned: 'Joined Faculty of Engineering at Delta University while diving deep into System Design, Testing, and Figma UX.',
    built: 'Founded BracketSoft & GO developer community (300+ engineers) and began scaling student mentorship.',
    focusTag: 'Delta University · Leadership',
  },
  {
    year: '2024',
    milestone: 'AI Systems, Open Source & 14,000+ Students',
    learned: 'Studied PyTorch, neural speech synthesis, data engineering pipelines, and DevOps containerization.',
    built: 'Launched 6+ startups (90view, Fasla, Fasla.DEV), released TELL Voice AI (10k+ stars), and trained 14,000+ students.',
    focusTag: 'AI & Mentorship',
  },
  {
    year: '2025',
    milestone: 'San Diego University, US (2025–Now)',
    learned: 'Continued engineering studies at San Diego University with advanced Cloud Architecture, ML, and Cybersecurity.',
    built: 'Authored 31+ technical books & scientific articles and grew open-source toolkit to 30+ GitHub repositories.',
    focusTag: 'San Diego, US · Publications',
  },
  {
    year: '2026',
    milestone: 'Senior Full-Stack & Mobile Engineering Studio',
    learned: 'Refining multi-region edge systems, high-density Figma design systems, and automated security auditing.',
    built: '600+ cataloged production & R&D projects (Medium & Strong tiers) across 19 domains plus 900+ career deliveries.',
    focusTag: 'Present · Studio Scale',
  },
];

export interface UxShowcaseItem {
  id: string;
  name: string;
  tag: string;
  palette: string[];
  typeScale: string;
  metrics: string[];
  image: string;
  problem: string;
  uxArchitecture: string;
  visualHierarchy: string;
  outcomeNote: string;
  annotations: {
    area: string;
    detail: string;
  }[];
}

export const UX_SHOWCASES: UxShowcaseItem[] = [
  {
    id: 'fintech',
    name: 'Kinetix Trading OS',
    tag: 'Design System · High-Density Fintech UI',
    palette: ['#0B0D14', '#001EFF', '#151926', '#10B981'],
    typeScale: 'Plus Jakarta Sans + JetBrains Mono (Tabular)',
    metrics: ['4px Base Grid', '< 80ms Feedback', 'WCAG AA Contrast'],
    image: './src/assets/images/ui_kinetix_fintech_1796403535341.jpg',
    problem:
      'Quantitative analysts were losing critical seconds switching between five disconnected tabs, dense legacy tables, and non-aligned numeric columns during market volatility.',
    uxArchitecture:
      'Consolidated portfolio exposure, live chart telemetry, asset allocation, and quick order execution onto a single 12-column dark bento workspace with zero nested modals and persistent left-rail navigation.',
    visualHierarchy:
      'Paired calm charcoal-slate surfaces (#0B0D14 / #151926) with electric blue primary actions and strict tabular monospace numerals so traders scan positive/negative deltas instantaneously without visual fatigue.',
    outcomeNote:
      'Cut average analyst order-to-execution path from 7 clicks down to 2 focused interactions across 14,200+ active seats.',
    annotations: [
      {
        area: 'Persistent Command Rail',
        detail: 'Single-click switching between Overview, Risk Exposure, and Order Book with keyboard shortcuts.',
      },
      {
        area: 'KPI & Sparkline Band',
        detail: 'Primary portfolio valuation anchored top-left with semantic green/red variance badges.',
      },
      {
        area: 'Modular Telemetry Matrix',
        detail: 'Synchronized multi-timeframe canvas paired with scannable tabular watchlists.',
      },
    ],
  },
  {
    id: 'editorial',
    name: 'Studio Nordic Architecture',
    tag: 'Swiss Editorial Grid · Visual Hierarchy',
    palette: ['#F4F4F5', '#0D0D0F', '#001EFF', '#71717A'],
    typeScale: 'Swiss Grotesque Display + Clean Sans',
    metrics: ['12-Col Swiss Grid', '0.6s First Paint', 'Zero-Clutter Nav'],
    image: './src/assets/images/ui_atelier_web_1796403535032.jpg',
    problem:
      'Architectural studios often bury high-impact photography behind heavy full-screen sliders, tiny low-contrast captions, and confusing multi-level dropdown menus.',
    uxArchitecture:
      'Engineered an asymmetric 12-column Swiss editorial layout that pairs oversized display typography directly with structured project metadata (Location, Year, Area) and single-row top navigation.',
    visualHierarchy:
      'Generous negative space frames brutalist architectural photography without borders or drop shadows, using typographic scale contrast (96px display vs 13px tracked labels) to guide the eye naturally down the page.',
    outcomeNote:
      'Increased average visitor reading session duration by 3.2× while achieving a 100/100 Lighthouse performance and accessibility score.',
    annotations: [
      {
        area: 'Minimal Sticky Masthead',
        detail: 'Four high-intent top links (Projects, Studio, Journal, Contact) eliminate decision paralysis.',
      },
      {
        area: 'Asymmetric Hero Rhythm',
        detail: 'Uppercase grotesque headline balanced cleanly against monumental photographic framing.',
      },
      {
        area: 'Indexed Case Metadata',
        detail: 'Tabular project index table lets press and clients filter builds by year, typology, or scale.',
      },
    ],
  },
  {
    id: 'commerce',
    name: 'Fabrik & Light Storefront',
    tag: 'Headless Commerce · 3-Tap Checkout',
    palette: ['#FFFFFF', '#111113', '#001EFF', '#E4E4E7'],
    typeScale: 'Geometric Sans · Tabular Price Numerals',
    metrics: ['+46% Mobile Conversion', '3-Tap Checkout', 'Live Variant State'],
    image: './src/assets/images/ui_axon_store_1796403534611.jpg',
    problem:
      'High-ticket lighting and industrial design shoppers abandoned mobile checkouts due to hidden shipping costs, unclear material finishes, and multi-page form friction.',
    uxArchitecture:
      'Redesigned the storefront around visual-first category pills, instant finish/material swatches directly on product cards, and a slide-over cart drawer with live stock & shipping transparency.',
    visualHierarchy:
      'Warm neutral product photography sits cleanly on high-contrast gallery cards with uniform aspect ratios, crisp pricing alignment, and a single high-contrast Add-to-Bag trigger.',
    outcomeNote:
      'Delivered +46% mobile checkout conversion uplift within 60 days and reduced pre-purchase support tickets by half.',
    annotations: [
      {
        area: 'Editorial Hero Shelf',
        detail: 'Immediate product value proposition with one clear primary Shop Collection action.',
      },
      {
        area: 'Quick-Filter Category Grid',
        detail: 'Horizontal category pills surface Lighting, Seating, and Architectural Hardware in one tap.',
      },
      {
        area: 'Instant Swatch & Bag Drawer',
        detail: 'Finish selection and quantity updates happen inline without reloading or leaving the catalog.',
      },
    ],
  },
];

export const ENGINEERING_DOMAINS = {
  senior: [
    'Full-Stack Development',
    'Mobile App Development',
  ],
  strongJunior: [
    'Front-End Engineering',
    'Back-End Engineering',
    'Database Design',
    'Data Analysis',
    'Data Engineering',
    'Game Development',
    'Desktop Development',
    'Artificial Intelligence (AI)',
    'Machine Learning (ML)',
    'Software Testing & QA',
    'Cloud Computing',
    'Automation Systems',
    'Software Engineering',
    'DevOps & CI/CD',
    'System Design',
    'Cybersecurity & Audit',
    'UX & Product Design',
  ],
};

export const TOOLS_LIST = [
  'Figma',
  'GitHub',
  'Storyblok',
  'Shopify',
  'MongoDB',
  'Next.js',
  'GSAP',
  'Three.js',
  'D3',
  'React Native',
  'Python',
  'TypeScript',
  'Node.js',
  'Docker',
  'PostgreSQL',
];

export const CAPABILITY_CARDS: CapabilityCard[] = [
  {
    number: '01',
    title: 'System architecture.',
    subtitle: "Planned before it's coded.",
    description:
      'I plan the structure before writing the code. Clear boundaries and simple data flow keep a project easy to grow and easy to hand over.',
    icon: 'architecture',
    routeTarget: { page: 'development' },
  },
  {
    number: '02',
    title: 'Secure sites.',
    subtitle: 'Built in, not bolted on.',
    description:
      'Inputs get validated, data stays protected and dependencies stay up to date.',
    icon: 'security',
    routeTarget: { page: 'security' },
  },
  {
    number: '03',
    title: 'UX design.',
    subtitle: 'Starts with the person.',
    description:
      'Every screen starts with the person using it. Clear flows and fewer clicks, on phone, tablet and desktop.',
    icon: 'ux',
    routeTarget: { page: 'ux-design' },
  },
  {
    number: '04',
    title: 'Fixed price.',
    subtitle: 'Agreed before work starts.',
    description:
      'You get the scope, the planning and one fixed quote up front. No hourly surprises along the way.',
    icon: 'pricing',
    routeTarget: { page: 'home', section: 'pricing' },
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Intro call',
    description:
      'A free, no-obligation call about what you need, who it is for, and your budget and timeline.',
    tags: ['Free call', 'Goals', 'Budget'],
  },
  {
    number: '02',
    title: 'Scope & quote',
    description:
      'I write down what gets built, when, and for how much. You get a fixed quote before any work starts.',
    tags: ['Scope', 'Planning', 'Fixed quote'],
  },
  {
    number: '03',
    title: 'Design',
    description:
      'Flows and wireframes first, then the full design in Figma. You get two rounds of feedback before anything is built.',
    tags: ['Wireframes', 'Figma', 'Feedback'],
    linkLabel: 'More on UX design',
    routeTarget: { page: 'ux-design' },
  },
  {
    number: '04',
    title: 'Build',
    description:
      'I build the design to match. It is tested on phone, tablet and desktop, with accessibility and security checked along the way.',
    tags: ['Frontend', 'Backend', 'Testing'],
    linkLabel: 'More on development',
    routeTarget: { page: 'development' },
  },
  {
    number: '05',
    title: 'Launch & support',
    description:
      'The site goes live and you get the keys, including CMS training if needed. I stay available for one week after launch.',
    tags: ['Launch', 'Handover', 'Support'],
  },
];

export const SELECTED_PROJECTS: ProjectItem[] = [
  {
    id: 'kinetix-alpha',
    title: 'Alpha Analytics Platform',
    subtitle: 'Full-Stack Web App · 2026',
    client: 'Kinetix Capital',
    year: '2026',
    category: 'Web App',
    summary:
      'Real-time portfolio risk telemetry and execution workspace engineered with strict zero-latency data grids and hardened API boundaries.',
    challenge:
      'Portfolio analysts were losing critical seconds switching across fragmented legacy spreadsheets and slow reporting dashboards during high-volatility trading windows.',
    solution:
      'Designed an uncluttered dark-surface workspace in Figma and built a typed Next.js + D3 visualization layer backed by strict schema validation and sub-80ms state updates.',
    deliverables: [
      'UX Research & Analyst Flows',
      'Figma Component System',
      'Next.js & D3 Telemetry Grid',
      'API Input & Auth Hardening',
    ],
    metrics: [
      { label: 'Render Latency', value: '< 80ms' },
      { label: 'Active Seats', value: '14,200+' },
      { label: 'Uptime SLA', value: '99.98%' },
    ],
    outcome: 'Sub-80ms dashboard renders · 99.98% uptime across 14k active seats',
    stack: ['Next.js', 'TypeScript', 'D3', 'Node.js'],
    image: './src/assets/images/ui_kinetix_fintech_1796403535341.jpg',
  },
  {
    id: 'atelier-archives',
    title: 'Studio Nordic Architecture',
    subtitle: 'Editorial Platform · 2026',
    client: 'Atelier Nord',
    year: '2026',
    category: 'Editorial',
    summary:
      'Editorial archive and interactive spatial index for an architectural practice, pairing Swiss grid discipline with Storyblok CMS.',
    challenge:
      'Hundreds of high-resolution concrete photography monographs and CAD drawings loaded sluggishly and lacked structured filtering for press and prospective clients.',
    solution:
      'Created a crisp Swiss typographic grid in Figma and engineered progressive image loading, fluid GSAP page transitions, and an intuitive Storyblok editorial workflow.',
    deliverables: [
      'Editorial Information Architecture',
      'Custom Grid & Typography System',
      'GSAP Motion Choreography',
      'Storyblok Headless CMS',
    ],
    metrics: [
      { label: 'Lighthouse Score', value: '100 / 100' },
      { label: 'Avg. Session', value: '3.2× longer' },
      { label: 'First Paint', value: '0.6s' },
    ],
    outcome: '3.2× average session duration · Lighthouse 100/100 performance',
    stack: ['React', 'GSAP', 'Storyblok', 'Tailwind'],
    image: './src/assets/images/ui_atelier_web_1796403535032.jpg',
  },
  {
    id: 'axon-industrial',
    title: 'Fabrik & Axon Commerce',
    subtitle: 'Multi-Vendor E-Commerce · 2025',
    client: 'Axon & 2121 Global',
    year: '2025',
    category: 'E-Commerce',
    summary:
      'High-throughput multi-vendor e-commerce and headless storefront engineered with distributed caching, Figma UX, and instant mobile checkout.',
    challenge:
      'Legacy storefront infrastructure struggled under concurrent traffic spikes and suffered high mobile checkout abandonment.',
    solution:
      'Streamlined product discovery down to three taps, integrated interactive Three.js product previews, and engineered distributed database indexing and caching.',
    deliverables: [
      'Mobile Checkout UX Redesign',
      'Interactive 3D Finish Viewer',
      'Distributed Backend & Caching',
      'Accessibility & Speed Audit',
    ],
    metrics: [
      { label: 'Mobile Conversion', value: '+46%' },
      { label: 'Cart Speed', value: '0.2s' },
      { label: 'WCAG Compliance', value: 'AA' },
    ],
    outcome: '+46% mobile checkout conversion within 60 days of launch',
    stack: ['Shopify', 'Next.js', 'Three.js', 'Figma'],
    image: './src/assets/images/ui_axon_store_1796403534611.jpg',
  },
  {
    id: 'tell-ai-voice',
    title: 'TELL — Neural Voice AI',
    subtitle: 'Open-Source AI · 10,000+ Stars',
    client: 'Open Source / GitHub',
    year: '2025',
    category: 'AI & Systems',
    summary:
      'Open-source Text-to-Speech and Voice Cloning neural model built as Lead AI Architect, scaling to 10,000+ GitHub stars and 1,000+ forks.',
    challenge:
      'High-fidelity voice synthesis models typically required heavy proprietary clouds and lacked fast, modular developer APIs.',
    solution:
      'Architected an end-to-end neural speech synthesis & voice cloning inference pipeline with optimized signal processing and clean Python/TypeScript SDKs.',
    deliverables: [
      'Neural Inference Pipeline',
      'Audio Signal Processing',
      'Developer CLI & API',
      'Open-Source Documentation',
    ],
    metrics: [
      { label: 'GitHub Stars', value: '10,000+' },
      { label: 'Community Forks', value: '1,000+' },
      { label: 'Ecosystem Stars', value: '36,000+' },
    ],
    outcome: '10,000+ GitHub stars · 1,000+ forks across the AI speech community',
    stack: ['Python', 'PyTorch', 'FastAPI', 'TypeScript'],
    previewTheme: 'blue-wave',
  },
  {
    id: 'your-project',
    title: 'Start a project',
    subtitle: 'Free intro call',
    client: 'Your Company',
    year: '2026',
    category: 'Web App',
    summary: 'Your project could be the next flagship build.',
    challenge: 'Need a site designed, engineered, and secured without agency overhead.',
    solution: 'Direct collaboration from first sketch to launch on a single fixed quote.',
    deliverables: ['Intro Call', 'Written Scope', 'Figma Design', 'Production Launch'],
    metrics: [
      { label: 'Response Time', value: '< 24h' },
      { label: 'Quote Model', value: 'Fixed' },
      { label: 'Post-Launch', value: '1 Week' },
    ],
    outcome: 'Fixed scope & quote within 48 hours',
    stack: ['Figma', 'Next.js', 'Security'],
    isNextCard: true,
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'small-project',
    name: 'Small project',
    headerTheme: 'gray',
    priceLabel: 'From',
    price: '€1,500',
    priceSuffix: '/project',
    description:
      'A landing page or small site, designed and built by one person. One fixed price for the whole project.',
    features: [
      'Design in Figma, built to match',
      'Up to 5 pages, fully responsive',
      'Fast, accessible and SEO-ready',
      'Two rounds of feedback',
      'Launch, handover and one week of support',
    ],
    ctaLabel: 'Start a small project',
  },
  {
    id: 'larger-project',
    name: 'Larger project',
    badge: 'Research to launch',
    headerTheme: 'blue',
    priceLabel: 'From',
    price: '€5,000',
    priceSuffix: '/project',
    description:
      'A full website or web app, from research to launch. Everything in the small project, plus:',
    features: [
      'User research & flows',
      'Visual design & design system',
      'CMS (Storyblok), backend & APIs',
      'GSAP & 3D animation',
    ],
    ctaLabel: 'Start a larger project',
  },
  {
    id: 'custom-project',
    name: 'Custom project',
    headerTheme: 'black',
    priceLabel: 'Price',
    price: 'On request',
    description:
      'Not sure what you need yet, or it does not fit a package? We work out the scope together first, then you get a price.',
    features: [
      'Free intro call',
      'Scope & plan worked out together',
      'Fixed quote before anything starts',
      'Any mix of design and build',
      'No obligation',
    ],
    ctaLabel: 'Ask for a quote',
  },
];

export const FAQ_GROUPS: FaqGroup[] = [
  {
    category: 'HOW IT WORKS',
    items: [
      {
        question: 'How does a project start?',
        answer:
          'Every project starts with a free, 20-minute intro call or a quick WhatsApp message. We discuss what you need, who your audience is, your timeline, and your budget. Within 48 hours, you receive a clear scope document and a fixed quote.',
      },
      {
        question: 'Who will I be working with?',
        answer:
          'You work directly with me, Ali Rezk, from start to finish. With 5+ years of experience, 900+ shipped projects, 6+ founded startups, and 14,000+ students mentored in software engineering, I handle UX design, architecture, coding, and security personally.',
      },
      {
        question: 'How much say do I have in the design?',
        answer:
          'Full visibility at every stage. We align on wireframes and flows first, then move into full visual design in Figma where you get two structured rounds of feedback before a single line of production code is written.',
      },
    ],
  },
  {
    category: 'PRICING',
    items: [
      {
        question: 'What does a website cost?',
        answer:
          'Small marketing sites and landing pages start from €1,500. Full custom websites with CMS, research, and bespoke motion start from €5,000. Custom web apps, mobile apps, and AI integrations are scoped individually.',
      },
      {
        question: 'Is the price fixed?',
        answer:
          'Yes. Once we agree on the written scope before starting, the price is locked in. There are no hourly billing surprises along the way.',
      },
    ],
  },
  {
    category: 'LAUNCH & AFTER',
    items: [
      {
        question: 'How long does a typical project take?',
        answer:
          'Small projects typically launch in 2 to 3 weeks. Full custom websites and web apps take 4 to 6 weeks from kickoff to launch, depending on content readiness and feedback turnaround.',
      },
      {
        question: 'Do I own everything after launch?',
        answer:
          '100%. You receive full ownership of the Figma files, source code repository, domain setup, and CMS keys, plus a week of post-launch support.',
      },
    ],
  },
];
