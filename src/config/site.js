/**
 * Single source of truth for all portfolio content.
 * Edit this file to update personal info, links, projects, and more.
 * Nothing else in the codebase contains personal data.
 */

export const assetUrl = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export const profile = {
  name: 'Dhouha Khaldi',
  initials: 'DK',
  location: 'Tunisia',
  email: 'douhakhaldi0@gmail.com',
  github: 'https://github.com/dou2004',
  linkedin: 'https://www.linkedin.com/in/dhouha-khaldi-1a959330a',
  // Put your real CV at public/cv/Dhouha_Khaldi_CV.pdf (replace the placeholder).
  cvPath: 'cv/Dhouha_Khaldi_CV.pdf',
  // Photo in public/. Set to null to hide it.
  photo: 'photo.jpg',
  headline:
    "Master's Student in Network & Systems Security | Full-Stack Developer | Aspiring Cybersecurity & DevOps Engineer",
  intro:
    "I build full-stack web applications and I'm growing into cybersecurity and DevOps. I recently graduated in Software Engineering and Information Systems, and I'm now studying network and systems security.",
  availability: 'Open to internships and collaborations',
};

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const roles = [
  'Full-Stack Developer',
  'Cybersecurity Enthusiast',
  'DevOps Learner',
  'Software Engineering Graduate',
];

// Rows shown in the hero terminal card. Facts only.
export const terminal = [
  { key: 'name', value: 'Dhouha Khaldi' },
  { key: 'location', value: 'Tunisia' },
  { key: 'studying', value: 'Network & Systems Security (M1)' },
  { key: 'builds', value: 'Full-stack web apps' },
  { key: 'languages', value: 'French (primary), English' },
  { key: 'status', value: 'Open to internships and collaborations' },
];

export const about = {
  paragraphs: [
    "I'm a Software Engineering and Information Systems graduate from the Faculty of Sciences of Gabès (FSG), Tunisia. I'm now in the first year of a Professional Master's in Network and Information Systems Security.",
    'I enjoy developing useful applications, solving technical problems, and learning new technologies, especially where software development meets cybersecurity.',
    "I work primarily in French and can collaborate in English. I'm open to internships, collaborations, and professional opportunities.",
  ],
  academic:
    "Bachelor's in Software Engineering and Information Systems (FSG, 2023–2026), followed by a Professional Master's (M1) in Network & Information Systems Security (2026–present).",
  interests: [
    'Software Engineering',
    'Full-Stack Web Development',
    'Cybersecurity',
    'Network and Systems Administration',
    'DevOps and DevSecOps',
    'Cloud Computing',
    'Artificial Intelligence',
  ],
};

export const education = [
  {
    title: "Master's Degree, Network & Information Systems Security",
    level: "Professional Master's (M1)",
    institution: 'Tunisia',
    period: '2026–Present',
    current: true,
  },
  {
    title: "Bachelor's Degree, Software Engineering and Information Systems",
    level: null,
    institution: 'Faculty of Sciences of Gabès (FSG), Tunisia',
    period: '2023–2026',
  },
  {
    title: 'Baccalaureate, Experimental Sciences',
    level: null,
    institution: 'Lycée Ibn Rochd, Kébili, Tunisia',
    period: '2023',
    note: 'Mention Bien',
  },
];

export const skills = {
  groups: [
    {
      title: 'Programming languages',
      icon: 'code',
      items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Java', 'Python'],
    },
    {
      title: 'Frameworks and libraries',
      icon: 'layers',
      items: ['React', 'Node.js', 'Express.js', 'Sequelize'],
    },
    {
      title: 'Databases',
      icon: 'database',
      items: ['PostgreSQL', 'MySQL'],
    },
    {
      title: 'Tools and technologies',
      icon: 'wrench',
      items: ['Git', 'GitHub', 'Docker', 'Linux', 'REST APIs', 'JWT'],
    },
  ],
  learning: [
    'Cybersecurity',
    'DevOps',
    'DevSecOps',
    'Docker',
    'Linux administration',
    'Cloud Computing',
    'Network Security',
  ],
};

/**
 * Projects. To update a link, change `repoUrl`. Add `demoUrl` only when a real demo exists
 * (the Live Demo button is hidden otherwise). Add `image` (e.g. assetUrl('projects/acadfolio.png'),
 * file in public/projects/) to replace the placeholder preview.
 * `repoUrl` currently points to the GitHub profile for projects without a confirmed repository URL.
 */
export const projects = [
  {
    id: 'acadfolio',
    title: 'AcadFolio',
    subtitle: 'Academic Portfolio Platform',
    icon: 'graduation',
    description:
      'A web-based portfolio management platform designed for teacher-researchers.',
    tech: [
      'React 19',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Sequelize',
      'JWT Authentication',
    ],
    features: [
      'Academic profile management',
      'Publications and research activities',
      'ORCID integration',
      'AI-powered chatbot using RAG',
      'Automatic CV generation',
      'Multilingual interface (French and English)',
      'Role-based access control',
    ],
    repoUrl: 'https://github.com/dou2004',
    demoUrl: null,
    image: null,
  },
  {
    id: 'uniticket',
    title: 'UniTicket',
    subtitle: 'University Restaurant Ticketing Platform',
    icon: 'ticket',
    description: 'A JEE-based university restaurant ticketing application.',
    tech: ['Java', 'JEE', 'Servlets', 'JDBC', 'MySQL', 'QR Code'],
    features: [
      'Digital restaurant tickets',
      'QR code generation and scanning',
      'User authentication',
      'Ticket management',
      'Restaurant management',
      'Wallet functionality',
    ],
    repoUrl: 'https://github.com/dou2004/JEE_projet',
    demoUrl: null,
    image: null,
  },
  {
    id: 'eco-fashion',
    title: 'Eco-Fashion Platform',
    subtitle: 'Sustainable fashion web app',
    icon: 'leaf',
    description: 'A web application focused on sustainable fashion.',
    tech: ['TypeScript'],
    features: [],
    repoUrl: 'https://github.com/dou2004',
    demoUrl: null,
    image: null,
  },
  {
    id: 'retro-rift',
    title: 'Retro-Rift',
    subtitle: 'Retro-inspired interactive web project',
    icon: 'gamepad',
    description: 'A retro-inspired web project exploring interactive design.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    features: [],
    repoUrl: 'https://github.com/dou2004',
    demoUrl: null,
    image: null,
  },
];

export const experience = [
  {
    role: 'Full-Stack Development Internship',
    company: 'Wave Inpulse',
    location: 'Kébili, Tunisia',
    period: 'August 2026',
    duration: 'One month',
    summary: 'Worked on a web-based sales management application.',
    tech: ['React', 'Vite', 'Node.js', 'Express.js', 'PostgreSQL'],
  },
];

export const learning = {
  items: [
    { title: 'Cybersecurity', icon: 'shield', text: "Studied through my Master's in Network & Information Systems Security." },
    { title: 'DevOps', icon: 'workflow', text: 'Understanding how software is built, shipped, and run.' },
    { title: 'Linux', icon: 'terminal', text: 'Linux administration and the command line.' },
    { title: 'Docker', icon: 'container', text: 'Packaging applications into containers.' },
    { title: 'Cloud Computing', icon: 'cloud', text: 'Core concepts of running applications in the cloud.' },
  ],
  also: ['DevSecOps', 'Network Security'],
};
