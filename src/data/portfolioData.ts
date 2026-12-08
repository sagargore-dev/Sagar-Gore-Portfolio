export type SkillCategory =
  | 'All'
  | 'Frontend'
  | 'Backend'
  | 'Programming'
  | 'Database'
  | 'Data Science & AI'
  | 'Tools';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  roleTag: string;
  description: string;
  iconKey: string;
  accent: 'blue' | 'violet' | 'cyan';
  focusLevel: 'Core Stack' | 'Production Framework' | 'Data & ML' | 'Database Engine' | 'Developer Tool';
}

export type ProjectCategory = 'All' | 'Full Stack' | 'AI & ML' | 'Data Science';

export interface ProjectGalleryImage {
  src: string;
  caption: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  shortCategory: string;
  description: string;
  detailedSummary: string;
  technologies: string[];
  githubUrl: string | null;
  liveDemoUrl?: string | null;
  thumbnailImage?: string;
  galleryImages?: ProjectGalleryImage[];
  accent: 'blue' | 'violet' | 'cyan';
  highlights: string[];
  architecture: string[];
}

export type ExperienceKind =
  | 'Active Internship'
  | 'On-Job Training'
  | 'Internship Program'
  | 'Internship'
  | 'Document Verification';

export type ExperienceStatusBadge =
  | 'Selected & Ongoing'
  | 'Completed'
  | 'Training Completed'
  | 'Verification Only';

export interface ExperienceItem {
  id: string;
  organization: string;
  shortMark: string;
  role: string;
  kind: ExperienceKind;
  statusBadge: ExperienceStatusBadge;
  timelineLabel: string;
  statusNote: string;
  description: string;
  details: string[];
  tags: string[];
  accent: 'blue' | 'violet' | 'cyan';
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  periodOrScope: string;
  summary: string;
  placeholderImage: string;
  verifiedStatus: string;
  accent: 'blue' | 'violet' | 'cyan';
}

export interface LearningTopic {
  id: string;
  title: string;
  domain: string;
  description: string;
  focusAreas: string[];
  accent: 'blue' | 'violet' | 'cyan';
}

export const personalInfo = {
  name: 'Sagar Gore',
  brandLogo: 'SAGAR GORE.',
  title: 'Full Stack Developer | Software Developer | Data Science Enthusiast',
  heroHeading: "Hi, I'm Sagar Gore.",
  heroSubtitle:
    'Building modern digital experiences, intelligent applications, and scalable software solutions.',
  animatedTitles: [
    'Full Stack Developer',
    'Software Developer',
    'React Developer',
    'Python Developer',
    'Data Science Enthusiast',
  ],
  professionalSummary:
    'I am a passionate Full Stack Developer with a strong foundation in modern web technologies and software development. I enjoy building scalable web applications, interactive user interfaces, and intelligent software solutions. I have experience working with MERN Stack, Django, Java, Python, and database technologies. I am also expanding my expertise in Data Science, Machine Learning, and Artificial Intelligence.',
  aboutParagraphs: [
    'I am Sagar Gore, a Computer Science graduate and passionate software developer. My interests include full-stack web development, backend engineering, artificial intelligence, and data science.',
    'I enjoy transforming ideas into practical applications through clean code, modern technologies, and creative problem-solving.',
  ],
  education: {
    degree: 'B.Sc. Computer Science',
    university: 'Savitribai Phule Pune University (SPPU)',
    college: 'Shri Dnyaneshwar Mahavidyalaya, Newasa (SDM Newasa)',
    cgpa: '7.35',
    duration: '2023–2026',
    graduationYear: '2026',
    location: 'Newasa, Maharashtra',
    highlights: [
      'Graduated in B.Sc. Computer Science from Shri Dnyaneshwar Mahavidyalaya, Newasa (SPPU) with CGPA 7.35.',
      'Hands-on engineering across React.js, Node.js, Express.js, Python, Django REST Framework, Java Full Stack, PostgreSQL, MySQL, and MongoDB.',
      'Applied Data Science, Exploratory Data Analysis (EDA), and Predictive Modeling across real full-stack & ML systems.',
    ],
    earlierEducation: [
      {
        level: 'Class XII (HSC)',
        board: 'Maharashtra State Board',
        score: '72.67%',
        year: '2023',
      },
      {
        level: 'Class X (SSC)',
        board: 'Maharashtra State Board',
        score: '64.00%',
        year: '2021',
      },
    ],
  },
  interests: [
    'Full-Stack Web Development',
    'Backend Engineering',
    'Artificial Intelligence',
    'Data Science & Analytics',
  ],
  socials: {
    github: 'https://github.com/sagargore-dev',
    linkedin: 'https://www.linkedin.com/in/sagar-gore-developer/',
    instagram: 'https://www.instagram.com/sagar_gore_96k',
    youtube: 'https://youtube.com/@nexoragaming-96k',
  },
} as const;

export const skillCategories: SkillCategory[] = [
  'All',
  'Frontend',
  'Backend',
  'Programming',
  'Database',
  'Data Science & AI',
  'Tools',
];

export const skillsData: SkillItem[] = [
  // Frontend
  {
    id: 'fe-html',
    name: 'HTML5',
    category: 'Frontend',
    roleTag: 'Semantic Markup',
    description: 'Accessible, SEO-friendly document landmarks and structured semantic page layouts.',
    iconKey: 'html5',
    accent: 'blue',
    focusLevel: 'Core Stack',
  },
  {
    id: 'fe-css',
    name: 'CSS3',
    category: 'Frontend',
    roleTag: 'Responsive Styling',
    description: 'Modern Flex/Grid systems, custom design tokens, transitions, and fluid media queries.',
    iconKey: 'css3',
    accent: 'cyan',
    focusLevel: 'Core Stack',
  },
  {
    id: 'fe-js',
    name: 'JavaScript',
    category: 'Frontend',
    roleTag: 'Interactive UI',
    description: 'ES6+ DOM workflows, asynchronous API integration, and event-driven client interactions.',
    iconKey: 'javascript',
    accent: 'blue',
    focusLevel: 'Core Stack',
  },
  {
    id: 'fe-react',
    name: 'React.js',
    category: 'Frontend',
    roleTag: 'Component UI',
    description: 'Modular reusable UI components, hooks-based state flows, and high-responsiveness SPAs.',
    iconKey: 'react',
    accent: 'cyan',
    focusLevel: 'Production Framework',
  },
  {
    id: 'fe-router',
    name: 'React Router',
    category: 'Frontend',
    roleTag: 'SPA Routing',
    description: 'Client-side nested routing, dynamic route parameters, and seamless navigation views.',
    iconKey: 'react-router',
    accent: 'violet',
    focusLevel: 'Production Framework',
  },
  {
    id: 'fe-bootstrap',
    name: 'Bootstrap',
    category: 'Frontend',
    roleTag: 'UI Grid System',
    description: 'Rapid responsive layouts, utility classes, and cross-browser component scaffolding.',
    iconKey: 'bootstrap',
    accent: 'violet',
    focusLevel: 'Production Framework',
  },
  {
    id: 'fe-mui',
    name: 'Material UI',
    category: 'Frontend',
    roleTag: 'Design System',
    description: 'Themed React component primitives, data-dense UI controls, and responsive surfaces.',
    iconKey: 'mui',
    accent: 'blue',
    focusLevel: 'Production Framework',
  },

  // Backend
  {
    id: 'be-node',
    name: 'Node.js',
    category: 'Backend',
    roleTag: 'Server Runtime',
    description: 'Event-driven JavaScript backend services, async I/O pipelines, and API orchestration.',
    iconKey: 'nodejs',
    accent: 'cyan',
    focusLevel: 'Core Stack',
  },
  {
    id: 'be-express',
    name: 'Express.js',
    category: 'Backend',
    roleTag: 'REST APIs',
    description: 'Modular middleware chains, JWT-protected route controllers, and RESTful API endpoints.',
    iconKey: 'express',
    accent: 'blue',
    focusLevel: 'Production Framework',
  },
  {
    id: 'be-django',
    name: 'Django',
    category: 'Backend',
    roleTag: 'Python Web & DRF',
    description: 'Clean MVT architecture, ORM models, Django REST Framework APIs, and role access.',
    iconKey: 'django',
    accent: 'violet',
    focusLevel: 'Production Framework',
  },
  {
    id: 'be-php',
    name: 'PHP',
    category: 'Backend',
    roleTag: 'Server Scripting',
    description: 'Dynamic server-side request processing, session management, and relational CRUD apps.',
    iconKey: 'php',
    accent: 'blue',
    focusLevel: 'Core Stack',
  },
  {
    id: 'be-servlets',
    name: 'Java Servlets',
    category: 'Backend',
    roleTag: 'Enterprise Web',
    description: 'HTTP request/response lifecycle handling, session tracking, and Java web controllers.',
    iconKey: 'java',
    accent: 'cyan',
    focusLevel: 'Core Stack',
  },
  {
    id: 'be-spring',
    name: 'Spring MVC',
    category: 'Backend',
    roleTag: 'Java MVC Framework',
    description: 'Structured Java Model-View-Controller web applications and dependency-wired services.',
    iconKey: 'spring',
    accent: 'violet',
    focusLevel: 'Production Framework',
  },
  {
    id: 'be-jdbc',
    name: 'JDBC',
    category: 'Backend',
    roleTag: 'Java DB Connectivity',
    description: 'Parameterized prepared statements, connection management, and SQL query execution.',
    iconKey: 'database',
    accent: 'blue',
    focusLevel: 'Core Stack',
  },

  // Programming
  {
    id: 'pr-python',
    name: 'Python',
    category: 'Programming',
    roleTag: 'Web & Data Science',
    description: 'Clean, expressive backend services, automation scripts, and machine learning workflows.',
    iconKey: 'python',
    accent: 'cyan',
    focusLevel: 'Core Stack',
  },
  {
    id: 'pr-java',
    name: 'Java',
    category: 'Programming',
    roleTag: 'OOP & Full Stack',
    description: 'Strongly typed object-oriented architecture, collections, and enterprise web backends.',
    iconKey: 'java',
    accent: 'blue',
    focusLevel: 'Core Stack',
  },
  {
    id: 'pr-js',
    name: 'JavaScript',
    category: 'Programming',
    roleTag: 'Full-Stack Language',
    description: 'Unified full-stack programming across React interfaces and Node.js server APIs.',
    iconKey: 'javascript',
    accent: 'violet',
    focusLevel: 'Core Stack',
  },
  {
    id: 'pr-sql',
    name: 'SQL',
    category: 'Programming',
    roleTag: 'Relational Querying',
    description: 'Joins, aggregations, schema constraints, and validation queries across SQL databases.',
    iconKey: 'sql',
    accent: 'cyan',
    focusLevel: 'Core Stack',
  },

  // Database
  {
    id: 'db-mysql',
    name: 'MySQL',
    category: 'Database',
    roleTag: 'Relational SQL',
    description: 'Normalized table schemas, foreign-key integrity, and transactional storefront queries.',
    iconKey: 'mysql',
    accent: 'blue',
    focusLevel: 'Database Engine',
  },
  {
    id: 'db-mongodb',
    name: 'MongoDB',
    category: 'Database',
    roleTag: 'Document NoSQL',
    description: 'Flexible document schemas, aggregation pipelines, and MERN application persistence.',
    iconKey: 'mongodb',
    accent: 'violet',
    focusLevel: 'Database Engine',
  },
  {
    id: 'db-postgresql',
    name: 'PostgreSQL',
    category: 'Database',
    roleTag: 'Relational SQL Engine',
    description: 'Strict schema validation, relational modeling, and Django REST backend persistence.',
    iconKey: 'postgresql',
    accent: 'cyan',
    focusLevel: 'Database Engine',
  },

  // Data Science and AI
  {
    id: 'ds-pandas',
    name: 'Pandas',
    category: 'Data Science & AI',
    roleTag: 'Data Wrangling',
    description: 'Data cleaning, feature transformation, grouping, and exploratory tabular analysis.',
    iconKey: 'pandas',
    accent: 'violet',
    focusLevel: 'Data & ML',
  },
  {
    id: 'ds-sklearn',
    name: 'Scikit-learn',
    category: 'Data Science & AI',
    roleTag: 'ML Modeling',
    description: 'Supervised training pipelines, Random Forest ensembles, and model evaluation metrics.',
    iconKey: 'sklearn',
    accent: 'blue',
    focusLevel: 'Data & ML',
  },
  {
    id: 'ds-streamlit',
    name: 'Streamlit',
    category: 'Data Science & AI',
    roleTag: 'ML App UI',
    description: 'Interactive Python web interfaces for live predictive model inference and visualization.',
    iconKey: 'streamlit',
    accent: 'cyan',
    focusLevel: 'Data & ML',
  },
  {
    id: 'ds-ml',
    name: 'Machine Learning',
    category: 'Data Science & AI',
    roleTag: 'Predictive Models',
    description: 'End-to-end preprocessing, feature selection, classification, and regression forecasting.',
    iconKey: 'ml',
    accent: 'violet',
    focusLevel: 'Data & ML',
  },
  {
    id: 'ds-da',
    name: 'Data Analysis',
    category: 'Data Science & AI',
    roleTag: 'Pattern Discovery',
    description: 'Exploratory analysis, KPI reporting, root-cause diagnostics, and market basket insights.',
    iconKey: 'analytics',
    accent: 'blue',
    focusLevel: 'Data & ML',
  },

  // Tools
  {
    id: 'tl-git',
    name: 'Git',
    category: 'Tools',
    roleTag: 'Version Control',
    description: 'Branching, clean commit history, conflict resolution, and collaborative code workflows.',
    iconKey: 'git',
    accent: 'blue',
    focusLevel: 'Developer Tool',
  },
  {
    id: 'tl-github',
    name: 'GitHub',
    category: 'Tools',
    roleTag: 'Code Collaboration',
    description: 'Repository hosting, pull request reviews, issue tracking, and open-source delivery.',
    iconKey: 'github',
    accent: 'violet',
    focusLevel: 'Developer Tool',
  },
  {
    id: 'tl-vscode',
    name: 'VS Code',
    category: 'Tools',
    roleTag: 'Primary Editor',
    description: 'TypeScript/Python debugging, workspace tooling, linting, and rapid full-stack dev.',
    iconKey: 'vscode',
    accent: 'blue',
    focusLevel: 'Developer Tool',
  },
  {
    id: 'tl-intellij',
    name: 'IntelliJ IDEA',
    category: 'Tools',
    roleTag: 'Java IDE',
    description: 'Java Full Stack refactoring, Spring MVC project inspection, and step-through debugging.',
    iconKey: 'intellij',
    accent: 'violet',
    focusLevel: 'Developer Tool',
  },
  {
    id: 'tl-postman',
    name: 'Postman',
    category: 'Tools',
    roleTag: 'API Testing',
    description: 'REST endpoint verification, JWT header testing, payload inspection, and collections.',
    iconKey: 'postman',
    accent: 'cyan',
    focusLevel: 'Developer Tool',
  },
  {
    id: 'tl-playwright',
    name: 'Playwright',
    category: 'Tools',
    roleTag: 'E2E Test Automation',
    description: 'Automated cross-browser end-to-end UI validation, assertions, and QA defect suites.',
    iconKey: 'playwright',
    accent: 'cyan',
    focusLevel: 'Developer Tool',
  },
];

export const projectCategories: ProjectCategory[] = [
  'All',
  'Full Stack',
  'AI & ML',
  'Data Science',
];

export const projectsData: ProjectItem[] = [
  {
    slug: 'medistore-mern',
    title: 'MediStore MERN',
    category: 'Full Stack',
    shortCategory: 'Full-Stack MERN E-Commerce',
    description:
      'A full-stack medical e-commerce application with authentication, shopping cart, backend APIs, payment integration, and admin dashboard.',
    detailedSummary:
      'MediStore MERN brings together end-to-end pharmacy storefront workflows with role-based authentication, persistent cart management, checkout/payment integration, RESTful Express APIs, MongoDB schema modeling, and a dedicated administrative inventory & order dashboard.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'REST API'],
    githubUrl: 'https://github.com/sagargore-dev/MediStore-MERN',
    liveDemoUrl: null,
    accent: 'blue',
    highlights: [
      'User & admin authentication flow protecting checkout and catalog management routes.',
      'Interactive shopping cart state synchronized with backend REST API endpoints.',
      'Integrated payment workflow and administrative dashboard for catalog & order tracking.',
    ],
    architecture: [
      'React frontend client communicating with modular Express.js REST endpoints.',
      'MongoDB document collections structured for medicines, user accounts, and order records.',
      'Separation of public catalog views, authenticated cart/checkout, and admin controls.',
    ],
  },
  {
    slug: 'ai-crime-analytics',
    title: 'AI Crime Analytics',
    category: 'AI & ML',
    shortCategory: 'Machine Learning Prediction',
    description:
      'A machine learning-based crime analytics and prediction project using Random Forest.',
    detailedSummary:
      'AI Crime Analytics applies data preprocessing and Random Forest ensemble modeling to uncover crime patterns and generate predictive insights from structured historical datasets.',
    technologies: ['Python', 'Pandas', 'Scikit-learn', 'Random Forest'],
    githubUrl: 'https://github.com/sagargore-dev/crime-prediction-ml',
    liveDemoUrl: null,
    accent: 'violet',
    highlights: [
      'Structured data cleaning, exploratory feature inspection, and encoding with Pandas.',
      'Predictive classification pipeline built using Scikit-learn Random Forest models.',
      'Clear analytical workflow connecting historical trends to model-driven predictions.',
    ],
    architecture: [
      'Data ingestion & preprocessing stage powered by Pandas DataFrames.',
      'Feature engineering and train/test split evaluation in Scikit-learn.',
      'Random Forest classifier generating crime category/pattern predictions.',
    ],
  },
  {
    slug: 'online-bookshop',
    title: 'Online Bookshop',
    category: 'Full Stack',
    shortCategory: 'Django & MySQL Web App',
    description: 'An online bookshop platform developed using Django and MySQL.',
    detailedSummary:
      'Online Bookshop is a relational database-backed web storefront engineered with Python and Django MVT architecture, persisting books, categories, and storefront records in MySQL.',
    technologies: ['Python', 'Django', 'MySQL'],
    githubUrl: null,
    liveDemoUrl: null,
    accent: 'cyan',
    highlights: [
      'Django Model-View-Template architecture separating business logic and UI templates.',
      'Normalized MySQL relational database integration via Django ORM.',
      'Structured catalog browsing and database-driven book management workflows.',
    ],
    architecture: [
      'Django server-side routing, views, and template rendering.',
      'MySQL relational schema managing structured book catalog entities.',
      'Django admin and ORM query layer for clean CRUD operations.',
    ],
  },
  {
    slug: 'student-performance-prediction',
    title: 'Student Performance Prediction',
    category: 'AI & ML',
    shortCategory: 'Educational ML Analytics',
    description:
      'A machine learning application for analyzing and predicting student performance.',
    detailedSummary:
      'Student Performance Prediction analyzes academic and behavioral dataset attributes with Pandas and Scikit-learn to estimate performance outcomes and surface interpretable trends.',
    technologies: ['Python', 'Pandas', 'Scikit-learn'],
    githubUrl: null,
    liveDemoUrl: null,
    accent: 'blue',
    highlights: [
      'Exploratory analysis of academic indicators using Pandas.',
      'Supervised machine learning pipeline implemented with Scikit-learn.',
      'Designed to highlight key factors correlated with student achievement.',
    ],
    architecture: [
      'Dataset preparation and cleaning module in Python and Pandas.',
      'Scikit-learn model training and validation pipeline.',
      'Prediction workflow outputting structured student performance estimates.',
    ],
  },
  {
    slug: 'retail-demand-basket-analysis',
    title: 'Retail Demand & Basket Analysis',
    category: 'Data Science',
    shortCategory: 'Data Science & Market Basket',
    description:
      'A data science project focused on retail demand analysis and customer purchasing patterns.',
    detailedSummary:
      'Retail Demand & Basket Analysis investigates transaction histories to identify high-frequency item combinations, demand trends, and actionable market basket associations for retail decision-making.',
    technologies: ['Python', 'Pandas', 'Data Analysis', 'Market Basket Analysis'],
    githubUrl: 'https://github.com/sagargore-dev/task-2-retail-basket-analysis',
    liveDemoUrl: null,
    accent: 'cyan',
    highlights: [
      'Transaction-level cleaning and aggregation using Pandas.',
      'Market Basket Analysis surfacing co-occurring product affinities.',
      'Demand pattern exploration supporting bundling and inventory insights.',
    ],
    architecture: [
      'Raw transaction ingestion and basket matrix transformation.',
      'Support, confidence, and co-occurrence analysis across retail SKUs.',
      'Analytical summary highlighting top demand clusters and cross-sell patterns.',
    ],
  },
  {
    slug: 'smart-agriculture-ai',
    title: 'Smart Agriculture AI',
    category: 'AI & ML',
    shortCategory: 'Precision AgriTech ML',
    description:
      'An intelligent agriculture project using machine learning techniques to support agricultural predictions.',
    detailedSummary:
      'Smart Agriculture AI leverages Python and Random Forest machine learning models to turn agricultural data inputs into practical, data-driven predictions.',
    technologies: ['Python', 'Machine Learning', 'Random Forest'],
    githubUrl: null,
    liveDemoUrl: null,
    accent: 'violet',
    highlights: [
      'Applied Random Forest modeling tailored to agricultural parameters.',
      'Data-driven prediction pipeline designed for reliable decision support.',
      'Modular Python codebase structured for experimentation and reproducibility.',
    ],
    architecture: [
      'Agricultural feature dataset preprocessing in Python.',
      'Random Forest predictive model trained on environmental/crop attributes.',
      'Structured inference output supporting smart farming predictions.',
    ],
  },
];

export const experienceData: ExperienceItem[] = [
  {
    id: 'tekloomy',
    organization: 'Tekloomy',
    shortMark: 'TK',
    role: 'Java Full Stack Development Internship',
    kind: 'Active Internship',
    statusBadge: 'Selected & Ongoing',
    timelineLabel: 'Selected Nov 2026 • Started Nov 20, 2026',
    statusNote: 'Selected November 2026 • Started November 20, 2026',
    description:
      'Selected for the Java Full Stack Development Internship at Tekloomy in November 2026 and commenced on November 20, 2026.',
    details: [
      'Selected in November 2026 for the Java Full Stack Development Internship track.',
      'Started active internship on November 20, 2026.',
      'Focused on Java full-stack engineering fundamentals, Spring MVC, Servlets, and database workflows.',
    ],
    tags: ['Java', 'Spring MVC', 'Servlets', 'JDBC', 'Full Stack'],
    accent: 'blue',
  },
  {
    id: 'python-projects',
    organization: 'Software Projects (Everest Academy & Mentorind)',
    shortMark: 'PY',
    role: 'Python Developer',
    kind: 'Internship',
    statusBadge: 'Selected & Ongoing',
    timelineLabel: '2026 – Present',
    statusNote: 'Software Projects • 2026 – Present',
    description:
      'Engineered Django REST Framework APIs backed by PostgreSQL for Everest Academy and executed automated Playwright QA validation across Mentorind modules.',
    details: [
      'Ensured backend API and data integrity across Everest Academy endpoints (JWT auth, role-based access, courses, enrollments, payments), passing 9 of 9 automated API tests.',
      'Eliminated functional and data-flow defects across 3 Mentorind modules via 72 automated Playwright tests passing at 100% with structured KPI & QA analytical reports.',
      'Maintained relational data accuracy across client applications using SQL CRUD queries and schema-level validation in PostgreSQL.',
    ],
    tags: ['Python', 'Django REST Framework', 'PostgreSQL', 'Playwright', 'JWT'],
    accent: 'violet',
  },
  {
    id: 'softjs3',
    organization: 'SoftJS3 Pvt. Ltd., Ahilyanagar',
    shortMark: 'S3',
    role: 'MERN Stack Trainee (On-the-Job Training)',
    kind: 'On-Job Training',
    statusBadge: 'Training Completed',
    timelineLabel: 'Nov 2025 – Mar 2026 (5 Months)',
    statusNote: 'Completed On-Job Training • 5 Months',
    description:
      'Completed end-to-end full-stack web application delivery over a 150-day (5-month) intensive on-job training program in the MERN Stack.',
    details: [
      'Developed React.js interfaces integrated with Node.js, Express.js, and MongoDB backends across production-ready modules.',
      'Built an operational Student Performance Prediction System combining data preprocessing, predictive modeling, and a full-stack web interface.',
    ],
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'MERN Stack'],
    accent: 'cyan',
  },
  {
    id: 'microsoft-elevate',
    organization: 'Microsoft Elevate – Azure Internship Program',
    shortMark: 'MS',
    role: 'Microsoft Azure Intern',
    kind: 'Internship Program',
    statusBadge: 'Completed',
    timelineLabel: 'Jan 2026 – Feb 2026 (4 Weeks)',
    statusNote: 'Microsoft India & AICTE • Completed',
    description:
      'Completed a 4-week Emerging Technologies internship on Microsoft Azure services and cloud computing, earning official certification from Microsoft India and AICTE.',
    details: [
      'Joint initiative by Microsoft India and AICTE (Jan 2026 – Feb 2026).',
      'Gained foundational cloud deployment and Azure infrastructure readiness.',
    ],
    tags: ['Microsoft Azure', 'Cloud Computing', 'Microsoft India', 'AICTE'],
    accent: 'violet',
  },
  {
    id: 'edunet',
    organization: 'Edunet Foundation',
    shortMark: 'ED',
    role: 'Internship Experience',
    kind: 'Internship',
    statusBadge: 'Completed',
    timelineLabel: 'Completed Internship',
    statusNote: 'Completed Internship',
    description:
      'Completed an internship experience with Edunet Foundation focused on foundational software and emerging technology skills.',
    details: [
      'Structured technical internship experience under Edunet Foundation.',
      'Applied practical problem-solving and guided technical learning.',
    ],
    tags: ['Software Development', 'Applied Learning', 'Edunet Foundation'],
    accent: 'blue',
  },
  {
    id: 'codemore',
    organization: 'CodeMore',
    shortMark: 'CM',
    role: 'CodeMore Internship',
    kind: 'Internship',
    statusBadge: 'Completed',
    timelineLabel: 'Internship Program',
    statusNote: 'Internship Program',
    description:
      'Participated in the CodeMore Internship program applying foundational software engineering and practical development workflows.',
    details: [
      'Completed CodeMore Internship participation.',
      'Applied structured programming practices across guided engineering tasks.',
    ],
    tags: ['CodeMore', 'Internship', 'Software Engineering'],
    accent: 'cyan',
  },
  {
    id: 'infosys-springboard',
    organization: 'Infosys Springboard',
    shortMark: 'IS',
    role: 'Document Verification Experience',
    kind: 'Document Verification',
    statusBadge: 'Verification Only',
    timelineLabel: 'Verification Stage',
    statusNote: 'Document Verification Only (Not a Completed Internship)',
    description:
      'Completed the document verification stage within the Infosys Springboard ecosystem. Listed transparently as a verification-stage milestone rather than a completed internship.',
    details: [
      'Participated in Infosys Springboard onboarding document verification.',
      'Explicitly categorized as Document Verification Only — not a completed internship.',
    ],
    tags: ['Document Verification', 'Infosys Springboard'],
    accent: 'violet',
  },
];

export const certificationsData: CertificationItem[] = [
  {
    id: 'cert-microsoft-elevate',
    title: 'Microsoft Elevate – Azure Internship Program',
    issuer: 'Microsoft India & AICTE Initiative',
    category: 'Cloud & Internship Program',
    periodOrScope: '4-Week Program',
    summary:
      'Four-week internship program under the Microsoft India and AICTE Elevate Azure initiative.',
    placeholderImage: '/assets/certificates/microsoft-elevate-azure.png',
    verifiedStatus: 'Verified Program',
    accent: 'blue',
  },
  {
    id: 'cert-softjs3-mern',
    title: 'MERN Stack On-Job Training',
    issuer: 'SoftJS3 Pvt. Ltd.',
    category: 'Technical Training',
    periodOrScope: '5 Months On-Job Training',
    summary:
      'Five-month practical on-job training covering MongoDB, Express.js, React.js, and Node.js.',
    placeholderImage: '/assets/certificates/softjs3-mern.png',
    verifiedStatus: 'Verified Training',
    accent: 'cyan',
  },
  {
    id: 'cert-edunet',
    title: 'Edunet Foundation Internship',
    issuer: 'Edunet Foundation',
    category: 'Internship Certificate',
    periodOrScope: 'Internship Experience',
    summary:
      'Verified internship experience credential from Edunet Foundation.',
    placeholderImage: '/assets/certificates/edunet-foundation.png',
    verifiedStatus: 'Verified Internship',
    accent: 'violet',
  },
  {
    id: 'cert-codemore',
    title: 'CodeMore Internship',
    issuer: 'CodeMore',
    category: 'Internship Certificate',
    periodOrScope: 'Internship Program',
    summary:
      'CodeMore Internship credential placeholder ready for scanned certificate attachment.',
    placeholderImage: '/assets/certificates/codemore-internship.png',
    verifiedStatus: 'Verified Internship',
    accent: 'blue',
  },
  {
    id: 'cert-tekloomy',
    title: 'Java Full Stack Development Internship',
    issuer: 'Tekloomy',
    category: 'Internship Selection / Offer',
    periodOrScope: 'Selected Nov 2026 • Started Nov 20, 2026',
    summary:
      'Selection and onboarding confirmation for the Tekloomy Java Full Stack Development Internship.',
    placeholderImage: '/assets/certificates/tekloomy-selection.png',
    verifiedStatus: 'Active Internship',
    accent: 'cyan',
  },
];

export const learningTopicsData: LearningTopic[] = [
  {
    id: 'learn-ds',
    title: 'Data Science',
    domain: 'Analytics & Insights',
    description:
      'Deepening statistical reasoning, exploratory data analysis, and reproducible data storytelling workflows.',
    focusAreas: ['Exploratory Analysis', 'Pandas Workflows', 'Statistical Thinking'],
    accent: 'cyan',
  },
  {
    id: 'learn-ml',
    title: 'Machine Learning',
    domain: 'Predictive Modeling',
    description:
      'Refining feature engineering, ensemble methods, cross-validation, and model evaluation metrics.',
    focusAreas: ['Scikit-learn', 'Random Forest', 'Model Evaluation'],
    accent: 'blue',
  },
  {
    id: 'learn-ai',
    title: 'Artificial Intelligence',
    domain: 'Intelligent Systems',
    description:
      'Exploring intelligent software integration, applied inference pipelines, and AI-assisted applications.',
    focusAreas: ['Applied AI', 'Intelligent Apps', 'Problem Solving'],
    accent: 'violet',
  },
  {
    id: 'learn-react',
    title: 'Advanced React Development',
    domain: 'Modern Frontend Architecture',
    description:
      'Mastering TypeScript patterns, motion choreography, performance profiling, and scalable component architecture.',
    focusAreas: ['React + TypeScript', 'Motion Systems', 'State Architecture'],
    accent: 'cyan',
  },
  {
    id: 'learn-backend',
    title: 'Backend Engineering',
    domain: 'Scalable Server Systems',
    description:
      'Strengthening REST API design, authentication security, database indexing, and clean modular services.',
    focusAreas: ['API Architecture', 'Node & Django', 'SQL & NoSQL Design'],
    accent: 'blue',
  },
  {
    id: 'learn-java',
    title: 'Java Full Stack Development',
    domain: 'Enterprise Engineering',
    description:
      'Advancing Java backend development with Spring MVC, Servlets, JDBC, and integrated full-stack workflows.',
    focusAreas: ['Java', 'Spring MVC', 'Servlets & JDBC'],
    accent: 'violet',
  },
];

// Dynamically verified statistics strictly grounded in explicit facts above (no fabricated clients/years/counts)
const uniqueSkillNamesCount = new Set(skillsData.map((s) => s.name)).size;

export const verifiedStats = [
  {
    id: 'stat-projects',
    value: projectsData.length,
    suffix: '',
    label: 'Featured Projects',
    sublabel: 'MERN, Django & ML Systems',
  },
  {
    id: 'stat-skills',
    value: uniqueSkillNamesCount,
    suffix: '+',
    label: 'Core Technologies',
    sublabel: 'Across 6 Engineering Domains',
  },
  {
    id: 'stat-training',
    value: 5,
    suffix: ' Mo',
    label: 'MERN On-Job Training',
    sublabel: 'SoftJS3 Pvt. Ltd.',
  },
  {
    id: 'stat-grad',
    value: 2026,
    suffix: '',
    label: 'B.Sc. CS Graduation',
    sublabel: 'SPPU • SDM Newasa',
  },
] as const;
