
export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon:
    | 'Building2'
    | 'UserSquare2'
    | 'LayoutTemplate'
    | 'ShoppingBag'
    | 'Smartphone'
    | 'RefreshCw'
    | 'Code2'
    | 'Wrench';
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  type: 'Live Project' | 'Concept Demo';
  description: string;
  fullDescription: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  accent: string;
  mockupType: 'lezigov' | 'business' | 'ecommerce' | 'saas' | 'personal';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'business-websites',
    title: 'Business Website Development',
    description:
      'Strategic, fast-loading websites crafted to communicate your value clearly and convert visitors into inquiries.',
    icon: 'Building2',
  },
  {
    id: 'portfolio-websites',
    title: 'Portfolio Website Development',
    description:
      'Editorial personal and studio portfolios designed to showcase your work with confidence and strong visual storytelling.',
    icon: 'UserSquare2',
  },
  {
    id: 'landing-pages',
    title: 'Landing Page Design',
    description:
      'Focused, high-impact campaign and product landing pages built around clarity, hierarchy, and smooth user flow.',
    icon: 'LayoutTemplate',
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Website Development',
    description:
      'Modern online store experiences with intuitive product discovery, clean merchandising, and frictionless checkout flows.',
    icon: 'ShoppingBag',
  },
  {
    id: 'responsive-design',
    title: 'Responsive Website Design',
    description:
      'Adaptive layouts engineered to look crisp and perform smoothly across mobile phones, tablets, laptops, and large displays.',
    icon: 'Smartphone',
  },
  {
    id: 'redesign',
    title: 'Website Redesign & Modernization',
    description:
      'Transform outdated websites into modern, accessible, and visually refined digital experiences aligned with current standards.',
    icon: 'RefreshCw',
  },
  {
    id: 'web-apps',
    title: 'Web Application Development',
    description:
      'Interactive React and TypeScript web applications structured for maintainability, speed, and intuitive user workflows.',
    icon: 'Code2',
  },
  {
    id: 'maintenance',
    title: 'Website Maintenance & Improvements',
    description:
      'Ongoing UI refinements, performance tuning, responsive fixes, and feature updates to keep your site dependable.',
    icon: 'Wrench',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'lezigov',
    title: 'LeziGov',
    category: 'EdTech Platform',
    type: 'Live Project',
    description:
      'A government exam preparation platform offering structured study resources, topic-wise learning and mock tests for competitive exam aspirants.',
    fullDescription:
      'LeziGov is a live government examination preparation platform built to make learning resources easier to access and use. It brings together organized exam categories, subjects, topics, study materials, mock tests and educational updates in a responsive learning experience. The platform also includes an administration system for managing educational content.',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    liveUrl: 'https://lezigov.com/',
    githubUrl: 'https://github.com/leziRajan/NewLeziGov',
    accent: 'from-violet-600 to-indigo-600',
    mockupType: 'lezigov',
  },
  {
    id: 'creative-business',
    title: 'Creative Business Website',
    category: 'Business Website',
    type: 'Concept Demo',
    description:
      'A polished conceptual business website demonstration showcasing editorial typography, service positioning, and lead capture.',
    fullDescription:
      'This conceptual demonstration illustrates how a modern service-oriented business can present its brand story, core capabilities, and clear calls to action inside a bright, structured layout.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    accent: 'from-purple-600 to-fuchsia-600',
    mockupType: 'business',
  },
  {
    id: 'premium-ecommerce',
    title: 'Premium E-commerce Website',
    category: 'E-commerce',
    type: 'Concept Demo',
    description:
      'A fictional online storefront demonstration designed around product storytelling, visual hierarchy, and clean browsing.',
    fullDescription:
      'A conceptual e-commerce storefront emphasizing generous whitespace, crisp product cards, interactive category filtering, and a streamlined cart drawer experience.',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    accent: 'from-indigo-600 to-purple-600',
    mockupType: 'ecommerce',
  },
  {
    id: 'saas-dashboard',
    title: 'SaaS Dashboard',
    category: 'Web Application',
    type: 'Concept Demo',
    description:
      'A sophisticated software dashboard demonstration featuring clean data visualization, workspace navigation, and quick actions.',
    fullDescription:
      'A conceptual product interface demonstrating scalable sidebar navigation, metric summaries, activity feeds, and high-contrast light-mode data cards designed for readability.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    accent: 'from-violet-700 to-purple-500',
    mockupType: 'saas',
  },
  {
    id: 'personal-brand',
    title: 'Personal Brand Website',
    category: 'Portfolio & Branding',
    type: 'Concept Demo',
    description:
      'A premium personal branding website demonstration focused on editorial presence, speaking highlights, and direct inquiry.',
    fullDescription:
      'A conceptual personal brand layout crafted for independent founders, consultants, and creators who want a memorable, authoritative web presence.',
    techStack: ['React', 'Tailwind CSS', 'Framer Motion'],
    accent: 'from-fuchsia-600 to-violet-600',
    mockupType: 'personal',
  },
];

export const TECHNOLOGIES: string[] = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'TypeScript',
  'React',
  'Next.js',
  'Tailwind CSS',
  'Node.js',
  'Supabase',
  'Git & GitHub',
  'Responsive Web Design',
  'UI/UX Design',
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery',
    description: 'Understand the business and project requirements.',
  },
  {
    number: '02',
    title: 'Strategy',
    description: 'Plan the structure and user experience.',
  },
  {
    number: '03',
    title: 'Design',
    description: 'Create a polished visual direction.',
  },
  {
    number: '04',
    title: 'Development',
    description: 'Build a responsive and functional website.',
  },
  {
    number: '05',
    title: 'Testing',
    description: 'Check functionality, responsiveness and usability.',
  },
  {
    number: '06',
    title: 'Delivery',
    description: 'Prepare the completed project for handover.',
  },
];
