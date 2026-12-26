export interface NavItem {
  id: string;
  label: string;
  code: string;
}

export interface ExpertiseDomain {
  id: string;
  code: string;
  number: string;
  title: string;
  summary: string;
  details: string;
  focusAreas: string[];
  technologies: string[];
}

export type TechCategory =
  | 'ALL'
  | 'Programming Languages'
  | 'Web Development'
  | 'Databases & Cloud'
  | 'Artificial Intelligence & Data'
  | 'Automation & Systems'
  | 'Hardware'
  | 'Design & Media'
  | 'Development & Deployment';

export interface TechItem {
  name: string;
  category: Exclude<TechCategory, 'ALL'>;
  code: string;
  description: string;
}

export interface BeyondItem {
  id: string;
  number: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
}

export type ExplorationStatus = 'EXPLORING' | 'BUILDING' | 'IN PROGRESS';

export interface ExplorationItem {
  id: string;
  code: string;
  title: string;
  description: string;
  status: ExplorationStatus;
  domain: string;
}

export interface PortraitAsset {
  id: string;
  code: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  objectPosition?: string;
  tag: string;
}

export const PORTRAITS: PortraitAsset[] = [
  {
    id: 'liberation-poster',
    code: 'PLATE_01',
    title: 'Liberation Poster',
    caption: 'Monochrome editorial poster featuring the ON1_NARCISSISTIC_HB frame.',
    src: '/images/me/liberation-poster.webp',
    alt: 'Grayscale editorial poster of Achyut R M with bold Liberation typography and neon-green ON1_NARCISSISTIC_HB bounding frame',
    width: 1086,
    height: 1448,
    objectPosition: 'center center',
    tag: 'HERO // EDITORIAL',
  },
  {
    id: 'urban-reverie',
    code: 'PLATE_02',
    title: 'Urban Reverie',
    caption: 'Night lighting portrait — headphones, amber dial, blue rim contrast.',
    src: '/images/me/urban-reverie.webp',
    alt: 'Moody night portrait of Achyut R M with curly hair, headphones around his neck, and neon-blue rim lighting',
    width: 929,
    height: 1650,
    objectPosition: '50% 22%',
    tag: 'ABOUT // DOSSIER',
  },
  {
    id: 'ascii-guitarist',
    code: 'PLATE_03',
    title: 'ASCII Glitch Guitarist',
    caption: 'Glitch-rendered character art merging code glyphs with acoustic silhouette.',
    src: '/images/me/ascii-guitarist.webp',
    alt: 'ASCII glitch art portrait of Achyut R M holding a guitar under tree branches rendered in monochrome code characters',
    width: 1086,
    height: 1448,
    objectPosition: 'center top',
    tag: 'CODE × SOUND',
  },
  {
    id: 'scarface-portrait',
    code: 'PLATE_04',
    title: 'Scarface Monochrome',
    caption: 'High-contrast split-field poster cut with crimson display type.',
    src: '/images/me/scarface-portrait.webp',
    alt: 'High-contrast black-and-white Scarface-inspired poster portrait of Achyut R M leaning against a vertical post with red display typography',
    width: 1086,
    height: 1448,
    objectPosition: 'center top',
    tag: 'IDENTITY // POSTER',
  },
];

export const PROFILE = {
  fullName: 'Achyut R M',
  shortName: 'ACHYUT',
  handle: 'ON1_NARCISSISTIC_HB',
  instagramHandle: '@on1_narcissistic_hb',
  instagramUrl: 'https://www.instagram.com/on1_narcissistic_hb/',
  email: 'achyutrmenon@gmail.com',
  tagline: 'ENGINEERING THE UNCONVENTIONAL.',
  heroIntro:
    "Electronics Engineer in progress. Full-stack developer. AI enthusiast. Builder of things that probably shouldn't exist yet.",
  location: 'India',
  discipline: 'Electronics & Communication Engineering',
  statusPanel: [
    { label: 'EDUCATION', value: 'Electronics & Communication Engineering' },
    { label: 'DEVELOPMENT', value: 'Full-stack' },
    { label: 'AI / ML', value: 'PyTorch / TensorFlow' },
    { label: 'AUTOMATION', value: 'Bash / PowerShell' },
    { label: 'RESEARCH', value: 'Provisional patent in progress' },
  ],
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'HOME', code: '01' },
  { id: 'about', label: 'ABOUT', code: '02' },
  { id: 'expertise', label: 'EXPERTISE', code: '03' },
  { id: 'stack', label: 'STACK', code: '04' },
  { id: 'work', label: 'WORK', code: '05' },
  { id: 'beyond', label: 'BEYOND', code: '06' },
  { id: 'contact', label: 'CONTACT', code: '07' },
];

export const EXPERTISE_DOMAINS: ExpertiseDomain[] = [
  {
    id: 'full-stack',
    code: 'DOM_01.FS',
    number: '01',
    title: 'Full-Stack Development',
    summary:
      'Frontend development, backend architecture, web applications, APIs, databases and deployment.',
    details:
      'End-to-end execution from interface architecture and responsive typography systems to backend endpoints, schema design, authentication, and production shipping — built cleanly enough to run without hand-holding.',
    focusAreas: [
      'Responsive editorial & product interfaces',
      'REST APIs and backend service logic',
      'Relational and document data modeling',
      'Production deployment and CDN configuration',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Django', 'Flask', 'Tailwind CSS', 'PostgreSQL', 'MongoDB'],
  },
  {
    id: 'ai-ml',
    code: 'DOM_02.AI',
    number: '02',
    title: 'Artificial Intelligence',
    summary:
      'Machine learning, model experimentation, AI applications and data processing using PyTorch and TensorFlow.',
    details:
      'Hands-on exploration across neural network experimentation, model inference workflows, and browser-native AI interfaces — pairing ML tooling with usable frontends rather than leaving experiments trapped in notebooks.',
    focusAreas: [
      'Model experimentation and training pipelines',
      'TensorFlow and PyTorch workflows',
      'Local / browser-first AI application design',
      'Structured data preparation and analysis',
    ],
    technologies: ['PyTorch', 'TensorFlow', 'Python', 'NumPy', 'Pandas', 'Matplotlib'],
  },
  {
    id: 'automation',
    code: 'DOM_03.AU',
    number: '03',
    title: 'Computer Automation',
    summary:
      'Bash, PowerShell, scripting, automation and system-level workflows.',
    details:
      'Eliminating repetitive friction through direct shell scripting and repeatable system pipelines across Unix-like and Windows environments — building tools that turn multi-step tasks into single commands.',
    focusAreas: [
      'Shell scripting and task orchestration',
      'Cross-environment CLI automation',
      'Containerized workflows and tooling',
      'System diagnostics and batch operations',
    ],
    technologies: ['Bash', 'PowerShell', 'Docker', 'Python'],
  },
  {
    id: 'electronics',
    code: 'DOM_04.HW',
    number: '04',
    title: 'Electronics & Embedded Systems',
    summary:
      'Arduino, microcontrollers, circuit design, digital electronics and hardware experimentation.',
    details:
      'Grounded in Electronics and Communication Engineering — bridging software logic with physical circuits, sensor integration, digital systems, and early-stage hardware prototyping.',
    focusAreas: [
      'Microcontroller programming with Arduino',
      'Digital electronics and logic design',
      'Circuit prototyping and hardware debugging',
      'Hardware-software integration experiments',
    ],
    technologies: ['Arduino', 'C', 'C++'],
  },
  {
    id: 'cybersecurity',
    code: 'DOM_05.CY',
    number: '05',
    title: 'Cybersecurity',
    summary:
      'Currently exploring cybersecurity, system security and defensive practices.',
    details:
      'Active exploration into how web applications, local systems, and networks fail — focusing on defensive fundamentals, security headers, client-side privacy boundaries, and hardening basics.',
    focusAreas: [
      'Web security fundamentals and CSP boundaries',
      'System hardening and defensive thinking',
      'Local-first, zero-upload architecture patterns',
      'Ongoing hands-on security study',
    ],
    technologies: ['Bash', 'PowerShell', 'Cloudflare', 'Docker'],
  },
  {
    id: 'data-processing',
    code: 'DOM_06.DP',
    number: '06',
    title: 'Data Processing',
    summary:
      'Power Query, Pandas, NumPy and analytical workflows.',
    details:
      'Transforming raw, messy datasets into clean, repeatable analytical structures — combining spreadsheet transformation tools like Power Query with Python-based processing and plotting libraries.',
    focusAreas: [
      'Data cleaning and ETL transformation',
      'Power Query workflow automation',
      'Array computation and exploratory analysis',
      'Visualization with Matplotlib',
    ],
    technologies: ['Power Query', 'Pandas', 'NumPy', 'Matplotlib', 'Python'],
  },
];

export const TECH_CATEGORIES: TechCategory[] = [
  'ALL',
  'Programming Languages',
  'Web Development',
  'Databases & Cloud',
  'Artificial Intelligence & Data',
  'Automation & Systems',
  'Hardware',
  'Design & Media',
  'Development & Deployment',
];

export const TECH_STACK: TechItem[] = [
  // Programming Languages
  { name: 'C', category: 'Programming Languages', code: 'LNG_01', description: 'Low-level programming, memory fundamentals, and embedded logic.' },
  { name: 'C++', category: 'Programming Languages', code: 'LNG_02', description: 'Systems-level thinking, structured algorithms, and microcontroller code.' },
  { name: 'Python', category: 'Programming Languages', code: 'LNG_03', description: 'Primary language for AI/ML, data workflows, scripting, and backend APIs.' },
  { name: 'JavaScript', category: 'Programming Languages', code: 'LNG_04', description: 'Interactive browser logic, full-stack web apps, and client-side processing.' },
  { name: 'Java', category: 'Programming Languages', code: 'LNG_05', description: 'Object-oriented architecture and strongly typed application fundamentals.' },
  { name: 'HTML5', category: 'Programming Languages', code: 'LNG_06', description: 'Semantic document structure, accessibility landmarks, and SEO markup.' },
  { name: 'CSS3', category: 'Programming Languages', code: 'LNG_07', description: 'Layout systems, responsive editorial grids, animations, and visual craft.' },

  // Web Development
  { name: 'Node.js', category: 'Web Development', code: 'WEB_01', description: 'JavaScript runtime for backend services, APIs, and build tooling.' },
  { name: 'Django', category: 'Web Development', code: 'WEB_02', description: 'Batteries-included Python web framework for structured server applications.' },
  { name: 'Flask', category: 'Web Development', code: 'WEB_03', description: 'Lightweight Python micro-framework for APIs and rapid prototypes.' },
  { name: 'Tailwind CSS', category: 'Web Development', code: 'WEB_04', description: 'Utility-first styling engine for sharp, consistent design systems.' },

  // Databases & Cloud
  { name: 'PostgreSQL', category: 'Databases & Cloud', code: 'DBC_01', description: 'Relational SQL database for structured, reliable production data.' },
  { name: 'MongoDB', category: 'Databases & Cloud', code: 'DBC_02', description: 'Document-oriented database for flexible application schemas.' },
  { name: 'Supabase', category: 'Databases & Cloud', code: 'DBC_03', description: 'Hosted Postgres, authentication, and backend services for modern apps.' },
  { name: 'Cloudflare', category: 'Databases & Cloud', code: 'DBC_04', description: 'DNS, CDN edge caching, and web security layer for deployments.' },

  // Artificial Intelligence & Data
  { name: 'PyTorch', category: 'Artificial Intelligence & Data', code: 'AID_01', description: 'Deep learning framework for model building and experimentation.' },
  { name: 'TensorFlow', category: 'Artificial Intelligence & Data', code: 'AID_02', description: 'End-to-end machine learning framework for training and inference.' },
  { name: 'Pandas', category: 'Artificial Intelligence & Data', code: 'AID_03', description: 'Tabular data manipulation, cleaning, and transformation in Python.' },
  { name: 'NumPy', category: 'Artificial Intelligence & Data', code: 'AID_04', description: 'Numerical computing and vectorized array operations.' },
  { name: 'Matplotlib', category: 'Artificial Intelligence & Data', code: 'AID_05', description: 'Plotting library for inspecting data distributions and experiments.' },

  // Automation & Systems
  { name: 'Bash', category: 'Automation & Systems', code: 'SYS_01', description: 'Unix shell scripting for fast terminal automation and pipelines.' },
  { name: 'PowerShell', category: 'Automation & Systems', code: 'SYS_02', description: 'Windows command-line automation and system workflow scripting.' },
  { name: 'Docker', category: 'Automation & Systems', code: 'SYS_03', description: 'Containerization for repeatable environments and clean deployments.' },

  // Hardware
  { name: 'Arduino', category: 'Hardware', code: 'HRD_01', description: 'Microcontroller prototyping, sensor interfacing, and circuit builds.' },

  // Design & Media
  { name: 'Adobe Audition', category: 'Design & Media', code: 'MED_01', description: 'Audio editing, cleanup, and sound production for digital media.' },
  { name: 'Canva', category: 'Design & Media', code: 'MED_02', description: 'Rapid visual composition, graphics, and content layout.' },

  // Development & Deployment
  { name: 'GitHub', category: 'Development & Deployment', code: 'DEV_01', description: 'Version control, source archiving, and deployment integrations.' },
  { name: 'Vercel', category: 'Development & Deployment', code: 'DEV_02', description: 'Zero-config frontend and edge deployment platform for shipped sites.' },
  { name: 'Netlify', category: 'Development & Deployment', code: 'DEV_03', description: 'Modern static and serverless hosting workflow for web products.' },
];

export const BEYOND_TECH: BeyondItem[] = [
  {
    id: 'public-speaking',
    number: '01',
    code: 'HUM_01.SPK',
    title: 'PUBLIC SPEAKING',
    subtitle: 'Commanding rooms, not just terminals.',
    description:
      'Stage speaking, live presentations, and holding an audience without hiding behind slides. Extroverted by default — built to translate sharp technical ideas into energy people actually listen to.',
    tags: ['STAGE', 'PRESENTATIONS', 'AUDIENCE'],
  },
  {
    id: 'fitness',
    number: '02',
    code: 'HUM_02.FIT',
    title: 'FITNESS',
    subtitle: 'Discipline measured in iron and leverage.',
    description:
      'Powerlifting, heavy weight training, and calisthenics. The same obsessive feedback loop that drives debugging and iteration — progressive overload, clean mechanics, zero shortcuts.',
    tags: ['POWERLIFTING', 'WEIGHT TRAINING', 'CALISTHENICS'],
  },
  {
    id: 'content-creation',
    number: '03',
    code: 'HUM_03.CRT',
    title: 'CONTENT CREATION',
    subtitle: 'Visual identity as an engineered system.',
    description:
      'Digital media, personal aesthetics, fashion experimentation, and online engagement. Treating visual direction and presence with the same intentionality as product architecture.',
    tags: ['MEDIA', 'AESTHETICS', 'STORYTELLING'],
  },
  {
    id: 'research',
    number: '04',
    code: 'HUM_04.RND',
    title: 'RESEARCH & INNOVATION',
    subtitle: 'Turning unfinished ideas into defensible work.',
    description:
      'Ongoing technical experimentation bridging electronics, systems thinking, and applied software — currently working towards obtaining a provisional patent.',
    tags: ['PROVISIONAL PATENT', 'R&D', 'IN PROGRESS'],
  },
];

export const CURRENTLY_EXPLORING: ExplorationItem[] = [
  {
    id: 'exp-cyber',
    code: 'LAB_01',
    title: 'Cybersecurity',
    description: 'System security fundamentals, defensive architecture, and hardening modern web deployments.',
    status: 'EXPLORING',
    domain: 'SECURITY',
  },
  {
    id: 'exp-power-query',
    code: 'LAB_02',
    title: 'Power Query',
    description: 'Structured ETL transformation pipelines and automated analytical data cleanup.',
    status: 'EXPLORING',
    domain: 'DATA',
  },
  {
    id: 'exp-ai-ml',
    code: 'LAB_03',
    title: 'Advanced AI / ML Experimentation',
    description: 'Model experimentation with PyTorch and TensorFlow alongside private, browser-native AI tooling.',
    status: 'BUILDING',
    domain: 'AI / ML',
  },
  {
    id: 'exp-embedded',
    code: 'LAB_04',
    title: 'Electronics & Embedded Systems',
    description: 'Microcontroller interfacing, digital electronics, and hands-on hardware-software prototyping.',
    status: 'BUILDING',
    domain: 'HARDWARE',
  },
  {
    id: 'exp-patent',
    code: 'LAB_05',
    title: 'Provisional Patent Development',
    description: 'Active documentation and refinement while working towards obtaining a provisional patent.',
    status: 'IN PROGRESS',
    domain: 'RESEARCH',
  },
];
