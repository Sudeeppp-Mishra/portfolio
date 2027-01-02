/**
 * portfolioData.js
 * Single source of truth for all portfolio content.
 * Used by both graphical apps and the terminal.
 */

export const OS_VERSION = '2.0';

export const SITE_CONFIG = {
  version: OS_VERSION,
  osVersion: `v${OS_VERSION}`,
  build: '2026.10-LTS',
  email: 'contact.sudeepm@gmail.com',
  github: 'https://github.com/Sudeeppp-Mishra',
  linkedin: 'https://linkedin.com/in/sudeeppp-mishra',
  instagram: 'https://instagram.com/sudeep.mishra_',
  location: 'Kathmandu, Nepal',
};

export const ABOUT_TEXT = `I've always been curious about how things actually work beneath the surface. That curiosity naturally led me toward computer engineering, where every system hides another layer waiting to be understood.

I enjoy building projects from scratch, breaking problems down, and learning through iteration rather than theory alone. Outside of academics, I spend time experimenting with code, tools, and ideas that help me think and build better.

Right now I'm focused on growing as a developer — improving my fundamentals, exploring systems, and learning how to turn ideas into something real and usable.`;

export const HERO_INTRO = `I like understanding how software works under the hood and turning ideas into working systems. I spend most of my time building projects, experimenting with code, and improving how I think about software design.`;

export const PROJECTS = [
  {
    id: 'marswalk-astro-nah',
    title: 'Marswalk',
    subtitle: 'NASA Space Apps Challenge 2026 · Team Astro-nah (Solo Project)',
    description:
      'A Mars surface navigation prototype focused on the Jezero Crater region, created for the NASA Space Apps Challenge 2026 (Interplanetary Survival Guide – Martian Map) to explore terrain-aware navigation using NASA orbital datasets.',
    highlights: [
      'Mars terrain visualization using CTX imagery & CTX Digital Elevation Models',
      'USGS geological maps with terrain elevation and slope analysis',
      'A* pathfinding for hazard-aware route planning',
      'Scientific destinations and navigation points across Jezero Crater',
    ],
    image: '/images/MarsWalk.png',
    tech: ['React', 'Vite', 'Leaflet', 'Python', 'FastAPI', 'NumPy', 'Rasterio'],
    githubUrl: 'https://github.com/Sudeeppp-Mishra/marswalk',
    liveUrl: 'https://astro-marswalk.vercel.app/',
  },
  {
    id: 'tracegov',
    title: 'TraceGov',
    subtitle: 'Government Document Tracking & Management Platform',
    description:
      'A government document tracking and management platform designed to improve transparency and accountability in document movement across government offices in Nepal, tested with 200 synthetic records.',
    highlights: [
      'Hash-chained document movement logs for tamper-evident tracking',
      'Role-Based Access Control (RBAC) across office workflows',
      'OCR-based document processing supporting English and Devanagari',
      'QR-based Darta-Chalani tracking and processing/waiting-time estimation',
    ],
    image: '/images/TraceGov.png',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'FastAPI', 'Python', 'EasyOCR'],
    githubUrl: 'https://github.com/Sudeeppp-Mishra/TraceGov',
    liveUrl: null,
  },
  {
    id: 'leaflens',
    title: 'LeafLens',
    description:
      'AI-powered desktop application that detects plant leaf diseases from images using a deep learning model and provides treatment recommendations with audio feedback.',
    image: '/images/LeafLens.jpeg',
    tech: ['Python', 'PyTorch', 'ResNet18', 'PySide6', 'OpenCV', 'NumPy', 'PIL', 'pyttsx3'],
    githubUrl: 'https://github.com/Sudeeppp-Mishra/LeafLens',
    liveUrl: null,
  },
  {
    id: 'todo-list',
    title: 'Minimal To-Do List',
    description:
      'A lightweight desktop task management application built with Java Swing that allows users to organize daily tasks through a clean and distraction-free interface.',
    image: '/images/ToDoList.jpeg',
    tech: ['Java', 'Java Swing'],
    githubUrl: 'https://github.com/Sudeeppp-Mishra/TinyTasks.java',
    liveUrl: null,
  },
  {
    id: 'weather-app',
    title: 'Weather App',
    description:
      'Desktop weather application that fetches real-time weather data using the OpenWeatherMap API and presents it through a clean, user-friendly GUI with city search functionality.',
    image: '/images/Weather.jpeg',
    tech: ['Python', 'PyQt5', 'OpenWeatherMap API', 'python-dotenv'],
    githubUrl: 'https://github.com/Sudeeppp-Mishra/pyWeatherProject',
    liveUrl: null,
  },
  {
    id: 'retro-os-portfolio',
    title: 'Sudeep Portfolio',
    subtitle: 'Retro Workstation Desktop & Unix Terminal Portfolio',
    description:
      'An interactive 70s/80s retro desktop OS portfolio built with React and Vite, featuring a multi-window desktop environment, BIOS POST boot sequence, interactive Unix-style terminal, and custom SVG workstation art.',
    highlights: [
      'Draggable, minimizable, and maximizable window manager with dock shelf and z-index focus',
      'Standby lock screen, BIOS POST boot animation, CRT scanline toggle, and macOS-style clock sidebar',
      'Built-in Unix terminal emulator backed by a virtual file system (FILE_SYSTEM)',
      'Interactive A4 resume viewer with clickable link overlays, certificate lightboxes, and Formspree mail composer',
    ],
    image: '/images/RetroOSPortfolio.png',
    tech: ['React', 'Vite', 'Framer Motion', 'React Router', 'CSS3', 'SVG'],
    githubUrl: 'https://github.com/Sudeeppp-Mishra/portfolio',
    liveUrl: 'https://mishra-sudeep.com.np/',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    label: 'Languages',
    skills: ['JavaScript', 'Python', 'C/C++', 'Java'],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    skills: ['HTML', 'CSS', 'React'],
  },
  {
    id: 'backend',
    label: 'Backend',
    skills: [
      'Node.js',
      'Express',
      { name: 'REST APIs', status: 'learning' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    skills: ['MongoDB', 'MySQL'],
  },
  {
    id: 'tools',
    label: 'Tools',
    skills: [
      'Git',
      'GitHub',
      'Linux',
      { name: 'Netlify', status: 'learning' },
    ],
  },
];

export const EDUCATION = [
  {
    id: 'bachelors',
    institution: 'Cosmos College of Management and Technology',
    degree: 'Bachelor of Engineering in Computer Engineering',
    subtitle: 'Affiliated to Pokhara University',
    date: '2023 — Present',
    detail:
      "Pursuing a Bachelor's degree in Computer Engineering while actively contributing to technical communities and strengthening my foundation in computer engineering.",
    highlights: [
      'Founding Chair, IEEE Student Branch',
      'Secretary, Cosmos ICT Club',
      'Head of Events, Cosmos ICT Club',
      'Technical Events',
    ],
  },
  {
    id: 'higher-secondary',
    institution: 'Kathmandu Model Secondary School',
    degree: 'Higher Secondary Education (Science)',
    date: '2021 — 2023',
    detail:
      'Completed higher secondary education with a Science major while participating in academic programs, technical workshops, and student activities.',
    highlights: [
      'Academic Programs',
      'Technical Workshops',
      'Student Activities',
    ],
  },
  {
    id: 'secondary',
    institution: 'Shree Bhairab Secondary School',
    degree: 'Secondary Education',
    date: '2011 — 2021',
    detail:
      'Developed leadership, communication, and teamwork through active participation in student organizations alongside my academic studies.',
    highlights: [
      'Secretary, Bal Club',
      'AFIC (Adolescent-focused initiative) Member',
      'Event Coordination',
      'Training & Awareness Programs',
    ],
  },
];

export const EXPERIENCES = [
  {
    id: 'ieee-sb-founding-chair',
    role: 'Founding Chair',
    organization: 'IEEE Student Branch, Cosmos College of Management and Technology',
    date: 'Aug 2026 — Present',
    detail:
      'Founded and currently lead the IEEE Student Branch at Cosmos College of Management and Technology, establishing technical initiatives, student mentorship, and engineering community programs.',
    highlights: ['Student Branch Leadership', 'IEEE Community', 'Technical Initiatives'],
  },
  {
    id: 'cosmos-ict-secretary',
    role: 'Secretary',
    organization: 'Cosmos ICT Club',
    date: 'Jun 2026 — Present',
    detail:
      'Manage official club documentation and communications, coordinate executive meetings, and support the planning and execution of technical events and club initiatives.',
    highlights: ['Club Administration', 'Team Coordination', 'Documentation'],
  },
  {
    id: 'cosmos-ict-events-head',
    role: 'Head of Events',
    organization: 'Cosmos ICT Club',
    date: 'Nov 2025 — Jun 2026',
    detail:
      'Planned and coordinated technical events, workshops, and student activities while collaborating with organizing teams to ensure smooth event execution.',
    highlights: ['Event Planning', 'Event Coordination', 'Leadership'],
  },
  {
    id: 'bal-club-secretary',
    role: 'Secretary',
    organization: 'Bal Club',
    date: '2018 — 2021',
    detail:
      'Served as Secretary of the Bal Club, coordinated club activities, completed leadership training through AFIC, and helped organize community awareness programs and school events.',
    highlights: [
      'Club Coordination',
      'Community Outreach',
      'Awareness Programs',
    ],
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'datacamp-advanced-git',
    title: 'Advanced Git',
    issuer: 'DataCamp',
    date: 'Dec 2026',
    detail: 'Completed DataCamp Advanced Git (3 hrs) covering rebasing, interactive history, hooks, and collaborative workflows.',
    image: '/images/datacamp-advanced-git.png',
  },
  {
    id: 'datacamp-intermediate-git',
    title: 'Intermediate Git',
    issuer: 'DataCamp',
    date: 'Dec 2026',
    detail: 'Completed DataCamp Intermediate Git (2 hrs) covering branching, merging, resolving conflicts, and repository management.',
    image: '/images/datacamp-intermediate-git.png',
  },
  {
    id: 'datacamp-intro-git',
    title: 'Introduction to Git',
    issuer: 'DataCamp',
    date: 'Dec 2026',
    detail: 'Completed DataCamp Introduction to Git (2 hrs) covering version control fundamentals, staging, commits, and history.',
    image: '/images/datacamp-intro-git.png',
  },
  {
    id: 'nasa-space-apps-2026',
    title: 'Galactic Problem Solver — NASA Space Apps Challenge 2026',
    issuer: 'NASA Space Apps',
    date: 'Nov 2026',
    detail: 'Participated in the 2026 NASA International Space Apps Challenge with Team Astro-nah.',
    image: '/images/certificate_sudeepmishra_2026__n_a_s_a__space__apps__challenge.png',
  },
  {
    id: 'ieeextreme-2026-second',
    title: '2nd Place — IEEEXtreme 20.0 (Team Xtreme Shadows)',
    issuer: 'IEEE Nepal Section',
    date: 'Oct 2026',
    detail: 'Secured Second Place in XTREME SHADOWS (IEEEXtreme 20.0 Programming Competition) organized by the IEEE Nepal Section Student Team.',
    image: '/images/2026-xtreme-shadows-second-contact.sudeepm_gmail.com.png',
  },
  {
    id: 'ieeextreme-2026-participation',
    title: 'Certificate of Participation — IEEEXtreme 20.0',
    issuer: 'IEEE Nepal Section',
    date: 'Oct 2026',
    detail: 'Participated in XTREME SHADOWS (IEEEXtreme 20.0 Programming Competition) with Team Xtreme Shadows.',
    image: '/images/2026-xtreme-shadows-participation-contact.sudeepm_gmail.com.png',
  },
  {
    id: 'kaggle-python',
    title: 'Python',
    issuer: 'Kaggle',
    date: 'Jul 2026',
    image: '/images/Sudeep Mishra - Python.png',
    credentialUrl:
      'https://www.kaggle.com/learn/certification/mishra0sudeep/python#',
  },
  {
    id: 'cosmos-hackathon-2026',
    title: 'Event Contribution – Cosmos Hackathon 2026',
    issuer: 'ICT Club (Secretary Role)',
    date: 'Jun 2026',
    image: '/images/SecretaryHackathon.png',
  },
  {
    id: 'ekalya-2026-organizer',
    title: 'Organizing Committee – EKALYA 2026',
    issuer: 'Cosmos ICT Club',
    date: 'Feb 2026',
    image: '/images/Ekalya.png',
  },
  {
    id: 'intro-to-python',
    title: 'Introduction to Python',
    issuer: 'KMC Students Committee',
    date: 'Sep 2022',
    image: '/images/pythonPlusTwo.jpeg',
  },
  {
    id: 'cybersecurity-workshop',
    title: 'Cyber Security & Ethical Hacking Workshop',
    issuer: 'KMC Students Committee',
    date: 'Mar 2022',
    image: '/images/cyber.jpeg',
  },
];

/** Virtual file system for the Files app and Terminal */
export const FILE_SYSTEM = {
  '/home/sudeep': {
    type: 'directory',
    children: ['About', 'Work', 'Skills', 'Education', 'Experience', 'Contact', 'Resume.pdf'],
  },
  '/home/sudeep/About': {
    type: 'directory',
    children: ['profile.md'],
  },
  '/home/sudeep/About/profile.md': {
    type: 'file',
    appType: 'profile',
    content: ABOUT_TEXT,
  },
  '/home/sudeep/Work': {
    type: 'directory',
    children: PROJECTS.map((p) => p.title),
  },
  ...Object.fromEntries(
    PROJECTS.map((p) => [
      `/home/sudeep/Work/${p.title}`,
      { type: 'file', appType: 'project-detail', projectId: p.id },
    ])
  ),
  '/home/sudeep/Skills': {
    type: 'directory',
    children: SKILL_CATEGORIES.map((c) => c.label),
  },
  ...Object.fromEntries(
    SKILL_CATEGORIES.map((c) => [
      `/home/sudeep/Skills/${c.label}`,
      { type: 'file', appType: 'skill-category', categoryId: c.id },
    ])
  ),
  '/home/sudeep/Education': {
    type: 'directory',
    children: EDUCATION.map((e) => e.institution),
  },
  '/home/sudeep/Experience': {
    type: 'directory',
    children: EXPERIENCES.map((e) => `${e.role} — ${e.organization}`),
  },
  '/home/sudeep/Journey': {
    type: 'directory',
    children: ['Education', 'Experience'],
  },
  '/home/sudeep/Contact': {
    type: 'directory',
    children: ['email.txt', 'github.link', 'linkedin.link'],
  },
  '/home/sudeep/Resume.pdf': {
    type: 'file',
    appType: 'resume',
    url: '/resume.pdf',
  },
};

/** OS name used throughout the system */
export const OS_NAME = 'Sudeep';
