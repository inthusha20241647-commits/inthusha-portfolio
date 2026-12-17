export interface ProjectItem {
  id: 'theatrex' | 'bulkmail' | 'smartcampus';
  index: string;
  name: string;
  subtitle: string;
  projectType: string;
  date: string;
  description: string;
  techStack: string[];
  highlights: string[];
  githubUrl: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  skills: string[];
}

export const PERSONAL_DETAILS = {
  fullName: 'Inthusha Raveendran',
  shortName: 'Inthusha',
  role: 'Aspiring Software Engineer | Full-Stack Web Developer',
  headline:
    '3rd-Year Computer Science Undergraduate engineering scalable full-stack web applications, thread-safe RESTful APIs, and AI-integrated workflows.',
  location: 'Colombo, Sri Lanka',
  email: 'inthusha.20241647@iit.ac.lk',
  phone: '+94 75 227 2526',
  phoneHref: 'tel:+94752272526',
  linkedinUrl: 'https://www.linkedin.com/in/inthuravi/',
  githubUrl: 'https://github.com/inthusha20241647-commits',
  resumePath: '/assets/aistudio/Inthusha_Raveendran_Resume_a52e50ad.pdf',
  portraitPath: '/assets/aistudio/inthushaProfessional_a58d638d.jpeg',
  aboutParagraphs: [
    'I am a 3rd-year BSc (Hons) Computer Science undergraduate at the Informatics Institute of Technology (IIT Sri Lanka), affiliated with the University of Westminster, UK. I focus on building reliable, production-ready software—bridging structured backend engineering (Java 17, RESTful APIs, PostgreSQL) and modern full-stack web development (React.js, Node.js, Express.js, MongoDB) with automated CI/CD pipelines.',
    'Alongside core software engineering, I am actively building hands-on expertise in Generative AI workflows (LLMs, RAG, Google Gemini & OpenAI APIs, Model Context Protocol, and n8n). I am currently seeking a Software Engineering or Full-Stack Web Development Internship where I can contribute to production codebases and solve real-world engineering challenges.',
  ],
};

export const EDUCATION_DETAILS = {
  degree: 'BSc (Hons) in Computer Science',
  timeline: '2025 – 2028 Expected',
  institution: 'Informatics Institute of Technology (IIT Sri Lanka)',
  affiliation: 'Affiliated with University of Westminster, UK',
  coursework: [
    'Object-Oriented Programming',
    'Software Development Group Project',
    'Client-Server Architectures',
    'Algorithms & Data Structures',
    'Database Systems',
    'Web Design & Development',
  ],
};

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'theatrex',
    index: '01',
    name: 'TheatreX',
    subtitle: 'Hospital Operating Theatre Scheduling System',
    projectType: 'Agile SDGP Team Project',
    date: 'March 2026',
    description:
      'A three-tier hospital operating theatre scheduling platform built to eliminate surgical double-bookings and streamline operating room workflows.',
    techStack: [
      'React.js (React 19)',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'JWT',
      'Jest',
      'Vitest',
      'GitHub Actions',
    ],
    highlights: [
      'Implemented stateless JWT authentication, Axios token-refresh interceptors, and Role-Based Access Control (RBAC) across 6 hospital roles (Admin, Coordinator, Surgeon, Anaesthetist, Nurse, Technician).',
      'Built surgical staff assignment logic with live availability filtering to prevent overlapping theatre schedules.',
      'Developed an anaesthetist dashboard with 15-minute automated reminders and smart read/unread notifications.',
      'Contributed Jest/Vitest automated tests in a GitHub Actions CI/CD pipeline deployed on Vercel, Railway, and Neon Cloud.',
    ],
    githubUrl: 'https://github.com/PasinduJayasinghe2004/TheatreX',
  },
  {
    id: 'bulkmail',
    index: '02',
    name: 'BulkMail',
    subtitle: 'Full-MERN-Stack Bulk Email Automation Platform',
    projectType: 'Solo Project',
    date: 'December 2026',
    description:
      'A privacy-first bulk email automation web application enabling event organizers and student clubs to send individualized emails without exposing recipient addresses via CC.',
    techStack: [
      'React.js',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'Nodemailer',
      'SheetJS (xlsx)',
    ],
    highlights: [
      'Engineered client-side .xlsx spreadsheet parsing using SheetJS to extract recipient lists and display live address counts prior to dispatch.',
      'Designed a RESTful POST /sendmail Express.js endpoint integrated with Nodemailer and MongoDB to securely decouple SMTP credentials from source code and return real-time dispatch feedback.',
    ],
    githubUrl: 'https://github.com/inthusha20241647-commits/builkmail_App',
  },
  {
    id: 'smartcampus',
    index: '03',
    name: 'SmartCampusAPI',
    subtitle: 'Enterprise RESTful Campus & Sensor API',
    projectType: 'Solo Project',
    date: 'April 2026',
    description:
      'A standalone enterprise RESTful backend service built in Java 17 to manage university rooms, IoT sensors, and live sensor readings.',
    techStack: [
      'Java 17',
      'JAX-RS (Jersey 2.41)',
      'Grizzly HTTP Server',
      'Jackson',
      'Maven',
    ],
    highlights: [
      'Architected following strict REST and HATEOAS principles with modular sub-resource locators and query filtering.',
      'Implemented thread-safe in-memory concurrency using ConcurrentHashMap and CopyOnWriteArrayList to prevent race conditions.',
      'Built request/response logging filters and custom HTTP exception mappers (409 Conflict, 422 Unprocessable Entity) to prevent stack trace leakage.',
    ],
    githubUrl: 'https://github.com/inthusha20241647-commits/SmartCampusAPI',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    summary: 'Core object-oriented, scripting, and query languages',
    skills: [
      'Java (Java 17)',
      'Python',
      'JavaScript (ES6+)',
      'SQL',
      'HTML5',
      'CSS3',
      'PHP',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    summary: 'Component-driven interfaces, state management, and styling',
    skills: [
      'React.js (React 19)',
      'Redux',
      'Redux Thunk',
      'Tailwind CSS',
      'Vite',
      'Axios',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    summary: 'Thread-safe RESTful services, auth, and access control',
    skills: [
      'Node.js',
      'Express.js',
      'JAX-RS (Jersey)',
      'RESTful APIs',
      'JSON Web Tokens (JWT)',
      'Role-Based Access Control (RBAC)',
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    summary: 'Relational schemas, cloud Postgres, and document stores',
    skills: [
      'PostgreSQL (Neon Cloud)',
      'MongoDB',
      'Mongoose',
      'MySQL',
    ],
  },
  {
    id: 'ai',
    title: 'AI & Automation',
    summary: 'LLM integrations, retrieval pipelines, and workflow orchestration',
    skills: [
      'Google Gemini API',
      'OpenAI API',
      'Retrieval-Augmented Generation (RAG)',
      'Model Context Protocol (MCP)',
      'n8n',
    ],
  },
  {
    id: 'devops',
    title: 'Testing, DevOps & Tools',
    summary: 'Automated test suites, CI/CD pipelines, and cloud deployment',
    skills: [
      'Jest',
      'Vitest',
      'Git',
      'GitHub',
      'GitHub Actions (CI/CD)',
      'Maven',
      'Postman',
      'Vercel',
      'Railway',
    ],
  },
];
