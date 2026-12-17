export type SectionId =
  | 'home'
  | 'about'
  | 'education'
  | 'skills'
  | 'projects'
  | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
  href: string;
}

export interface HeroMetric {
  value: string;
  label: string;
  detail: string;
}

export interface EducationEntry {
  id: string;
  period: string;
  degree: string;
  institution: string;
  location: string;
  score: string;
  summary: string;
  coursework: string[];
}

export type SkillGroupCategory = 'All' | 'Frontend' | 'Tools & Workflow';

export interface SkillItem {
  name: string;
  level: number;
  summary: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  category: Exclude<SkillGroupCategory, 'All'>;
  description: string;
  items: SkillItem[];
}

export type ProjectCategory =
  | 'All'
  | 'Layout Systems'
  | 'Web Apps'
  | 'UI Engineering';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  role: string;
  summary: string;
  challenge: string;
  solution: string;
  outcome: string;
  stack: string[];
  imagePath: string;
  imageAlt: string;
  featured: boolean;
  repoLabel: string;
  liveUrl: string;
}

export const PROFILE = {
  name: 'Rohan Deshmukh',
  role: 'Frontend Developer & UI Engineer',
  location: 'Pune, India',
  availability: 'Available for Frontend & Design Engineering Roles',
  email: 'rohan.deshmukh@webcraft.dev',
  githubHandle: 'github.com/rohandeshmukh',
  linkedinHandle: 'linkedin.com/in/rohandeshmukh',
  heroImage: '/src/assets/images/hero_developer_portrait_1797487817419.jpg',
  heroImageAlt: 'Portrait of Rohan Deshmukh at a minimalist studio desk with laptop',
  aboutImage: '/src/assets/images/about_vscode_workspace_1797487816940.jpg',
  aboutImageAlt: 'Minimalist concrete desk setup running HTML5 and CSS3 code in VS Code',
};

export const NAV_LINKS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
];

export const ALL_SECTION_LINKS: NavItem[] = [
  ...NAV_LINKS,
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const HERO_METRICS: HeroMetric[] = [
  {
    value: '18+',
    label: 'Responsive Web Builds',
    detail: 'Desktop-to-mobile CSS Grid & Flexbox systems',
  },
  {
    value: '99 / 100',
    label: 'Lighthouse Performance',
    detail: 'Audited in Google Chrome DevTools',
  },
  {
    value: '100%',
    label: 'Semantic HTML5',
    detail: 'Accessible landmarks, forms & keyboard nav',
  },
  {
    value: '3+ Yrs',
    label: 'Frontend Craft',
    detail: 'Built in VS Code with modular CSS3 architecture',
  },
];

export const WORKFLOW_HIGHLIGHTS = [
  {
    label: 'Markup Standard',
    value: 'Semantic HTML5 landmarks, accessible forms, and clean DOM hierarchy',
  },
  {
    label: 'Layout Architecture',
    value: 'CSS3 Flexbox for linear alignment and CSS Grid for multi-track responsiveness',
  },
  {
    label: 'Primary Toolchain',
    value: 'Visual Studio Code with Emmet/Prettier and Google Chrome DevTools auditing',
  },
  {
    label: 'Quality Baseline',
    value: 'WCAG AA contrast compliance, zero horizontal overflow across 320px–1440px',
  },
];

export const EDUCATION_ENTRIES: EducationEntry[] = [
  {
    id: 'btech-cs',
    period: '2020 – 2024',
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Pune Institute of Computer Technology',
    location: 'Pune, Maharashtra',
    score: 'CGPA 9.12 / 10.0',
    summary:
      'Focused on human-computer interaction, web architecture, data structures, and software engineering.',
    coursework: [
      'Web Technologies',
      'Human-Computer Interaction',
      'Software Architecture',
      'Database Systems',
    ],
  },
  {
    id: 'web-standards-cert',
    period: '2023',
    degree: 'Modern Responsive Web Design & CSS Architecture',
    institution: 'Frontend Engineering Track',
    location: 'Online · Honors Distinction',
    score: '98% Assessment',
    summary:
      'Completed intensive projects covering CSS Grid subgrid patterns, Flexbox fluid layouts, and WAI-ARIA accessibility.',
    coursework: [
      'Semantic HTML5',
      'CSS Grid & Flexbox',
      'Chrome DevTools Profiling',
      'Accessible Forms',
    ],
  },
  {
    id: 'hsc-science',
    period: '2018 – 2020',
    degree: 'Higher Secondary Certificate (Science & CS)',
    institution: 'Fergusson Junior College',
    location: 'Pune, Maharashtra',
    score: '94.6% Aggregate',
    summary:
      'Built early web prototypes in HTML and CSS while leading the college student web committee.',
    coursework: [
      'Computer Science',
      'Applied Mathematics',
      'Technical Drawing',
      'Physics',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'markup-layout',
    title: 'HTML5 & Semantic Structure',
    category: 'Frontend',
    description:
      'Clean document outlines, accessible ARIA patterns, native form validation, and SEO-ready metadata.',
    items: [
      {
        name: 'HTML5 Semantic Landmarks',
        level: 96,
        summary: 'Header, nav, main, article, section, footer structure',
      },
      {
        name: 'Accessible Forms & Inputs',
        level: 92,
        summary: 'Label association, keyboard focus, constraint validation',
      },
      {
        name: 'Responsive Media & SVG',
        level: 90,
        summary: 'Picture srcset, crisp inline vector graphics',
      },
    ],
  },
  {
    id: 'css3-responsive',
    title: 'CSS3, Flexbox & Grid Systems',
    category: 'Frontend',
    description:
      'Fluid multi-viewport layouts engineered with modern CSS custom properties, Flexbox, and CSS Grid.',
    items: [
      {
        name: 'CSS3 Grid & Bento Layouts',
        level: 95,
        summary: 'Explicit tracks, minmax(), auto-fit, responsive spans',
      },
      {
        name: 'CSS3 Flexbox Architecture',
        level: 96,
        summary: 'Navigation bars, card alignment, wrapping flows',
      },
      {
        name: 'Responsive Media Queries & Tokens',
        level: 93,
        summary: 'Mobile-first breakpoints, clamp() typography, variables',
      },
    ],
  },
  {
    id: 'ui-interactivity',
    title: 'JavaScript & Component Engineering',
    category: 'Frontend',
    description:
      'Interactive client-side state, DOM manipulation, TypeScript safety, and modular React interfaces.',
    items: [
      {
        name: 'TypeScript & Modern ES6+',
        level: 89,
        summary: 'Typed interfaces, pure filtering, validation utilities',
      },
      {
        name: 'React & Modular UI',
        level: 90,
        summary: 'Composable hooks, accessible modals, state management',
      },
      {
        name: 'Tailwind CSS v4',
        level: 92,
        summary: 'Design-token utility composition and rapid styling',
      },
    ],
  },
  {
    id: 'tools-workflow',
    title: 'VS Code, Chrome DevTools & Git',
    category: 'Tools & Workflow',
    description:
      'Daily development, responsive device emulation, layout inspection, and performance profiling.',
    items: [
      {
        name: 'Visual Studio Code',
        level: 95,
        summary: 'Emmet snippets, multi-cursor editing, ESLint & Prettier',
      },
      {
        name: 'Google Chrome DevTools',
        level: 94,
        summary: 'Grid/Flexbox overlay inspector, Lighthouse, responsive mode',
      },
      {
        name: 'Git & GitHub Workflow',
        level: 88,
        summary: 'Branching, clean commit history, static deployments',
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'architectural-monograph',
    title: 'Architectural Forms Monograph',
    category: 'Layout Systems',
    year: '2026',
    role: 'Lead UI & CSS Grid Architect',
    summary:
      'A multi-column editorial web publication built around strict 12-track CSS Grid proportions, fluid clamp() typography, and high-contrast photography frames.',
    challenge:
      'Editorial layouts often break between tablet and wide desktop screens, causing orphaned headlines and uneven image heights.',
    solution:
      'Designed an explicit 12-column CSS Grid with subgrid-aligned captions and Flexbox article headers verified across 390px, 768px, and 1440px viewports in Chrome DevTools.',
    outcome: '100/100 Accessibility & Best Practices in Chrome Lighthouse with zero layout shift.',
    stack: ['HTML5', 'CSS3 Grid', 'Flexbox', 'VS Code', 'Chrome DevTools'],
    imagePath: '/src/assets/images/project_editorial_grid_1797487818439.jpg',
    imageAlt: 'Studio monitor displaying the Architectural Forms responsive CSS Grid layout',
    featured: true,
    repoLabel: 'github.com/rohandeshmukh/architectural-monograph',
    liveUrl: '#projects',
  },
  {
    id: 'finlytics-console',
    title: 'Finlytics Portfolio Console',
    category: 'Web Apps',
    year: '2026',
    role: 'Frontend Engineer',
    summary:
      'Responsive financial analytics interface pairing tabular monospace figures with adaptive Flexbox summary bars and a 2-tier metric grid.',
    challenge:
      'Dense financial tables and KPI cards frequently trigger horizontal scrollbars on 390px mobile viewports.',
    solution:
      'Built responsive CSS Grid breakpoints that reflow 3-up KPI strips into stacked Flexbox rows with clean tabular numeral alignment.',
    outcome: 'Reduced mobile horizontal overflow to 0px and improved scan speed in usability reviews.',
    stack: ['HTML5', 'CSS3 Flexbox', 'CSS Grid', 'TypeScript', 'Tabular Numerals'],
    imagePath: '/src/assets/images/project_analytics_console_1797487818889.jpg',
    imageAlt: 'Tablet displaying the Finlytics responsive financial analytics dashboard',
    featured: false,
    repoLabel: 'github.com/rohandeshmukh/finlytics-console',
    liveUrl: '#projects',
  },
  {
    id: 'lumina-lighting',
    title: 'Lumina Architectural Lighting',
    category: 'UI Engineering',
    year: '2025',
    role: 'Frontend Developer',
    summary:
      'Minimalist product catalog storefront featuring a responsive 2-by-2 showcase grid, crisp cobalt CTAs, and keyboard-accessible product quick-views.',
    challenge:
      'Maintaining uniform card heights when product descriptions vary in length across desktop and tablet grids.',
    solution:
      'Combined CSS Grid equal-height tracks with internal Flexbox column distribution (`margin-top: auto` on action rows) for razor-sharp alignment.',
    outcome: '99/100 Performance score with sub-second First Contentful Paint.',
    stack: ['HTML5', 'CSS3', 'Flexbox', 'Responsive Grid', 'WCAG AA'],
    imagePath: '/src/assets/images/project_architectural_commerce_1797487819521.jpg',
    imageAlt: 'Desktop display showcasing the Lumina architectural lighting storefront grid',
    featured: false,
    repoLabel: 'github.com/rohandeshmukh/lumina-storefront',
    liveUrl: '#projects',
  },
  {
    id: 'climate-watch-atlas',
    title: 'Climate Watch Telemetry Atlas',
    category: 'Web Apps',
    year: '2025',
    role: 'UI & Responsive Systems Developer',
    summary:
      'Cross-device atmospheric monitoring interface crafted to scale seamlessly from desktop widescreen dashboards down to single-column mobile cards.',
    challenge:
      'Synchronizing multi-panel weather charts and regional breakdowns across both laptop and smartphone aspect ratios.',
    solution:
      'Engineered modular CSS Grid template areas alongside Flexbox stat strips tested side-by-side in Google Chrome Device Mode.',
    outcome: 'Verified responsive parity across 6 viewport breakpoints from 375px to 1440px.',
    stack: ['HTML5', 'CSS3 Grid', 'Media Queries', 'Chrome DevTools', 'VS Code'],
    imagePath: '/src/assets/images/project_climate_atlas_1797487819646.jpg',
    imageAlt: 'Laptop and smartphone side by side running the responsive Climate Watch interface',
    featured: false,
    repoLabel: 'github.com/rohandeshmukh/climate-watch-atlas',
    liveUrl: '#projects',
  },
];
