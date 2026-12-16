import type { PortfolioData } from '../types/portfolio';

/**
 * Central portfolio configuration for Lucky Brian.
 */
export const portfolioData: PortfolioData = {
  profile: {
    name: 'Lucky Brian',
    handle: 'LuckyBrian.dev',
    role: 'Full-Stack Developer',
    location: 'Nairobi, Kenya (Open to Remote)',
    timezone: 'UTC+3',
    availability: 'Open to Junior Full-Stack Roles & Internships',
    headline: "I'm a Nairobi-based full-stack developer who builds with Python, FastAPI, React, and PostgreSQL.",
    bio: 'Fresh out of Moringa School after completing a B.Ed. in Mathematics, Chemistry, and Special Needs Education at Machakos University. I like solving everyday problems with clear backend APIs and interfaces that anyone can use comfortably.',
    secondaryBio:
      'Outside of writing code, teaching practice taught me patience, how to listen closely, and how to break complicated ideas down into simple steps for teammates and users.',
    email: 'wekesabrian224@gmail.com',
    avatarUrl: '/images/lucky-brian.jpg',
    avatarAlt: 'Lucky Brian in Moringa School graduation gown and orange stole',
    avatarBadge: 'Moringa School · Class of 2026',
    resumeUrl: '/cv.html',
    snapshot: [
      { label: 'Based in', value: 'Nairobi, Kenya (UTC+3)' },
      { label: 'Core Stack', value: 'Python, FastAPI, React, PostgreSQL' },
      { label: 'Building Now', value: 'Junior Wallet & Soko-Wave' },
    ],
    stats: [
      { value: 'Moringa', label: 'SWE Grad (May–Nov 2026)' },
      { value: 'Machakos', label: 'B.Ed. Math, Chem & SNE' },
      { value: '4 Builds', label: 'Team & Solo Projects' },
      { value: 'Remote OK', label: 'Nairobi · Full-Time / Intern' },
    ],
    socials: [
      { label: 'GitHub', href: 'https://github.com/wekesabrian224-hash', platform: 'github' },
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/brian-wekesa-683533413/',
        platform: 'linkedin',
      },
    ],
  },

  values: {
    title: 'What I bring beyond the code',
    subtitle:
      'My path into software started in lecture halls and classrooms—and that shapes how I build, debug, and work on a team.',
    storyTitle: 'Why teaching & science shaped my engineering',
    storyParagraphs: [
      "Before joining Moringa School, I studied Mathematics, Chemistry, and Special Needs Education at Machakos University and spent time in real classrooms during my 2nd-year practicum and 3rd-year teaching practice.",
      'Working with learners of different abilities changed how I think about software. When I build a login form, a wallet dashboard, or a flight comparison flow, I naturally ask: is this clear for someone using it for the first time? What happens if something fails?',
      "I don't claim to know everything yet—I'm early in my career, hungry to learn from senior engineers, honest about what I know, and dependable when a team gives me ownership of a feature.",
    ],
    items: [
      {
        id: 'empathy-a11y',
        tag: 'Special Needs Education',
        title: 'Accessibility & user empathy first',
        description:
          'Trained to adapt materials for diverse learners, so I pay attention to readable contrast, keyboard navigation, clear error messages, and simple user flows.',
      },
      {
        id: 'analytical-rigor',
        tag: 'Math & Chemistry',
        title: 'Patient, structured debugging',
        description:
          'Years of solving multi-step math and chemistry problems trained me to isolate variables calmly instead of guessing when an API route or SQL query breaks.',
      },
      {
        id: 'clear-communication',
        tag: 'Teaching Practice',
        title: 'Clear communication in teams',
        description:
          'Standing in front of students taught me to explain technical ideas plainly, ask good questions early, and write commits and docs teammates can follow.',
      },
      {
        id: 'team-ownership',
        tag: 'Capstone & Group Builds',
        title: 'Reliable follow-through',
        description:
          'Whether wiring up a CesiumJS 3D globe for Anga360 or taking on frontend views in Soko-Wave, I focus on finishing my piece cleanly and unblocking others.',
      },
    ],
  },

  projects: [
    {
      id: 'anga360-flight-platform',
      title: 'Anga360 — Flight Comparison & Pickup Coordination',
      tagline: 'Helping travellers compare flights and keep airport pickup contacts synced via Trip Linking.',
      category: 'Full-Stack',
      year: '2026',
      featured: true,
      summary:
        'Built with my SDF-TFR18 capstone team at Moringa School. Instead of jumping across multiple airline tabs or calling repeatedly to ask if a plane has landed, travellers compare options and share live Trip Linking status with whoever is picking them up.',
      myContribution:
        'Integrated the CesiumJS 3D globe, built the login & registration pages, configured PWA support, and contributed to Trip Linking flows and FastAPI backend endpoints.',
      impact: 'Live full-stack capstone deployed across Vercel (React PWA) and Render (FastAPI + Supabase)',
      stack: ['React 19', 'Vite', 'Tailwind CSS', 'CesiumJS', 'PWA', 'Python', 'FastAPI', 'PostgreSQL', 'Supabase'],
      architectureHighlights: [
        'Added interactive 3D globe visualization using CesiumJS (vite-plugin-cesium) and configured offline-ready PWA installation via vite-plugin-pwa.',
        'Built login and registration pages on the frontend wired to FastAPI authentication routes using bcrypt hashing and PyJWT tokens.',
        'Contributed to Trip Linking workflows and FastAPI backend routes (app.py, auth.py, db.py) backed by Pydantic validation and psycopg queries on Supabase PostgreSQL.',
        'Deployed the frontend on Vercel (vercel.json) and the FastAPI backend on Render (render.yaml).',
      ],
      liveUrl: 'https://sdf-18-anga360.vercel.app/',
      repoUrl: 'https://github.com/Professor-Panic/SDF18-Anga360',
    },
    {
      id: 'junior-wallet',
      title: 'Junior Wallet — School Digital Money Platform',
      tagline: 'A 4-person team build helping school learners use and understand digital money safely.',
      category: 'Full-Stack',
      year: '2026',
      featured: true,
      summary:
        'Currently building this with three fellow developers for school environments, giving learners a simple, structured way to manage allowances and practice cashless digital transactions.',
      myContribution:
        'Co-designing the core wallet workflows, transaction validation rules, and learner-friendly UI in a 4-developer team (in active development).',
      impact: 'In progress — focused on safe, easy-to-follow digital money habits for school learners',
      stack: ['Python', 'FastAPI', 'React', 'JavaScript', 'PostgreSQL', 'REST APIs'],
      architectureHighlights: [
        'Designing straightforward wallet flows suited to students and school staff rather than complex adult banking dashboards.',
        'Structuring balance and transaction validation so invalid transfers or negative balances are rejected cleanly at the API layer.',
        'Collaborating across a 4-person team with shared API contracts and clean Git branch reviews.',
      ],
    },
    {
      id: 'soko-wave',
      title: 'Soko-Wave — Online Merchandise Storefront',
      tagline: 'A collaborative e-commerce web app for browsing and selling products online.',
      category: 'Frontend & DX',
      year: '2026',
      featured: true,
      summary:
        'A team storefront project (sokomarket) focused on giving local sellers and shoppers a clean, fast place to showcase and browse merchandise.',
      myContribution:
        'Leading the React and Vite frontend implementation—building responsive storefront pages, product cards, and navigation flows.',
      impact: 'Active team build practicing clean React component structure and Git pull-request reviews',
      stack: ['JavaScript', 'React', 'Vite', 'HTML5', 'CSS3', 'Git / GitHub'],
      architectureHighlights: [
        'Building the storefront views inside sokomarket with React, Vite, and modular JSX components.',
        'Working with teammates through GitHub branches, pull requests, and ESLint checks to avoid merge regressions.',
        'Keeping layouts responsive and straightforward so browsing products works well on mobile screens.',
      ],
      repoUrl: 'https://github.com/coodewizard31/Soko-wave',
    },
    {
      id: 'dungeon-remembers-cli',
      title: 'Dungeon-Master (The Dungeon Remembers) — Python CLI Adventure',
      tagline: 'A 5-level, choice-driven team CLI RPG where early decisions shape 4 possible endings.',
      category: 'Backend & Infra',
      year: '2026',
      featured: true,
      summary:
        'Team-built Python CLI adventure (collaborated on the group repository originally led by Victor Aseno) with zero external libraries, where early choices dynamically alter NPC dialogue, paths, and the final ending.',
      myContribution:
        'Collaborated in a team using Git feature branches and Jira-tracked tasks (KAN tickets) to build modular level flows, shared state logic, and CLI gameplay.',
      impact: 'Team Python 3 CLI project practicing OOP, shared GameState design, JSON saves, and Git/Jira collaboration',
      stack: ['Python 3', 'OOP & State Machines', 'JSON Persistence', 'CLI UX', 'Git / Jira Workflow'],
      architectureHighlights: [
        'Co-developed a centralized GameState class tracking inventory, boolean/string story flags, and numeric traits (trust, courage, curiosity).',
        'Split the team codebase cleanly into main.py, game_state.py, utils.py, and five isolated level files (levels/level1.py–level5.py) so teammates could work in parallel.',
        'Coordinated via feature branches linked to Jira tickets (KAN-4, KAN-6) from the team repo (victoraseno-coder/Dungeon_master) with JSON save/resume support.',
      ],
      repoUrl: 'https://github.com/wekesabrian224-hash/python_dungeon',
    },
  ],

  skillCategories: [
    {
      id: 'frontend',
      title: 'Frontend & UI',
      subtitle: 'Building responsive, accessible React interfaces that work smoothly on mobile and desktop.',
      skills: [
        { name: 'React', context: 'Hooks, Router, SPAs, PWAs', primary: true },
        { name: 'JavaScript (ES6+)', context: 'DOM, async/await, Fetch/Axios', primary: true },
        { name: 'Tailwind CSS', context: 'Responsive utility styling', primary: true },
        { name: 'TypeScript', context: 'Typed components & interfaces' },
        { name: 'HTML5 & CSS3', context: 'Semantic markup, Flexbox, Grid' },
        { name: 'Vite & CesiumJS', context: 'App builds & 3D map integration' },
      ],
    },
    {
      id: 'backend',
      title: 'Backend & APIs',
      subtitle: 'Writing structured Python APIs with clean validation and authentication.',
      skills: [
        { name: 'Python', context: 'OOP, CLI tools, web services', primary: true },
        { name: 'FastAPI', context: 'Async routes, Pydantic, OpenAPI', primary: true },
        { name: 'Flask', context: 'CRUD APIs, sessions, blueprints', primary: true },
        { name: 'Auth & Security', context: 'PyJWT, bcrypt hashing, validation' },
        { name: 'REST API Design', context: 'Clean routes, status codes, JSON' },
        { name: 'Uvicorn & Requests', context: 'ASGI serving & HTTP clients' },
      ],
    },
    {
      id: 'databases',
      title: 'Databases & Data',
      subtitle: 'Designing relational tables, writing SQL queries, and persisting application state.',
      skills: [
        { name: 'PostgreSQL', context: 'Relational schemas & joins', primary: true },
        { name: 'Supabase', context: 'Hosted Postgres & data layer', primary: true },
        { name: 'SQL', context: 'Queries, relations, migrations' },
        { name: 'SQLite', context: 'Lightweight local databases' },
        { name: 'psycopg / ORMs', context: 'Python database connections' },
        { name: 'JSON Persistence', context: 'Local save files & config' },
      ],
    },
    {
      id: 'devops',
      title: 'Workflow & Deployment',
      subtitle: 'Collaborating with Git, catching issues early, and shipping to the web.',
      skills: [
        { name: 'Git & GitHub', context: 'Branching, PRs, code reviews', primary: true },
        { name: 'Vercel & Render', context: 'Frontend & FastAPI hosting', primary: true },
        { name: 'ESLint', context: 'Keeping JS/React code tidy' },
        { name: 'Environment Config', context: 'dotenv, secrets, CORS setup' },
        { name: 'Linux / WSL CLI', context: 'Bash, virtualenvs, Python CLI' },
        { name: 'Agile Teamwork', context: 'Stand-ups & sprint planning' },
      ],
    },
  ],

  experience: [
    {
      id: 'moringa-school',
      role: 'Software Engineering Graduate (Full-Stack)',
      company: 'Moringa School',
      companyUrl: 'https://moringaschool.com',
      period: 'May 26 — Nov 27, 2026',
      location: 'Nairobi, Kenya',
      type: 'Bootcamp',
      summary:
        'Completed six months of intensive, project-based full-stack training—shipping individual labs, group projects, and a live capstone application.',
      highlights: [
        'Built and presented the Anga360 capstone platform combining React, Vite, CesiumJS, FastAPI, and Supabase PostgreSQL.',
        'Practiced REST API design, JWT + bcrypt authentication, SQL table relationships, and React state across 70+ GitHub repositories.',
        'Worked in daily agile stand-ups, sprint demos, and Git pull-request workflows with peer developers.',
      ],
      stack: ['Python', 'FastAPI', 'Flask', 'React', 'JavaScript', 'PostgreSQL', 'Git'],
    },
    {
      id: 'team-capstone-engineering',
      role: 'Full-Stack & Team Project Contributor',
      company: 'Anga360, Junior Wallet, Soko-Wave & Dungeon-Master Teams',
      period: '2026',
      location: 'Nairobi / Remote',
      type: 'Team Projects',
      summary:
        'Working alongside fellow developers to plan features, connect frontend pages to backend APIs, and ship working software.',
      highlights: [
        'Anga360: Integrated the CesiumJS 3D globe, PWA setup, login/registration pages, Trip Linking flows, and FastAPI endpoints.',
        'Junior Wallet: Co-building a school digital money platform in a 4-developer team.',
        'Soko-Wave: Leading the React + Vite frontend UI inside a shared Git workflow.',
        'Dungeon-Master: Collaborated in a Python CLI team build using Jira-tracked feature branches and modular level files.',
      ],
      stack: ['React', 'FastAPI', 'Python', 'Supabase', 'Tailwind CSS', 'Git / Jira'],
    },
    {
      id: 'independent-builds',
      role: 'Python & Backend API Builder',
      company: 'Independent GitHub Projects',
      companyUrl: 'https://github.com/wekesabrian224-hash',
      period: '2026 — Present',
      location: 'GitHub',
      type: 'Solo Projects',
      summary:
        'Building smaller backend APIs and utilities from scratch to strengthen fundamentals outside team assignments.',
      highlights: [
        'Created standalone Python REST APIs (shop-api, inventory-system, workout-api, task_management_system) to practice clean CRUD routing and SQL relations.',
      ],
      stack: ['Python', 'Flask', 'FastAPI', 'SQL', 'REST APIs'],
    },
    {
      id: 'machakos-university',
      role: 'B.Ed. Science / Special Needs Education (Math & Chem)',
      company: 'Machakos University',
      companyUrl: 'https://www.mksu.ac.ke',
      period: '2022 — 2026 (Pending Graduation)',
      location: 'Machakos, Kenya',
      type: 'Degree & Practicum',
      summary:
        'Studied Mathematics, Chemistry, and Special Needs Education—combining quantitative problem-solving with real classroom teaching experience.',
      highlights: [
        'Completed my 2nd-year Practicum and 3rd-year Teaching Practice, teaching Math & Chemistry and adapting lessons for diverse learners.',
        'Built strong habits in patience, clear explanation, and designing interfaces with accessibility (a11y) in mind.',
      ],
      stack: ['Mathematics', 'Chemistry', 'Teaching Practice', 'Accessibility (a11y)', 'Communication'],
    },
  ],

  contact: {
    heading: "Let's connect.",
    subheading:
      "I'm looking for a junior full-stack role, internship, or team where I can contribute, learn fast, and build useful software. Feel free to reach out directly.",
    responseTime: 'Usually replies within 24 hours',
  },
};
