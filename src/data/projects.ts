export type ProjectCategory =
  | 'Privacy Utility'
  | 'Agency Website'
  | 'Web Application'
  | 'Corporate Platform'
  | 'Brand Website'
  | 'AI Application'
  | 'Event Platform'
  | 'Interactive Storefront'
  | 'Local Business';

export type ProjectStatus = 'DEPLOYED' | 'LIVE V1' | 'PROTOTYPE';

export interface Project {
  id: string;
  slug: string;
  title: string;
  url: string;
  displayUrl: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;
  ownership: string;
  thumbnail: string;
  thumbnailAlt: string;
  shortDescription: string;
  overview: string;
  objective: string;
  designApproach: string;
  developmentApproach: string;
  features: string[];
  technologies: string[];
  githubUrl?: string;
  iframeAllowed: boolean;
  iframeNote: string;
}

/**
 * Centralized project registry.
 * Adding a new project only requires appending a typed entry here —
 * compatible with future Supabase / CMS data hydration.
 *
 * All titles, descriptions, features, and iframe header checks were
 * verified against the live deployed URLs on 2026-12-26.
 */
export const PROJECTS: Project[] = [
  {
    id: '01',
    slug: 'pixel-archive',
    title: 'Pixel Archive',
    url: 'https://www.picstash.online/',
    displayUrl: 'picstash.online',
    category: 'Privacy Utility',
    status: 'DEPLOYED',
    featured: true,
    ownership: 'Independently designed, built & deployed by Achyut R M',
    thumbnail: '/images/projects/01-pixel-archive.webp',
    thumbnailAlt: 'Pixel Archive homepage showing browser-native PNG file archiving interface',
    shortDescription:
      'Browser-native local PNG file archiver that converts files and folders into lossless PNG pages and restores them byte-for-byte with zero uploads.',
    overview:
      'Pixel Archive (Picstash) transforms arbitrary files and folder hierarchies into verifiable, lossless PNG archive pages and reconstructs them directly inside the browser without touching a server.',
    objective:
      'Provide a privacy-first, zero-upload archiving workflow where users can pack files into portable PNG pages and recover the exact original directory structure locally.',
    designApproach:
      'Clean editorial contrast combining warm light canvas typography with a dark technical conversion preview card, keeping archive and restore actions immediately legible.',
    developmentApproach:
      'Built as a browser-native web application executing encoding, PXAR integrity verification, and byte-for-byte reconstruction entirely on the client side. Hardened with strict CSP frame-ancestors policy.',
    features: [
      'Converts files and folders into lossless PNG archive pages',
      '100% browser-local processing with no uploads or cloud conversion',
      'Exact byte-for-byte restoration preserving folder structure',
      'PXAR integrity verification checks built into the archive flow',
      'Interactive sample mode and built-in documentation pages',
    ],
    technologies: ['Web App', 'Client-Side Processing', 'Lossless PNG', 'HTML5', 'CSS3', 'JavaScript'],
    iframeAllowed: false,
    iframeNote: 'CSP frame-ancestors \'none\' active on live host — displaying verified screenshot capture.',
  },
  {
    id: '02',
    slug: 'truculence-studio',
    title: 'Truculence Studio',
    url: 'https://www.truculence.in/',
    displayUrl: 'truculence.in',
    category: 'Agency Website',
    status: 'DEPLOYED',
    featured: true,
    ownership: 'Independently designed, built & deployed by Achyut R M',
    thumbnail: '/images/projects/02-truculence-studio.webp',
    thumbnailAlt: 'Truculence Studio dark-mode digital marketing agency website homepage',
    shortDescription:
      'High-contrast agency website for Truculence Studio covering videography, video editing, website development, branding, and content systems across Hubli and Bangalore.',
    overview:
      'A sleek, dark-first agency web presence engineered for Truculence Studio — presenting its creative, video, branding, and web development services with sharp typographic authority.',
    objective:
      'Establish a fast, search-ready digital identity that positions a multi-disciplinary creative agency clearly for brands in Hubli, Bangalore, and across India.',
    designApproach:
      'Stark monochrome hero with oversized sans-serif headlines, minimal navigation, and an interactive light/dark theme toggle for effortless visual flexibility.',
    developmentApproach:
      'Built with structured SEO metadata, Open Graph cards, semantic navigation sections (Services, Team, Portfolio, Testimonials, Contact), and X-Frame-Options: SAMEORIGIN protection.',
    features: [
      'Dark/light theme toggle integrated directly in the header',
      'Full agency sitemap: Services, Team, Portfolio, Testimonials, Contact',
      'SEO-optimized metadata and Open Graph configuration',
      'Skip-to-main-content accessibility link',
      'Responsive typography tuned across mobile and desktop viewports',
    ],
    technologies: ['Web Development', 'HTML5', 'CSS3', 'JavaScript', 'SEO', 'Responsive UI'],
    iframeAllowed: false,
    iframeNote: 'X-Frame-Options: SAMEORIGIN active on live host — displaying verified screenshot capture.',
  },
  {
    id: '03',
    slug: 'ioweu',
    title: 'IOWEU',
    url: 'https://www.ioweu.co.in/',
    displayUrl: 'ioweu.co.in',
    category: 'Web Application',
    status: 'DEPLOYED',
    featured: true,
    ownership: 'Independently designed, built & deployed by Achyut R M',
    thumbnail: '/images/projects/03-ioweu.webp',
    thumbnailAlt: 'IOWEU free web-based group expense tracker landing page',
    shortDescription:
      'Free, web-based group expense tracker enabling friends, roommates, and travel groups to split bills, track shared costs, and settle debts in real time.',
    overview:
      'IOWEU removes the friction of forced mobile app installs by letting any group create a shared room via a unique room key, log expenses live, and view automatically computed balances.',
    objective:
      'Make shared expense splitting instantaneous from any browser — no app downloads, no complex onboarding, just clear balance calculations.',
    designApproach:
      'Focused dark interface paired with high-visibility violet action cues, clear explanatory copy, and a direct single-click launch into the expense tracking app.',
    developmentApproach:
      'Structured with clear product landing content for discoverability, Open Graph metadata, and a lightweight browser-first entry flow into real-time room tracking.',
    features: [
      'Room-based group creation using unique shareable room keys',
      'Real-time balance calculation for shared bills and settlements',
      'Works directly in any web browser with no app download required',
      'Designed for friends, roommates, and group travel scenarios',
      'Clear product overview and instant app entry CTA',
    ],
    technologies: ['Web App', 'JavaScript', 'HTML5', 'CSS3', 'Responsive UI'],
    iframeAllowed: true,
    iframeNote: 'Live host permits embedded preview — click Load Live Preview to interact directly.',
  },
  {
    id: '04',
    slug: 'credgrow',
    title: 'CredGrow',
    url: 'https://cred-grow.vercel.app/',
    displayUrl: 'cred-grow.vercel.app',
    category: 'Corporate Platform',
    status: 'LIVE V1',
    featured: false,
    ownership: 'Independently designed, built & deployed by Achyut R M',
    thumbnail: '/images/projects/04-credgrow.webp',
    thumbnailAlt: 'CredGrow sector-focused platform landing page with editorial serif typography',
    shortDescription:
      'Sector-focused corporate platform connecting capital, capability, technology, and execution across high-impact industries in India.',
    overview:
      'A crisp editorial v1 platform presenting CredGrow across dedicated routes for About, Investors, Contractors, and Contact, complete with consent controls and structured navigation.',
    objective:
      'Deliver a credible, disciplined web presence for a multi-sector organization without filler claims or cluttered corporate templates.',
    designApproach:
      'Editorial light canvas featuring bold serif display headlines, restrained teal/green accents, dramatic photography, and layered typographic watermarking.',
    developmentApproach:
      'Deployed on Vercel with multi-section routing, cookie preference management controls, skip-to-content accessibility, and SAMEORIGIN frame protection.',
    features: [
      'Dedicated flows for Investors, Contractors, and Partners',
      'Interactive cookie consent banner with granular preference controls',
      'Editorial typography paired with high-impact photography',
      'Accessible skip-to-content navigation and clear contrast hierarchy',
    ],
    technologies: ['Web Development', 'HTML5', 'CSS3', 'JavaScript', 'Vercel'],
    iframeAllowed: false,
    iframeNote: 'X-Frame-Options: SAMEORIGIN active on live host — displaying verified screenshot capture.',
  },
  {
    id: '05',
    slug: 'yuj-school-of-yoga',
    title: 'YUJ — School of Yoga',
    url: 'https://yoga-class-site.vercel.app/',
    displayUrl: 'yoga-class-site.vercel.app',
    category: 'Brand Website',
    status: 'DEPLOYED',
    featured: false,
    ownership: 'Independently designed, built & deployed by Achyut R M',
    thumbnail: '/images/projects/05-yuj-yoga.webp',
    thumbnailAlt: 'YUJ School of Yoga branded splash screen and emblem',
    shortDescription:
      'Brand website for YUJ School of Yoga in Palarivattom, Kochi showcasing Ashtanga, group lessons, meditation, family yoga, gallery, and trial class booking.',
    overview:
      'A calm, identity-led website built for a yoga school in Kochi, guiding visitors through practice programs, benefits, community gallery, testimonials, and class booking.',
    objective:
      'Translate the serene, grounded identity of an in-person yoga studio into an inviting digital experience that converts visitors into trial class bookings.',
    designApproach:
      'Deep plum and gold brand opening sequence leading into spacious editorial sections structured around trust, breath-led practice, and easy discovery.',
    developmentApproach:
      'Built and deployed on Vercel with full Open Graph metadata, local-SEO framing for Kochi/Palarivattom, and multi-section navigation covering programs through booking.',
    features: [
      'Branded animated opening identity sequence',
      'Complete studio architecture: Programs, Benefits, Gallery, Testimonials',
      'Local SEO targeting for Palarivattom, Kochi',
      'Direct trial class booking entry points',
    ],
    technologies: ['Web Development', 'HTML5', 'CSS3', 'JavaScript', 'Vercel'],
    iframeAllowed: true,
    iframeNote: 'Live host permits embedded preview — click Load Live Preview to inspect live transitions.',
  },
  {
    id: '06',
    slug: 'browser-local-ai',
    title: 'Local — Browser AI',
    url: 'https://browser-local-ai-seven.vercel.app/',
    displayUrl: 'browser-local-ai-seven.vercel.app',
    category: 'AI Application',
    status: 'DEPLOYED',
    featured: false,
    ownership: 'Independently designed, built & deployed by Achyut R M',
    thumbnail: '/images/projects/06-browser-local-ai.webp',
    thumbnailAlt: 'Local Browser AI interface showing on-device language model pipeline',
    shortDescription:
      'Private AI chat workspace designed to run language model inference directly inside the browser with zero remote AI API calls.',
    overview:
      'Local — Browser AI delivers an on-device language model interface featuring a visible four-stage pipeline (Request Routing, Model Preparation, Inference, Response Assembly) and local conversation history.',
    objective:
      'Explore private, cloud-independent AI experiences where user prompts and conversation history remain on the user\'s own machine.',
    designApproach:
      'Dark technical dashboard aesthetic with acid-green highlights, clean left-hand pipeline rail, model cache progress readout, and sharp card geometry.',
    developmentApproach:
      'Deployed on Vercel as a client-side AI interface displaying live model preparation states, cancellation controls, local cache checks, and dedicated Code Studio & Reports entry.',
    features: [
      'On-device inference architecture with no remote AI API required',
      'Four-stage pipeline tracker: Routing → Preparation → Inference → Assembly',
      'One-time local model download and cache status indicator with stop control',
      'Local conversation history for privacy by design',
      'Integrated Code Studio & Reports view',
    ],
    technologies: ['AI Application', 'Client-Side Inference', 'JavaScript', 'Web UI', 'Vercel'],
    iframeAllowed: true,
    iframeNote: 'Live host permits embedded preview — click Load Live Preview to interact directly.',
  },
  {
    id: '07',
    slug: 'munidea',
    title: 'Munidea — Model UN',
    url: 'https://muntemplate-idea2.vercel.app/',
    displayUrl: 'muntemplate-idea2.vercel.app',
    category: 'Event Platform',
    status: 'DEPLOYED',
    featured: false,
    ownership: 'Independently designed, built & deployed by Achyut R M',
    thumbnail: '/images/projects/07-munidea.webp',
    thumbnailAlt: 'Munidea Model United Nations conference landing page',
    shortDescription:
      'Editorial Model United Nations conference platform featuring committees, schedule, live countdown, secretariat, resources, dark mode, and registration.',
    overview:
      'Munidea packages an entire academic conference lifecycle into a refined, high-authority web template — from inaugural dates and venue info through delegate applications.',
    objective:
      'Create a reusable, authoritative conference website that replaces cluttered PDF brochures with a clear, navigable digital hub.',
    designApproach:
      'Warm brass-and-parchment diplomatic palette layered over full-bleed assembly photography, authoritative serif display headlines, and an optional dark mode toggle.',
    developmentApproach:
      'Deployed on Vercel with responsive navigation drawer, live countdown module, and dedicated sections for Committees, Schedule, How It Works, Secretariat, and Resources.',
    features: [
      'Full conference information architecture and registration CTAs',
      'Built-in dark mode toggle in the main navigation bar',
      'Live conference countdown timer module',
      'Dedicated sections for Committees, Schedule, Secretariat, and Resources',
    ],
    technologies: ['Web Development', 'HTML5', 'CSS3', 'JavaScript', 'Vercel'],
    iframeAllowed: true,
    iframeNote: 'Live host permits embedded preview — click Load Live Preview to interact directly.',
  },
  {
    id: '08',
    slug: 'stickr-studio',
    title: 'STICKR STUDIO',
    url: 'https://sample-webpage-for-product.vercel.app/',
    displayUrl: 'sample-webpage-for-product.vercel.app',
    category: 'Interactive Storefront',
    status: 'PROTOTYPE',
    featured: false,
    ownership: 'Independently designed, built & deployed by Achyut R M',
    thumbnail: '/images/projects/08-stickr-studio.webp',
    thumbnailAlt: 'STICKR STUDIO interactive artist sticker storefront homepage',
    shortDescription:
      'Playful interactive product storefront concept for physical artist stickers, limited drops, holographic vinyl, and custom sticker packs.',
    overview:
      'STICKR STUDIO reimagines an e-commerce landing page as an interactive digital art studio — complete with tilted sticker tiles, tactile drop badges, pack builder CTA, and audio toggle.',
    objective:
      'Push beyond standard rigid product grids by crafting a memorable, personality-heavy storefront tailored to physical collectibles and limited drops.',
    designApproach:
      'Off-white studio canvas with thick brutalist black outlines, tilted framed artwork cards, punchy pop-art category labels, and neo-brutalist pill buttons.',
    developmentApproach:
      'Built and deployed on Vercel featuring search, account, bag counter, pack-builder action, sound toggle, and interactive spatial sticker composition.',
    features: [
      'Spatial tilted sticker showcase with pop-art tag badges',
      'Storefront chrome: Search, Account, Shopping Bag counter, Sound toggle',
      'Build-a-Pack interactive storefront CTA',
      'Navigation covering Shop, New Drops, Collections, Artists, and About',
    ],
    technologies: ['Interactive UI', 'JavaScript', 'CSS3', 'HTML5', 'Vercel'],
    iframeAllowed: true,
    iframeNote: 'Live host permits embedded preview — click Load Live Preview to interact directly.',
  },
  {
    id: '09',
    slug: 'raakoos-petshop',
    title: "RaaKoo's Petshop",
    url: 'https://raakoospetshop.vercel.app/',
    displayUrl: 'raakoospetshop.vercel.app',
    category: 'Local Business',
    status: 'DEPLOYED',
    featured: false,
    ownership: 'Independently designed, built & deployed by Achyut R M',
    thumbnail: '/images/projects/09-raakoos-petshop.webp',
    thumbnailAlt: "RaaKoo's Petshop Hubballi local business website hero",
    shortDescription:
      'Local retail website for a Hubballi pet shop featuring foods, toys, aquariums, accessories, gallery, customer reviews, blog, and instant Call/WhatsApp actions.',
    overview:
      "A conversion-focused local business platform for RaaKoo's Petshop in Hubballi — giving local pet owners fast access to product categories, store directions, hours, and instant messaging.",
    objective:
      'Turn local search traffic into real store visits and inquiries through unmistakable Calls to Action and warm, trustworthy visual framing.',
    designApproach:
      'Full-bleed warm photography anchored by a floating pill navigation bar, bold hero headline, 4.8 Google Reviews badge, and floating Call/WhatsApp quick-action triggers.',
    developmentApproach:
      'Deployed on Vercel with local business metadata, skip-to-content accessibility, Open Graph preview asset, and structured sections for Products, Categories, Gallery, Reviews, and Blog.',
    features: [
      'Instant Call Now, WhatsApp, and Get Directions conversion actions',
      'Floating mobile-friendly contact quick-triggers',
      'Complete local retail layout: Products, Categories, Gallery, Reviews, Blog',
      'Google Reviews trust indicator and store timing visibility',
    ],
    technologies: ['Web Development', 'HTML5', 'CSS3', 'JavaScript', 'Local SEO', 'Vercel'],
    iframeAllowed: true,
    iframeNote: 'Live host permits embedded preview — click Load Live Preview to interact directly.',
  },
];
