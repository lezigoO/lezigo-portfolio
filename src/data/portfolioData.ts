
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
    id: 'northstar-business',
    title: 'Northstar Business Website',
    category: 'Business Website',
    type: 'Concept Demo',
    description:
      'A modern business website demo showcasing professional brand presentation, service sections and customer-focused calls to action.',
    fullDescription:
      'Northstar is a conceptual business website demonstration built with a polished visual layout, responsive sections and clear business messaging. It demonstrates modern frontend development and professional website presentation.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    liveUrl: 'https://northstar-business-website-demo-c66p.netlify.app/',
    githubUrl: 'https://github.com/lezigoO/northstar-business-website-demo',
    accent: 'from-emerald-500 to-teal-600',
    mockupType: 'business',
  },
  {
    id: 'orbit-landing',
    title: 'Orbit Landing Page',
    category: 'Landing Page',
    type: 'Concept Demo',
    description:
      'A creative landing page demonstration featuring modern visual hierarchy, responsive layouts and polished interactions.',
    fullDescription:
      'Orbit is a creative landing page demo developed using React, TypeScript and Vite. It showcases a modern interface, clean content structure and responsive frontend implementation.',
    techStack: ['React', 'TypeScript', 'Vite', 'CSS'],
    liveUrl: 'https://orbit-landing-page-demo-qra0.netlify.app/',
    githubUrl: 'https://github.com/lezigoO/orbit-landing-page-demo',
    accent: 'from-orange-500 to-rose-600',
    mockupType: 'personal',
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
    accent: 'from-blue-600 to-cyan-500',
    mockupType: 'ecommerce',
  },
  {
    id: 'saas-dashboard',
    title: 'PULSE SaaS Dashboard',
    category: 'SaaS Dashboard',
    type: 'Concept Demo',
    description:
      'A modern SaaS dashboard concept featuring analytics, workspace navigation, performance metrics and interactive interface components.',
    fullDescription:
      'PULSE is a SaaS dashboard frontend demonstration built to showcase modern application UI development. It features a structured dashboard layout, data visualization, navigation and reusable interface components.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Recharts'],
    githubUrl: 'https://github.com/lezigoO/pulse-saas-dashboard',
    accent: 'from-slate-800 to-blue-600',
    mockupType: 'saas',
  },
  {
    id: 'personal-brand',
    title: 'Alex Morgan Personal Brand Portfolio',
    category: 'Personal Portfolio',
    type: 'Concept Demo',
    description:
      'A premium personal brand portfolio concept featuring elegant typography, professional storytelling and a refined responsive layout.',
    fullDescription:
      'Alex Morgan is a fictional personal brand portfolio demonstration created to showcase professional portfolio design, responsive frontend development and modern visual storytelling.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    liveUrl: 'https://alex-morgan-personal-brand.netlify.app/',
    githubUrl: 'https://github.com/lezigoO/alex-morgan-personal-brand',
    accent: 'from-pink-500 to-rose-600',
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
