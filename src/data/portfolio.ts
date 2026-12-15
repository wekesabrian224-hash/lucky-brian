import type { PortfolioData } from '../types/portfolio';

/**
 * Central portfolio configuration for Lucky Brian.
 * Update `email` (and optionally `contact.formEndpoint` or project `liveUrl`s) anytime.
 */
export const portfolioData: PortfolioData = {
  profile: {
    name: 'Lucky Brian',
    handle: 'LuckyBrian.dev',
    role: 'Full-Stack Developer',
    location: 'Nairobi, Kenya (Open to Remote)',
    timezone: 'UTC+3',
    availability: 'Open to Junior Full-Stack Roles & Remote Opportunities',
    headline: 'From FastAPI backends to responsive React interfaces, I ship software built for real users.',
    bio: 'Fresh Software Engineering graduate from Moringa School with a strong foundation in Python, FastAPI, Flask, JavaScript, React, and PostgreSQL. I enjoy turning real-world bottlenecks into clean APIs, relational data models, and intuitive web experiences.',
    secondaryBio:
      'Whether collaborating in agile Git teams or building modular CLI and REST systems solo, I care about readable code, authentication security, and shipping products that work reliably end to end.',
    email: 'wekesabrian224@gmail.com',
    avatarUrl: '/images/lucky-brian.jpg',
    avatarAlt: 'Lucky Brian in Moringa School graduation gown and orange stole',
    avatarBadge: 'Moringa School · SWE Graduate',
    resumeUrl: '/cv.html',
    stats: [
      { value: 'Graduate', label: 'Moringa School SWE' },
      { value: '4+ Apps', label: 'Anga360, Junior Wallet & more' },
      { value: 'Python + JS', label: 'FastAPI, Flask & React' },
      { value: '70+ Repos', label: 'Active GitHub Builder' },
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

  projects: [
    {
      id: 'anga360-flight-platform',
      title: 'Anga360 — Flight Comparison & Pickup Coordination',
      tagline: 'Unified flight search, fare comparison, and real-time Trip Linking for airport pickups.',
      category: 'Full-Stack',
      year: '2026',
      featured: true,
      summary:
        'Moringa School capstone built with the SDF-TFR18 engineering team. Travellers search, sort, and compare flight itineraries while Trip Linking keeps pickup contacts synced with flight alerts. Contributed the CesiumJS 3D globe integration, login/registration pages, PWA setup, Trip Linking UI, and FastAPI backend endpoints.',
      impact: 'Capstone full-stack build combining 3D CesiumJS globe, PWA support, FastAPI APIs, and PostgreSQL',
      stack: ['React 19', 'Vite', 'Tailwind CSS', 'CesiumJS', 'PWA', 'Python', 'FastAPI', 'PostgreSQL', 'Supabase'],
      architectureHighlights: [
        'Integrated the interactive CesiumJS 3D globe (vite-plugin-cesium) and Progressive Web App (vite-plugin-pwa) configuration for installable cross-device flight tracking.',
        'Built user login and registration interfaces and contributed to Trip Linking flows connected to FastAPI auth and PostgreSQL endpoints.',
        'Secured user sessions with bcrypt password hashing and PyJWT token authentication backed by Pydantic validation and psycopg queries.',
        'Configured split production deployments using Vercel (vercel.json) for the Vite PWA frontend and Render (render.yaml) for the FastAPI service.',
      ],
      liveUrl: 'https://sdf-18-anga360.vercel.app/',
      repoUrl: 'https://github.com/Professor-Panic/SDF18-Anga360',
      preview: {
        kind: 'browser',
        header: 'sdf-18-anga360.vercel.app',
        badge: 'Trip Linked',
        badgeTone: 'ok',
        lines: [
          { left: 'NBO -> LHR · Compare Fares', right: 'FastAPI + Cesium' },
          { left: 'Pickup Contact Sync', right: 'JWT Verified' },
        ],
      },
    },
    {
      id: 'junior-wallet',
      title: 'Junior Wallet — School Digital Money Platform',
      tagline: '4-person team build helping school learners manage and use digital money safely.',
      category: 'Full-Stack',
      year: '2026',
      featured: true,
      summary:
        'Collaborative 4-developer project aimed at schools to introduce learners to cashless digital money workflows, guided allowance tracking, and clear transaction history.',
      impact: 'Designed in a 4-engineer team with school-focused learner safety and strict transaction validation',
      stack: ['Python', 'FastAPI', 'React', 'JavaScript', 'PostgreSQL', 'REST APIs'],
      architectureHighlights: [
        'Designing learner-friendly wallet workflows in a 4-person team tailored to school environments and student usability.',
        'Modeled account balances and transaction rules to keep digital money records accurate, traceable, and resistant to invalid mutations.',
        'Focused on accessible, intuitive interfaces so students and school staff can monitor balances and activity effortlessly.',
      ],
      preview: {
        kind: 'browser',
        header: 'junior-wallet.app (4-dev team)',
        badge: 'School Fintech',
        badgeTone: 'accent',
        lines: [
          { left: 'Learner Wallet · Digital Money', right: '4-Dev Team' },
          { left: 'POST /transactions', right: 'Validated' },
        ],
      },
    },
    {
      id: 'soko-wave',
      title: 'Soko-Wave — Online Merchandise & E-Commerce Platform',
      tagline: 'Collaborative team storefront for browsing, showcasing, and selling products online.',
      category: 'Frontend & DX',
      year: '2026',
      featured: true,
      summary:
        'Team-built e-commerce web application (sokomarket) where I focus primarily on the frontend engineering—building responsive storefront pages and product browsing flows.',
      impact: 'Leading frontend React/Vite UI implementation inside a multi-developer Git PR workflow',
      stack: ['JavaScript', 'React', 'Vite', 'HTML5', 'CSS3', 'Git / GitHub'],
      architectureHighlights: [
        'Driving frontend implementation inside sokomarket using React, Vite, and modular JSX components for product catalog and UI state.',
        'Collaborating across teammates via GitHub feature branches, pull requests, and ESLint checks to keep code consistent.',
        'Focusing on responsive storefront layouts and smooth client-side navigation for fast product discovery.',
      ],
      repoUrl: 'https://github.com/coodewizard31/Soko-wave',
      preview: {
        kind: 'browser',
        header: 'sokomarket / storefront',
        badge: 'Team Build',
        badgeTone: 'warm',
        lines: [
          { left: 'Catalog · Merch & Products', right: 'React + Vite' },
          { left: 'Branch Workflow', right: 'PR Reviewed' },
        ],
      },
    },
    {
      id: 'dungeon-remembers-cli',
      title: 'The Dungeon Remembers — Stateful Python CLI Adventure',
      tagline: 'A 5-level, choice-driven terminal RPG with persistent memory and 4 branching endings.',
      category: 'Backend & Infra',
      year: '2026',
      featured: true,
      summary:
        'Modular Python CLI game with zero external dependencies where early player decisions dynamically alter NPC dialogue, unlockable paths, and which of 4 endings the protagonist reaches.',
      impact: 'Zero-dependency Python state engine with JSON save/load persistence across 5 modular levels',
      stack: ['Python 3', 'OOP & State Machines', 'JSON Persistence', 'CLI UX', 'Modular Architecture'],
      architectureHighlights: [
        'Designed a centralized GameState engine tracking inventory, boolean/string story flags, and numeric personality traits (trust, courage, curiosity).',
        'Separated game loop (main.py), persistence (game_state.py), terminal helpers (utils.py), and 5 isolated level modules (levels/level1.py–level5.py).',
        'Implemented deterministic ending calculation in level5 weighted by accumulated player traits and milestone flags, plus JSON save/resume support.',
      ],
      repoUrl: 'https://github.com/wekesabrian224-hash/python_dungeon',
      preview: {
        kind: 'terminal',
        header: 'python main.py',
        badge: '5 Levels',
        badgeTone: 'accent',
        lines: [
          { left: '$ python main.py --load save.json' },
          { left: '[Level 3] trust:+2  courage:+1  flags:2' },
        ],
      },
    },
  ],

  skillCategories: [
    {
      id: 'frontend',
      title: 'Frontend & UI Systems',
      subtitle: 'Responsive, component-driven interfaces with clean routing and state flow.',
      skills: [
        { name: 'React', context: 'Hooks, Router, SPAs, PWAs', primary: true },
        { name: 'JavaScript (ES6+)', context: 'DOM, async/await, Fetch/Axios', primary: true },
        { name: 'Tailwind CSS', context: 'Responsive utility styling', primary: true },
        { name: 'TypeScript', context: 'Typed components & interfaces' },
        { name: 'HTML5 & CSS3', context: 'Semantic markup, Flexbox, Grid' },
        { name: 'Vite & CesiumJS', context: 'Modern builds & 3D map views' },
      ],
    },
    {
      id: 'backend',
      title: 'Backend & API Engineering',
      subtitle: 'Structured REST services, validation, authentication, and Python systems.',
      skills: [
        { name: 'Python', context: 'OOP, CLI apps, API services', primary: true },
        { name: 'FastAPI', context: 'Async routes, Pydantic, OpenAPI', primary: true },
        { name: 'Flask', context: 'CRUD APIs, sessions, blueprints', primary: true },
        { name: 'JWT & Auth', context: 'PyJWT, bcrypt hashing, RBAC' },
        { name: 'REST API Design', context: 'Status codes, contracts, JSON' },
        { name: 'Uvicorn & Requests', context: 'ASGI serving & API integration' },
      ],
    },
    {
      id: 'databases',
      title: 'Databases & Data Modeling',
      subtitle: 'Relational schema design, SQL queries, and cloud database integration.',
      skills: [
        { name: 'PostgreSQL', context: 'Relational schemas & joins', primary: true },
        { name: 'Supabase', context: 'Managed Postgres & backend data', primary: true },
        { name: 'SQL', context: 'Queries, relations, migrations' },
        { name: 'SQLite', context: 'Local relational prototyping' },
        { name: 'psycopg / ORMs', context: 'Python DB drivers & modeling' },
        { name: 'JSON Persistence', context: 'Local state & config storage' },
      ],
    },
    {
      id: 'devops',
      title: 'Tooling, Collaboration & Deployment',
      subtitle: 'Version control workflows, code quality, and shipping web apps to the cloud.',
      skills: [
        { name: 'Git & GitHub', context: 'Branching, PRs, team workflows', primary: true },
        { name: 'Vercel & Render', context: 'Frontend & FastAPI cloud deploys', primary: true },
        { name: 'ESLint & Tooling', context: 'Linting & clean code checks' },
        { name: 'Environment Config', context: 'dotenv, secrets, CORS setup' },
        { name: 'Linux / CLI', context: 'Bash, virtualenvs, Python CLI' },
        { name: 'Agile Sprints', context: 'Stand-ups, Jira/Git tracking' },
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
      type: 'Education',
      summary:
        'Completed an intensive, project-driven Software Engineering program focused on full-stack web architecture, relational databases, and collaborative software delivery.',
      highlights: [
        'Built and defended the Anga360 capstone platform combining a React + Vite frontend with a Python FastAPI backend and Supabase PostgreSQL database.',
        'Mastered REST API design, JWT + bcrypt user authentication, SQL table relationships, and frontend state management across 60+ hands-on repositories.',
        'Practiced daily agile stand-ups, sprint planning, and Git pull-request workflows in multi-developer cohorts.',
      ],
      stack: ['Python', 'FastAPI', 'Flask', 'React', 'JavaScript', 'PostgreSQL', 'Git'],
    },
    {
      id: 'team-capstone-engineering',
      role: 'Full-Stack & Team Project Contributor',
      company: 'Anga360, Junior Wallet & Soko-Wave Teams',
      period: '2026',
      location: 'Nairobi / Remote',
      type: 'Team Builds',
      summary:
        'Collaborated with peer engineers to scope, architect, and ship multi-feature full-stack web applications from problem statement to cloud deployment.',
      highlights: [
        'Co-built Anga360 (flight comparison & Trip Linking pickup coordination), integrating the CesiumJS 3D globe, PWA setup, login/registration pages, and FastAPI backend endpoints.',
        'Co-building Junior Wallet in a 4-developer team to help school learners manage and use digital money safely.',
        'Leading frontend React + Vite implementation on Soko-Wave (sokomarket) within a multi-developer Git PR workflow.',
      ],
      stack: ['React', 'FastAPI', 'Supabase', 'Tailwind CSS', 'Vercel', 'Render'],
    },
    {
      id: 'independent-builds',
      role: 'Python & Backend Systems Builder',
      company: 'Independent & Open-Source Projects',
      companyUrl: 'https://github.com/wekesabrian224-hash',
      period: '2026 — Present',
      location: 'GitHub',
      type: 'Projects',
      summary:
        'Designed and shipped solo backend APIs and stateful CLI applications to sharpen systems thinking, data modeling, and code quality.',
      highlights: [
        'Built standalone Python REST APIs (shop-api, inventory-system, workout-api, task_management_system) with clean CRUD contracts and SQL modeling.',
        'Engineered The Dungeon Remembers, a 5-level Python CLI RPG featuring a persistent GameState engine, trait weighting, and JSON save/load.',
      ],
      stack: ['Python', 'Flask', 'FastAPI', 'SQL', 'CLI', 'REST APIs'],
    },
    {
      id: 'machakos-university',
      role: 'B.Ed. Science / Special Needs Education (Math & Chem)',
      company: 'Machakos University',
      companyUrl: 'https://www.mksu.ac.ke',
      period: '2022 — 2026 (Pending Graduation)',
      location: 'Machakos, Kenya',
      type: 'Education & Practicum',
      summary:
        'Built an analytical STEM foundation in Mathematics and Chemistry paired with Special Needs Education, field practicum, and classroom teaching practice.',
      highlights: [
        'Completed 2nd-year Practicum and 3rd-year Teaching Practice—delivering structured Mathematics & Chemistry lessons and adapting materials for diverse learning needs.',
        'Applied mathematical logic and structured scientific analysis that translate directly into backend data modeling and debugging.',
        'Developed a deep commitment to inclusive design and accessibility (a11y)—building clear, usable web interfaces for diverse users.',
      ],
      stack: ['Mathematics', 'Chemistry', 'Teaching Practice', 'Accessibility (a11y)', 'Communication'],
    },
  ],

  contact: {
    heading: "Let's build something together.",
    subheading:
      'Open to junior full-stack roles, internships, and remote engineering teams. If you are hiring or collaborating on Python, FastAPI, or React products, let us connect.',
    responseTime: 'Usually replies within 24 hours',
  },
};
