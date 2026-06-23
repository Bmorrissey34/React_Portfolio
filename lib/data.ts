export type Profile = {
  name: string;
  headline: string;
  intro: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  resume: string;
};

export type ProjectLink = {
  label: string;
  href?: string;
  placeholder?: boolean;
};

export type FeaturedProject = {
  name: string;
  description: string;
  image?: string;
  imageAlt?: string;
  tech: string[];
  bullets: string[];
  links: ProjectLink[];
  repoNames: string[];
};

export const profile: Profile = {
  name: 'Brendan Morrissey',
  headline: 'Software Developer building full-stack web apps with React, Next.js, Java, and Spring Boot.',
  intro:
    'I build practical applications with React, Next.js, Firebase, Java, Spring Boot, and Python. My background combines software development, IT support, automation, and systems troubleshooting, which helps me approach projects with a builder\'s mindset and a debugger\'s patience.',
  location: 'Atlanta, GA',
  email: 'brendanmorrissey34@gmail.com',
  github: 'https://github.com/Bmorrissey34',
  linkedin: 'https://www.linkedin.com/in/brendan-morrissey-663468158/',
  resume: '/Brendan_Morrissey_Resume.pdf',
};

export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];

export const featuredProjects: FeaturedProject[] = [
  {
    name: 'GGC Maps',
    description: 'Interactive campus map and room search tool for Georgia Gwinnett College.',
    image: '/project-screenshots/ggc-maps.png',
    imageAlt: 'GGC Maps live campus map interface',
    tech: ['Next.js', 'React', 'SVG', 'JSON data', 'custom events', 'responsive UI'],
    bullets: [
      'Built searchable building and room navigation across a large campus dataset.',
      'Improved SVG map interaction, room highlighting, zoom/pan behavior, and URL-driven room selection.',
      'Designed UI components for sidebar navigation, legends, links, and mobile usability.',
    ],
    links: [
      { label: 'Live Demo', href: 'https://bmorrissey34.github.io/GGC_MAPS_TEST/' },
      { label: 'GitHub', href: 'https://github.com/Bmorrissey34/ggcmaps3' },
    ],
    repoNames: ['ggc-maps', 'ggc_maps', 'ggcmaps', 'ggcmaps3', 'GGC_MAPS_TEST', 'GGG_MapsTestRepo'],
  },
  {
    name: 'Nurture Parenting App',
    description: 'Mobile-first tracker for logging sleep, feeding, and play activity.',
    image: '/project-screenshots/nurture-parenting-app.png',
    imageAlt: 'Nurture Parenting App dashboard view',
    tech: ['Next.js', 'Firebase Auth', 'Firestore', 'Firebase Storage', 'Tailwind CSS', 'shadcn/ui'],
    bullets: [
      'Implemented authentication, database-backed activity tracking, and user-facing dashboard flows.',
      'Used Firebase services for auth, storage, and real-time app data.',
      'Built a mobile-first interface with reusable UI components and a calm visual design.',
    ],
    links: [
      { label: 'Live Demo', href: 'https://parentingapp.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/Bmorrissey34/Parenting_App' },
    ],
    repoNames: ['nurture', 'nurture-parenting-app', 'parenting-tracker', 'Parenting_App'],
  },
  {
    name: 'Wedding Website / RSVP Dashboard',
    description: 'Custom wedding website with RSVP collection, admin tools, and guest-facing event pages.',
    image: '/project-screenshots/wedding-rsvp-dashboard.png',
    imageAlt: 'Wedding website live homepage',
    tech: ['Next.js', 'React', 'Firebase', 'Firestore', 'Vercel', 'Tailwind CSS'],
    bullets: [
      'Built a production-style site with custom pages, RSVP collection, and admin-only management.',
      'Added Firebase-backed data storage and CSV export for guest tracking.',
      'Deployed with a custom domain and mobile-first guest experience.',
    ],
    links: [
      { label: 'Live Demo', href: 'https://brendanandmorgan.com/' },
      { label: 'Repo private / coming soon', placeholder: true },
    ],
    repoNames: ['wedding-website', 'wedding-rsvp', 'brendanandmorgan', 'WeddingPage'],
  },
  {
    name: 'Hotel Pricing Project',
    description: 'Hotel pricing scraper and analysis project built with Java backend tooling.',
    image: '/project-screenshots/hotel-pricing-project.png',
    imageAlt: 'Hotel Pricing Project GitHub repository page',
    tech: ['Java', 'Spring Boot', 'Selenium', 'SQLite', 'JPA', 'REST APIs'],
    bullets: [
      'Built a Spring Boot backend to collect and analyze hotel pricing data.',
      'Used Selenium automation for scraping and SQLite/JPA for local persistence.',
      'Exposed data through a REST-style backend structure for analysis.',
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/wilhelmmxd/HotelPricingProject' }],
    repoNames: ['hotel-pricing', 'hotel-pricing-project', 'hotel-scraper', 'hotelpricing', 'pricing-scraper', 'HotelPricingProject'],
  },
  {
    name: 'Raspberry Pi Pet Companion Robot',
    description: 'Hardware and software prototype using Raspberry Pi, camera input, obstacle detection, and remote control.',
    image: '/project-screenshots/pet-companion.png',
    imageAlt: 'Raspberry Pi Pet Companion Robot GitHub repository page',
    tech: ['Raspberry Pi', 'Python', 'camera module', 'ultrasonic sensor', 'Tailscale', 'LLM experimentation'],
    bullets: [
      'Combined hardware control, camera input, and distance sensing in a pet-companion robot prototype.',
      'Implemented manual drive and obstacle-avoidance behavior.',
      'Explored local AI-assisted vision workflows and remote access.',
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/Bmorrissey34/Pet-Companion' }],
    repoNames: ['pet-companion-robot', 'raspberry-pi-pet-robot', 'pet-robot', 'Pet-Companion'],
  },
  {
    name: 'Java Text Adventure Game',
    description: 'Object-oriented Java text adventure game with save and load functionality.',
    image: '/project-screenshots/java-text-adventure.png',
    imageAlt: 'Java Text Adventure Game GitHub repository page',
    tech: ['Java', 'OOP', 'MVC-style structure', 'file persistence'],
    bullets: [
      'Built gameplay systems for rooms, items, puzzles, monsters, and player state.',
      'Implemented save, load, and continue-game functionality.',
      'Practiced object-oriented design, class responsibility, and state management.',
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/Bmorrissey34/TeamJusticeLeague_Spring2025' }],
    repoNames: ['java-text-adventure', 'text-adventure-game', 'java-adventure-game', 'TeamJusticeLeague_Spring2025'],
  },
];

export const excludedRepos = [
  'repo-name-1',
  'repo-name-2',
];

export const experience = [
  {
    title: 'IT Lab Assistant',
    organization: 'Georgia Gwinnett College Digital Media Lab',
    bullets: [
      'Supported faculty, students, lab equipment, and digital media systems in a production academic environment.',
      'Helped maintain and document large equipment inventories across campus technology spaces.',
      'Troubleshot hardware, software, network, projector, and workstation issues.',
      'Used PowerShell and AI-assisted scripting to document device information, installed applications, versions, IP addresses, and asset details.',
    ],
  },
  {
    title: 'AI Trainer / Software Development Projects',
    organization: 'Outlier',
    bullets: [
      'Completed a handful of software-development-focused AI training projects.',
      'Reviewed and improved AI-assisted coding responses for focused programming tasks.',
      'Built practical judgment around when AI tools are useful and when manual debugging or implementation is needed.',
    ],
  },
  {
    title: 'Technology Consultant',
    organization: 'Morrissey & Morrissey Inc.',
    bullets: [
      'Provided technical support and troubleshooting for small business and personal technology needs.',
      'Helped diagnose software, hardware, and workflow issues.',
      'Communicated technical fixes clearly to non-technical users.',
    ],
  },
];

export const skills = {
  Frontend: ['React', 'Next.js', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS', 'shadcn/ui'],
  Backend: ['Java', 'Spring Boot', 'Node.js', 'Express', 'REST APIs'],
  Databases: ['Firebase', 'Firestore', 'MongoDB', 'SQLite', 'SQL'],
  Tools: ['Git', 'GitHub', 'GitHub Actions', 'Vercel', 'Firebase CLI', 'Selenium', 'PowerShell', 'VS Code'],
  Other: ['AI-assisted development', 'debugging', 'IT support', 'automation', 'hardware and software integration'],
};

export const resumeHighlights = [
  'B.S. Information Technology, Software Development concentration at Georgia Gwinnett College.',
  'Hands-on project work across React, Next.js, Firebase, Java, Spring Boot, Python, and automation.',
  'Practical IT support background with troubleshooting, documentation, and systems experience.',
];
