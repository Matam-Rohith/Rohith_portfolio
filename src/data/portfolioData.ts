import imgServiceOps from '@/assets/images/serviceops_ui_1790954385989.jpg';
import imgItHelpdesk from '@/assets/images/it_helpdesk_ui_1790954370447.jpg';
import imgBudgetTracker from '@/assets/images/budget_tracker_ui_1790954355576.jpg';
import imgEcommerceAnalytics from '@/assets/images/project_analytics_dashboard_1790870998813.jpg';
import imgLibraryApi from '@/assets/images/project_library_api_1790871523997.jpg';
import imgCricketAnalytics from '@/assets/images/cricket_analytics_board_1790916145175.jpg';
import imgTalentFlowHrm from '@/assets/images/talentflow_hrm_portal_1790916157438.jpg';
import imgUrlShortener from '@/assets/images/url_shortener_service_1790916183672.jpg';
import imgNotesApp from '@/assets/images/notes_app_interface_1790916198135.jpg';
import imgSmsSpam from '@/assets/images/sms_spam_detector_1790916224824.jpg';
import imgSmartParking from '@/assets/images/smart_parking_sensor_1790916266115.jpg';

export type PortfolioRole =
  | 'all'
  | 'software-development'
  | 'it-support'
  | 'qa-testing'
  | 'ai-data';

export interface RoleFilterOption {
  id: PortfolioRole;
  label: string;
  shortLabel: string;
  summary: string;
}

export const ROLE_FILTERS: RoleFilterOption[] = [
  {
    id: 'all',
    label: 'All Projects',
    shortLabel: 'All',
    summary: 'Complete selection across software engineering, ITSM, QA workflows, and applied AI.',
  },
  {
    id: 'software-development',
    label: 'Software Development',
    shortLabel: 'Software Dev',
    summary: 'Full-stack web applications, REST APIs, database schemas, and TypeScript frontends.',
  },
  {
    id: 'it-support',
    label: 'IT Support & ITSM',
    shortLabel: 'IT Support & ITSM',
    summary: 'ITIL service desk workflows, SLA tracking, ticket triage, approval gates, and troubleshooting.',
  },
  {
    id: 'qa-testing',
    label: 'QA & Testing',
    shortLabel: 'QA & Testing',
    summary: 'Projects featuring documented validation suites, state-machine checks, and structured defect flows.',
  },
  {
    id: 'ai-data',
    label: 'AI & Data Analytics',
    shortLabel: 'AI & Data',
    summary: 'RFM customer analytics, NLP spam classification, computer vision, and forecasting dashboards.',
  },
];

export const PROFILE_INFO = {
  name: 'Matam Rohith',
  monogram: 'MR.',
  eyebrow: 'Computer Science Graduate · Class of 2026',
  availability: 'Available for opportunities',
  location: 'Hyderabad, India',
  relocation: 'Open to relocation & remote opportunities',
  email: 'matamrohith01@gmail.com',
  github: 'https://github.com/Matam-Rohith',
  linkedin: 'https://www.linkedin.com/in/matam-rohith-1418ab1b4/',
  credly: 'https://www.credly.com/users/matam-rohith',
  resumeUrl: 'https://drive.google.com/file/d/13jCvjh85efBynPjkjZyho01H79My-U4m/view?usp=sharing',
  portraitUrl: '/lovable-uploads/white profile.jpg',
};

export interface ProjectCaseStudy {
  overview: string;
  problemStatement: string;
  objective: string;
  contribution: string;
  mainFeatures: string[];
  systemArchitecture: string;
  databaseDesign?: string;
  implementationDecisions: string[];
  technicalChallenges: string[];
  testingAndValidation: string[];
  knownLimitations: string[];
  futureImprovements: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  oneLineDescription: string;
  category: 'ITSM & Full-Stack' | 'Full-Stack' | 'Backend & API' | 'Data Analytics' | 'AI / ML' | 'ITSM & Security' | 'Embedded / IoT';
  technologies: string[];
  image?: string;
  previewType?: 'image' | 'homedesk-lab' | 'logsentinel-soc' | 'requirements-portal' | 'gesture-vision';
  liveDemoUrl?: string;
  githubUrl?: string;
  displayUrl?: string;
  featuredRank?: 1 | 2 | 3 | 4 | 5;
  roles: Exclude<PortfolioRole, 'all'>[];
  caseStudy: ProjectCaseStudy;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'serviceops-itil-platform',
    title: 'ServiceOps — ITIL Service Management & Support Platform',
    tagline: 'ITIL v4 Service Operations, Incident Triage & SLA Governance',
    oneLineDescription:
      'ITIL-aligned service management platform with Impact × Urgency priority calculation, server-side SLA monitoring, and change request approval workflows.',
    category: 'ITSM & Full-Stack',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Node.js / Express', 'PostgreSQL'],
    image: imgServiceOps,
    previewType: 'image',
    liveDemoUrl: 'https://serviceops-itil-service-management-support-platfo-189251894547.asia-southeast1.run.app/',
    githubUrl: 'https://github.com/Matam-Rohith/ServiceOps---ITIL-Service-Management-Support-Platform',
    displayUrl: 'serviceops.cloud.run/command-center',
    featuredRank: 1,
    roles: ['software-development', 'it-support', 'qa-testing'],
    caseStudy: {
      overview:
        'ServiceOps is an internal IT Service Management and enterprise support platform designed around ITIL v4 practices to coordinate incident resolution, hardware/software request fulfillment, SLA compliance tracking, and infrastructure change approvals.',
      problemStatement:
        'Internal IT desks often struggle with uncalibrated ticket urgency where minor issues are marked critical, client-side SLA timers that drift without validation, overwritten updates when two agents triage the same ticket, and isolated workarounds that never reach a Known Error Database (KEDB).',
      objective:
        'Build a structured service operations platform enforcing deterministic ITIL priority calculation, reliable SLA countdowns, role-based access control, and traceable lifecycle transitions across Incidents, Service Requests, Problems, and Change Requests.',
      contribution:
        'Designed and built the complete frontend application, REST API layer, relational data model, ITIL priority matrix logic, SLA state tracking, and containerized deployment configuration.',
      mainFeatures: [
        'Deterministic Impact × Urgency priority matrix preventing manual severity inflation',
        'Server-validated SLA response and resolution countdowns with escalation states',
        'ITIL v4 Incident, Problem, Change Request, and Service Catalog workflows',
        'Optimistic concurrency checks and structured agent handoff notes',
        'Recharts operational dashboard visualizing queue distribution and 7-day SLA trends',
      ],
      systemArchitecture:
        'Built as a decoupled React + TypeScript single-page application communicating with a typed REST API server (Node.js/Express and Drizzle ORM with PostgreSQL support, alongside a Spring Boot 3 / Java 21 architecture specification in the repository).',
      databaseDesign:
        'Normalized relational schema separating users/roles, tickets (incidents, requests, changes), SLA policy definitions, audit logs, and KEDB entries with foreign-key constraints and timestamped state transitions.',
      implementationDecisions: [
        'Computed priority strictly from Impact and Urgency rather than allowing arbitrary requester priority overrides',
        'Centralized SLA policy rules in shared backend configuration so client views and API checks stay consistent',
        'Used Tailwind CSS design tokens and Recharts for scannable queue telemetry without heavy UI libraries',
      ],
      technicalChallenges: [
        'Preventing concurrent agent updates from silently overwriting ticket status transitions',
        'Keeping countdown timers accurate across timezone differences and browser tab throttling',
      ],
      testingAndValidation: [
        'TypeScript static type checking (`tsc --noEmit`) across frontend and server schemas',
        'End-to-end verification of incident creation, priority matrix calculation, SLA state changes, and change approval flows',
      ],
      knownLimitations: [
        'Designed as a portfolio engineering platform without live enterprise Active Directory or email SMTP relay integration',
        'Sample seed records are used for immediate demonstration on first launch',
      ],
      futureImprovements: [
        'Add webhook notifications for Slack/Microsoft Teams on P1 SLA escalations',
        'Integrate automated email-to-ticket ingestion and attachment scanning',
      ],
    },
  },
  {
    id: 'homedesk-itsm-lab',
    title: 'HomeDesk — ITSM Lab',
    tagline: 'Tier 1/2 Help Desk Triage, Approval Gates & SOP Lab',
    oneLineDescription:
      'Interactive IT Service Management and help desk lab modeled on Zammad/GLPI workflows across 6 queues, SLA policies, and 26 realistic troubleshooting tickets.',
    category: 'ITSM & Security',
    technologies: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Vite 6', 'ITIL v4 SLA Matrix', 'CSV / Markdown Export'],
    previewType: 'homedesk-lab',
    liveDemoUrl: 'https://home-helpdesk-itsm-lab.vercel.app',
    githubUrl: 'https://github.com/Matam-Rohith/home-helpdesk-itsm-lab',
    displayUrl: 'home-helpdesk-itsm-lab.vercel.app',
    featuredRank: 2,
    roles: ['it-support', 'software-development', 'qa-testing'],
    caseStudy: {
      overview:
        'HomeDesk ITSM Lab is an interactive IT Service Management and technical troubleshooting lab modeled after open-source Zammad and GLPI service desks, featuring 26 realistic lab tickets across networking, hardware, IAM, software, home lab infrastructure, and security.',
      problemStatement:
        'Entry-level IT support and ITSM practitioners rarely get a realistic environment to practice multi-queue ticket routing, SLA breach analysis, approval gates, and SOP documentation using authentic infrastructure incidents.',
      objective:
        'Create a zero-setup, realistic ITSM workspace demonstrating Tier 1 and Tier 2 troubleshooting workflows, approval governance, SLA escalation tracking, and root-cause documentation.',
      contribution:
        'Architected the ticket engine, 6 service queues (`NET`, `HW`, `IAM`, `SW`, `LAB`, `SEC`), Impact × Urgency priority matrix, `APR-01` through `APR-04` approval rules, 26 technical lab scenarios, SOP knowledge base, and report export utilities.',
      mainFeatures: [
        'Six service queues (`NET`, `HW`, `IAM`, `SW`, `LAB`, `SEC`) with queue ownership and routing',
        'Automatic `P1 Critical` to `P4 Low` priority matrix and `15m`–`72h` SLA policy tracking',
        'Multi-stage approval gates (`APR-01`–`APR-04`) for hardware procurement, privileged IAM elevation, firewall/VLAN changes, and SaaS licenses',
        '26 realistic incidents covering WireGuard MTU/NAT drops, OPNsense mDNS VLAN printing, Authentik OIDC loops, BitLocker TPM recovery, and P1 ZFS NVMe post-mortem (`INC-1012`)',
        'One-click export of Markdown lab reports and CSV ticket logs plus 5 operational SOPs',
      ],
      systemArchitecture:
        'Client-side React 19 + TypeScript application built with Vite 6 and Tailwind CSS v4. Uses a deterministic ticket state store persisted to browser `localStorage` with a one-click baseline reset.',
      databaseDesign:
        'Typed in-browser relational entity model linking tickets, queue metadata, SLA tier policies (`24/7` vs `8x5` coverage), approval gates, public/internal reply logs, and SOP articles.',
      implementationDecisions: [
        'Used browser `localStorage` persistence with baseline reset so reviewers and hiring managers can test approval sign-offs and ticket triage immediately without login friction',
        'Modeled realistic infrastructure root causes (VLAN tagging, MTU fragmentation, OIDC redirect loops) to reflect genuine Tier 1/2 support workflows',
      ],
      technicalChallenges: [
        'Accurately modeling elapsed SLA time vs business-hour (`8x5`) vs `24/7` coverage windows cleanly in TypeScript',
        'Keeping Markdown and CSV export formatting clean across multi-line troubleshooting logs',
      ],
      testingAndValidation: [
        'Strict TypeScript compilation (`tsc --noEmit`) and ESLint checks (`npm run lint`)',
        'Verified production build (`npm run build`) and manual walkthrough of approval gates, ticket resolution, and CSV/Markdown exports',
      ],
      knownLimitations: [
        'State is stored locally per browser (`localStorage`) rather than synced to a remote database',
        'Simulated network/infrastructure tickets rather than live SNMP/syslog ingestion',
      ],
      futureImprovements: [
        'Optional backend persistence via REST API for multi-user lab sessions',
        'Interactive diagnostic command checklist attached to network and IAM tickets',
      ],
    },
  },
  {
    id: 'it-helpdesk-portal',
    title: 'IT Help Desk Portal',
    tagline: 'Role-Based Support Ticketing & Queue Management',
    oneLineDescription:
      'Full-stack IT support ticketing system supporting Employee, Support Engineer, and Administrator workflows with internal notes and audit trails.',
    category: 'ITSM & Full-Stack',
    technologies: ['React 18', 'TypeScript', 'Express', 'Tailwind CSS', 'React Router', 'CSV Export'],
    image: imgItHelpdesk,
    previewType: 'image',
    liveDemoUrl: 'https://it-helpdesk-portal-khaki.vercel.app/login',
    githubUrl: 'https://github.com/Matam-Rohith/it-helpdesk-portal',
    displayUrl: 'it-helpdesk-portal-khaki.vercel.app',
    featuredRank: 3,
    roles: ['software-development', 'it-support', 'qa-testing'],
    caseStudy: {
      overview:
        'IT Help Desk Portal is a full-stack enterprise support ticketing application built with React, TypeScript, and Express, enabling structured collaboration between employees, support engineers, and system administrators.',
      problemStatement:
        'Ad-hoc email or chat-based IT support requests lose visibility, lack clear ownership, mix internal technician notes with user-facing replies, and fail to preserve an audit trail.',
      objective:
        'Deliver a role-separated help desk application with queue claiming, assignment, public vs. internal technician comments, multi-attribute sorting, and CSV reporting.',
      contribution:
        'Implemented the React 18 SPA, role-based route protection, Express REST API endpoints, threaded conversation model, audit trail logging, and Vercel/Render deployment setup.',
      mainFeatures: [
        'Three distinct role views: Employee (submit/track), Support Engineer (claim/resolve), and System Admin (reassign/analytics)',
        'Threaded ticket discussions separating public replies from private internal IT staff notes',
        'Immutable audit timeline tracking status updates, reassignments, and resolution notes',
        'Multi-attribute filtering, multi-column sorting, and CSV export for reporting',
      ],
      systemArchitecture:
        'React 18 + TypeScript + React Router v6 frontend paired with an Express REST API server (`server.ts` locally and serverless API handler on Vercel).',
      databaseDesign:
        'Structured ticket, user, comment (public/internal flag), and audit event schemas persisted in-memory on the Express service for frictionless demo evaluation.',
      implementationDecisions: [
        'Included quick-fill role login options on the login view so evaluators can switch between Employee, Support Engineer, and Admin views immediately',
        'Separated internal technician notes at the API level so employee payloads never expose staff-only troubleshooting notes',
      ],
      technicalChallenges: [
        'Enforcing strict role permissions across both Express endpoints and React Router views',
        'Synchronizing multi-column sort and filter state cleanly across mobile card views and desktop tables',
      ],
      testingAndValidation: [
        'TypeScript build verification and ESLint checks (`--max-warnings 0`)',
        'Verified ticket lifecycle transitions, role isolation for internal notes, and CSV export output',
      ],
      knownLimitations: [
        'Uses in-memory backend storage on the Express server, meaning data resets when the serverless function cold-starts',
      ],
      futureImprovements: [
        'Connect PostgreSQL persistence for durable ticket history across server restarts',
        'Add email notifications on ticket assignment and resolution',
      ],
    },
  },
  {
    id: 'personal-budget-tracker',
    title: 'Personal Budget Tracker',
    tagline: 'Expense Telemetry, Monthly Ceilings & Supabase SQL',
    oneLineDescription:
      'Personal finance and budgeting application tracking income, categorized expenses, monthly spending thresholds, and CSV audit exports.',
    category: 'Full-Stack',
    technologies: ['JavaScript', 'HTML5 / CSS3', 'Express', 'Supabase', 'PostgreSQL', 'GitHub Pages'],
    image: imgBudgetTracker,
    previewType: 'image',
    liveDemoUrl: 'https://matam-rohith.github.io/personal_budget_tracker/',
    githubUrl: 'https://github.com/Matam-Rohith/personal_budget_tracker',
    displayUrl: 'matam-rohith.github.io/personal_budget_tracker',
    featuredRank: 4,
    roles: ['software-development'],
    caseStudy: {
      overview:
        'Personal Budget Tracker is a responsive personal finance management web application for logging income and expenses, enforcing monthly category budgets, and exporting transaction audit trails.',
      problemStatement:
        'Many lightweight expense trackers lack per-category monthly spending limits, clear variance alerts, and clean relational constraints to prevent duplicate budget definitions.',
      objective:
        'Provide an intuitive, reliable expense and budget management tool backed by a clean relational SQL schema and client-side responsiveness.',
      contribution:
        'Built the responsive UI, transaction and category budget workflows, threshold warning logic, Express server wrapper, and Supabase PostgreSQL migration script.',
      mainFeatures: [
        'Income and expense logging with real-time net balance and category totals',
        'Monthly category spending ceilings with visual threshold warnings',
        'Relational Supabase schema (`profiles`, `transactions`, `budgets`) with check constraints',
        'Exportable CSV audit trails for offline spreadsheet review',
      ],
      systemArchitecture:
        'Modular JavaScript/HTML5/CSS3 frontend paired with Supabase authentication/PostgreSQL storage and an Express static/API server.',
      databaseDesign:
        'Three relational PostgreSQL tables (`profiles`, `transactions`, `budgets`) linked to `auth.users(id)` with `ON DELETE CASCADE`, positive amount `CHECK` constraints, and `UNIQUE (user_id, category, month, year)` enforcement.',
      implementationDecisions: [
        'Enforced positive amounts and valid month/year bounds directly at the PostgreSQL schema level',
        'Kept the UI lightweight without heavy chart bundle overhead for instant page loads',
      ],
      technicalChallenges: [
        'Handling month-over-month budget rollovers without duplicating category ceiling entries',
        'Ensuring CSV exports escape commas and descriptions safely',
      ],
      testingAndValidation: [
        'Verified SQL constraint behavior (`amount > 0`, unique budget per user/category/month/year)',
        'Tested transaction creation, deletion, warning thresholds, and CSV export across mobile and desktop viewports',
      ],
      knownLimitations: [
        'Static GitHub Pages build runs client-side unless configured with Supabase environment credentials',
      ],
      futureImprovements: [
        'Add recurring subscription schedules and multi-currency conversion support',
      ],
    },
  },
  {
    id: 'ecommerce-sales-customer-analytics',
    title: 'E-Commerce Sales & Customer Analytics',
    tagline: 'RFM Segmentation, CLV & Revenue Forecasting Platform',
    oneLineDescription:
      'Business intelligence platform analyzing 1,800 orders and 120 customers using RFM segmentation, CLV cohorts, and seasonal sales forecasting.',
    category: 'Data Analytics',
    technologies: ['React', 'Chart.js', 'Express', 'Python / Pandas', 'SQL', 'Vercel'],
    image: imgEcommerceAnalytics,
    previewType: 'image',
    liveDemoUrl: 'https://ecommerce-sales-customer-analytics-pearl.vercel.app/',
    githubUrl: 'https://github.com/Matam-Rohith/ecommerce-sales-customer-analytics',
    displayUrl: 'ecommerce-sales-customer-analytics-pearl.vercel.app',
    featuredRank: 5,
    roles: ['ai-data', 'software-development'],
    caseStudy: {
      overview:
        'RetailIQ is a business intelligence and customer analytics dashboard transforming transactional retail records (1,800 orders, 120 customers, 20 products, 10 metropolitan hubs) into RFM customer cohorts, profitability views, and revenue forecasts.',
      problemStatement:
        'Raw order tables rarely surface which customer cohorts drive recurring margin, which segments are at churn risk, or how regional seasonality shifts revenue.',
      objective:
        'Combine SQL/Python analytical modeling with an interactive React and Chart.js dashboard so business teams can inspect KPIs, RFM segments, and regional sales performance.',
      contribution:
        'Designed the star-schema analytical dataset, Python RFM and forecasting calculations, Express API routes, and Chart.js visualization dashboard.',
      mainFeatures: [
        'Recency, Frequency, Monetary (RFM) scoring and customer retention cohort breakdown',
        'Customer Lifetime Value (CLV) and gross margin profitability analysis',
        'Seasonal revenue trend forecasting and anomaly inspection',
        'Interactive Chart.js charts filterable by region, product category, and timeframe',
      ],
      systemArchitecture:
        'React frontend with `react-chartjs-2` consuming analytical endpoints served by Express and pre-computed Python/Pandas RFM and forecasting pipelines.',
      databaseDesign:
        '5-table Star Schema (Orders fact table joined with Customers, Products, Geography, and Calendar dimensions) designed for clean SQL aggregations.',
      implementationDecisions: [
        'Pre-aggregated heavy RFM and cohort metrics in SQL/Python so frontend chart interactions stay responsive',
        'Used Chart.js with tabular numerals for clear financial and cohort comparisons',
      ],
      technicalChallenges: [
        'Calibrating RFM quintile boundaries on skewed order frequencies so high-value repeat buyers separate cleanly from one-time shoppers',
      ],
      testingAndValidation: [
        'Validated SQL cohort totals against Python Pandas DataFrame aggregations across all 1,800 sample orders',
        'Verified production Vite build and live Vercel deployment',
      ],
      knownLimitations: [
        'Analyzes a curated 1,800-order retail dataset rather than a live streaming e-commerce webhook feed',
      ],
      futureImprovements: [
        'Support direct CSV/Parquet order upload with automated schema mapping',
      ],
    },
  },
  // ── Remaining Verified Projects (View All Projects) ─────────────────────
  {
    id: 'libra-library-system',
    title: 'Libra — Library Management System',
    tagline: 'JWT Circulation Desk, Fine Ledger & Open Library Integration',
    oneLineDescription:
      'Full-stack library circulation platform with JWT authentication, 50-book catalog, automated overdue fine calculation, and Open Library import.',
    category: 'Full-Stack',
    technologies: ['Node.js', 'TypeScript', 'Express', 'JWT', 'bcryptjs', 'Open Library API'],
    image: imgLibraryApi,
    previewType: 'image',
    liveDemoUrl: 'https://library-ten-taupe-32.vercel.app/',
    githubUrl: 'https://github.com/Matam-Rohith/LibraryManagementSystem',
    displayUrl: 'library-ten-taupe-32.vercel.app',
    roles: ['software-development', 'qa-testing'],
    caseStudy: {
      overview:
        'Libra is a full-stack library operations system managing a 50-title university catalog, staff circulation checkouts/returns, 3-day patron hold reservations, overdue fine calculations, and an immutable operational audit log.',
      problemStatement:
        'Manual circulation spreadsheets fail to track available stock accurately, compute overdue penalties consistently, or maintain an auditable log of fine settlements.',
      objective:
        'Implement a role-based REST API and responsive SPA supporting Admin, Assistant, and Member privileges with automated circulation rules.',
      contribution:
        'Built the Express + TypeScript backend, JWT & bcryptjs authentication, circulation state machine, Open Library global import endpoint, and responsive web client.',
      mainFeatures: [
        '50 pre-indexed university textbooks with debounced search by title, author, ISBN, and category',
        'Configurable loan durations (7–28 days) with automatic ₹10/day overdue fine calculation',
        '3-day reservation holds and 1-click catalog import via the public Open Library API',
        'Role-based access control (`Admin`, `Assistant`, `Member`) and timestamped audit log',
      ],
      systemArchitecture:
        'Node.js 22 + Express 4 + TypeScript 5 REST backend paired with a single-page web client and dual camelCase/snake_case contract support.',
      databaseDesign:
        'Structured catalog, member, loan, reservation hold, fine ledger, and audit log records.',
      implementationDecisions: [
        'Used `bcryptjs` password hashing and signed JWT bearer tokens for stateless API role enforcement',
        'Added Open Library API search so librarians can import bibliographic metadata without manual typing',
      ],
      technicalChallenges: [
        'Preventing double-borrowing or negative copy counts when fulfilling reservation holds',
      ],
      testingAndValidation: [
        'TypeScript compilation checks (`tsc --noEmit`) and full verification of login, checkout, return, overdue fine math, and audit trail endpoints',
      ],
      knownLimitations: [
        'In-memory catalog/loan store resets on server restart in the demo deployment',
      ],
      futureImprovements: [
        'Persist catalog and circulation ledgers in PostgreSQL with scheduled overdue reminder jobs',
      ],
    },
  },
  {
    id: 'logsentinel-soc-analyzer',
    title: 'LogSentinel — SOC Log Analyzer & Incident Detector',
    tagline: 'In-Browser Log Parsing & Security Rule Engine',
    oneLineDescription:
      'Client-side Security Operations dashboard parsing Apache, Nginx, Syslog, and Log4j logs against 8 automated incident detection rules.',
    category: 'ITSM & Security',
    technologies: ['React 18', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Framer Motion', 'LocalStorage'],
    previewType: 'logsentinel-soc',
    githubUrl: 'https://github.com/Matam-Rohith/log-analyzer-incident-detector',
    displayUrl: 'github.com/Matam-Rohith/log-analyzer-incident-detector',
    roles: ['it-support', 'qa-testing', 'software-development'],
    caseStudy: {
      overview:
        'LogSentinel is a browser-based Security Operations Center (SOC) analysis tool that parses uploaded `.log`, `.txt`, and `.csv` files locally to detect suspicious patterns and visualize security events.',
      problemStatement:
        'Inspecting raw multi-format server logs manually makes spotting brute-force attempts, SQL injection payloads, OOM errors, or port scans slow and error-prone.',
      objective:
        'Provide an instant, zero-backend log parser and rule-based incident detector with paginated log inspection and visual analytics.',
      contribution:
        'Implemented multi-format log parsers, 8 incident detection rules, paginated log viewer (100 rows/page), Recharts analytics, and sample log dataset.',
      mainFeatures: [
        'Drag-and-drop parsing for Apache, Nginx, Syslog, Log4j, and ISO-timestamped logs',
        '8 automated detection rules including brute force, SQL injection, OOM, port scanning, and suspicious file access',
        'Area, Pie, Bar, and Radar analytics charts built with Recharts',
        'Searchable, paginated log viewer with LocalStorage session persistence',
      ],
      systemArchitecture:
        '100% client-side React 18 + TypeScript + Vite 5 application using browser FileReader APIs and LocalStorage so log files never leave the user’s machine.',
      implementationDecisions: [
        'Kept log parsing completely in-browser for zero latency and privacy of sensitive server logs',
        'Paginated log rendering at 100 entries per page to prevent DOM sluggishness on larger files',
      ],
      technicalChallenges: [
        'Normalizing inconsistent date and severity formats across Apache, Nginx, and Syslog lines into a unified schema',
      ],
      testingAndValidation: [
        'Validated parser rules against built-in sample log datasets covering each of the 8 incident categories',
      ],
      knownLimitations: [
        'Very large multi-hundred-megabyte log files are constrained by browser tab memory',
      ],
      futureImprovements: [
        'Move log parsing into a Web Worker to keep UI scrolling smooth on >50MB files',
      ],
    },
  },
  {
    id: 'requirements-management-portal',
    title: 'Requirements Management Portal',
    tagline: 'JWT Auth, Priority Tracking & FastAPI REST Backend',
    oneLineDescription:
      'Full-stack requirements tracking application with React/TypeScript frontend, Python FastAPI backend, JWT auth, and Recharts progress summaries.',
    category: 'Full-Stack',
    technologies: ['React 18', 'TypeScript', 'FastAPI', 'Python 3.11', 'JWT', 'Recharts'],
    previewType: 'requirements-portal',
    githubUrl: 'https://github.com/Matam-Rohith/requirements-management-portal',
    displayUrl: 'github.com/Matam-Rohith/requirements-management-portal',
    roles: ['software-development', 'qa-testing'],
    caseStudy: {
      overview:
        'A full-stack project requirements management portal built with a React + TypeScript frontend and a Python FastAPI backend to track requirement status, priority, and assignee progress.',
      problemStatement:
        'Small engineering teams need a lightweight, structured tracker connecting product requirements, priority levels, and QA status without heavyweight enterprise overhead.',
      objective:
        'Build a clean REST-backed requirements CRUD portal with Admin and Viewer roles, status/priority filtering, and summary progress charts.',
      contribution:
        'Built both the React TypeScript UI and the FastAPI Python REST endpoints with JWT authentication and Vercel deployment configuration.',
      mainFeatures: [
        'JWT authentication supporting Admin and Viewer access roles',
        'Requirements CRUD across Critical/High/Medium/Low priorities and Open/In Progress/Done/Closed states',
        'Search and multi-filter views by status, priority, and assignee',
        'Summary dashboard with Recharts progress visualizations',
      ],
      systemArchitecture:
        'React 18 + TypeScript + Tailwind CSS frontend communicating via JSON/Bearer JWT with a FastAPI (Python 3.11) serverless API.',
      implementationDecisions: [
        'Used FastAPI Pydantic models for strict request/response validation and automatic OpenAPI docs',
      ],
      technicalChallenges: [
        'Configuring CORS and Vercel serverless routing cleanly between the Vite SPA and FastAPI functions',
      ],
      testingAndValidation: [
        'Verified CRUD endpoints, JWT role guards (Admin vs Viewer write restrictions), and filter state transitions',
      ],
      knownLimitations: [
        'FastAPI stores records in-memory for demo simplicity, resetting when serverless workers recycle',
      ],
      futureImprovements: [
        'Add SQLite/PostgreSQL persistence via SQLAlchemy and requirement-to-test-case linking',
      ],
    },
  },
  {
    id: 'icc-t20-analytics',
    title: 'ICC T20 World Cup Analytics Platform',
    tagline: 'Match Telemetry & Interactive Cricket Visualizations',
    oneLineDescription:
      'Sports analytics web application displaying run-rate progressions, head-to-head match trends, and player strike-rate metrics for the 2024 T20 World Cup.',
    category: 'Data Analytics',
    technologies: ['Node.js', 'Express', 'Chart.js', 'JavaScript', 'Bootstrap', 'Render'],
    image: imgCricketAnalytics,
    previewType: 'image',
    liveDemoUrl: 'https://icc-t20-worldcup-analytics.onrender.com/',
    githubUrl: 'https://github.com/Matam-Rohith/icc-t20-worldcup-analytics',
    displayUrl: 'icc-t20-worldcup-analytics.onrender.com',
    roles: ['ai-data', 'software-development'],
    caseStudy: {
      overview:
        'An interactive cricket intelligence dashboard aggregating ICC T20 World Cup 2024 tournament logs into comparative team and player analytics.',
      problemStatement:
        'Static match scorecards make it difficult to compare phase-wise run rates, boundary frequencies, and head-to-head tournament patterns.',
      objective:
        'Present tournament match statistics through clean Chart.js comparisons served by a lightweight Node.js/Express application.',
      contribution:
        'Implemented the Express data endpoints, tournament log parsing, and Chart.js visualizations deployed on Render.',
      mainFeatures: [
        'Run-rate and scoring progression charts across tournament fixtures',
        'Batsman strike-rate and bowler economy comparisons',
        'Head-to-head team performance summaries',
      ],
      systemArchitecture:
        'Node.js + Express backend serving structured match datasets to a Chart.js and Bootstrap frontend.',
      implementationDecisions: [
        'Normalized tournament score datasets into consistent JSON endpoints for fast Chart.js rendering',
      ],
      technicalChallenges: [
        'Handling rain-affected or super-over matches consistently in run-rate calculations',
      ],
      testingAndValidation: [
        'Verified aggregated match totals against official tournament scorecards and tested Render deployment',
      ],
      knownLimitations: [
        'Covers historical 2024 tournament fixtures rather than a live ball-by-ball feed',
      ],
      futureImprovements: [
        'Add player-vs-bowler matchup filters and venue pitch statistics',
      ],
    },
  },
  {
    id: 'talentflow-hrm',
    title: 'TalentFlow Human Resource Management',
    tagline: 'Employee Roster, Leave Workflows & Attendance Charts',
    oneLineDescription:
      'Front-end HR operations portal managing employee rosters, leave approvals, attendance logs, and payroll breakdowns.',
    category: 'Full-Stack',
    technologies: ['JavaScript', 'CSS3', 'Chart.js', 'LocalStorage', 'GitHub Pages'],
    image: imgTalentFlowHrm,
    previewType: 'image',
    liveDemoUrl: 'https://matam-rohith.github.io/TalentFlow-HRM/',
    githubUrl: 'https://github.com/Matam-Rohith/TalentFlow-HRM',
    displayUrl: 'matam-rohith.github.io/TalentFlow-HRM',
    roles: ['software-development'],
    caseStudy: {
      overview:
        'TalentFlow HRM is a web-based HR dashboard built to organize employee records, leave requests, attendance summaries, and payroll visualizations.',
      problemStatement:
        'Small teams tracking attendance and leave approvals across disconnected sheets lack a single visual overview of workforce availability.',
      objective:
        'Provide a unified HR dashboard with searchable employee directories, leave approval states, and graphical payroll breakdowns.',
      contribution:
        'Built the modular JavaScript interface, Chart.js attendance/payroll widgets, and client-side persistence.',
      mainFeatures: [
        'Filterable employee roster and department overview',
        'Leave request submission and approval/rejection state tracking',
        'Chart.js visualizations for attendance trends and payroll distribution',
      ],
      systemArchitecture:
        'Vanilla JavaScript SPA with Chart.js visualizations and browser LocalStorage persistence.',
      implementationDecisions: [
        'Kept the application build-free and static so it deploys directly via GitHub Pages with zero backend setup',
      ],
      technicalChallenges: [
        'Synchronizing leave approval updates immediately with department attendance summary charts',
      ],
      testingAndValidation: [
        'Manual verification of employee CRUD, leave state changes, and responsive layout across screen sizes',
      ],
      knownLimitations: [
        'Client-side persistence only; not intended for multi-tenant production HR records without a backend',
      ],
      futureImprovements: [
        'Add backend role-based authentication and PDF payslip generation',
      ],
    },
  },
  {
    id: 'url-shortener',
    title: 'URL Shortener Service',
    tagline: 'Express Redirection Engine & Custom Slugs',
    oneLineDescription:
      'Node.js and Express URL shortening service supporting custom aliases, collision checks, and fast HTTP redirection.',
    category: 'Backend & API',
    technologies: ['Node.js', 'Express', 'JavaScript', 'REST API', 'Render'],
    image: imgUrlShortener,
    previewType: 'image',
    liveDemoUrl: 'https://url-shortener-na16.onrender.com/',
    githubUrl: 'https://github.com/Matam-Rohith/URL_Shortener',
    displayUrl: 'url-shortener-na16.onrender.com',
    roles: ['software-development', 'qa-testing'],
    caseStudy: {
      overview:
        'A lightweight full-stack URL shortening service built with Node.js and Express to generate compact links and handle HTTP 302 redirection.',
      problemStatement:
        'Long query-heavy URLs break across messages and lack clean custom aliases for sharing.',
      objective:
        'Build a clean REST redirection service with input URL validation, collision checks, and custom slug support.',
      contribution:
        'Implemented the Express routing, slug generation/collision handling, frontend form, and Render deployment.',
      mainFeatures: [
        'Short link generation with optional custom aliases',
        'URL format validation and duplicate/collision checking',
        'Direct HTTP redirect resolution and click tracking',
      ],
      systemArchitecture:
        'Node.js + Express REST server serving both the web interface and `/:shortCode` redirect handler.',
      implementationDecisions: [
        'Validated incoming URLs before storing mappings to prevent invalid redirect targets',
      ],
      technicalChallenges: [
        'Handling custom slug conflicts cleanly with clear user-facing error responses',
      ],
      testingAndValidation: [
        'Tested valid/invalid URL submissions, duplicate custom slugs, and redirect resolution on Render',
      ],
      knownLimitations: [
        'Hosted on Render free tier which spins down after inactivity',
      ],
      futureImprovements: [
        'Add Redis caching and QR code generation per shortened link',
      ],
    },
  },
  {
    id: 'notes-app',
    title: 'Minimalist Notes Workspace',
    tagline: 'React & TypeScript Note Organization App',
    oneLineDescription:
      'Fast, distraction-free notes workspace built with React, TypeScript, and Tailwind CSS featuring instant search and local persistence.',
    category: 'Full-Stack',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'LocalStorage', 'Vercel'],
    image: imgNotesApp,
    previewType: 'image',
    liveDemoUrl: 'https://notes-app-zeta-ruddy.vercel.app/',
    githubUrl: 'https://github.com/Matam-Rohith/notes-app',
    displayUrl: 'notes-app-zeta-ruddy.vercel.app',
    roles: ['software-development'],
    caseStudy: {
      overview:
        'A clean note-taking web application focused on fast keyboard-friendly capture, tagging, and instant filtering.',
      problemStatement:
        'Heavy cloud note apps add login friction and slow startup when users just need quick, organized local notes.',
      objective:
        'Build a responsive, type-safe React + TypeScript notes application with immediate search and reliable LocalStorage persistence.',
      contribution:
        'Designed and implemented all React components, TypeScript interfaces, search filtering, and Vercel deployment.',
      mainFeatures: [
        'Create, edit, tag, and delete notes with instant LocalStorage sync',
        'Debounced real-time search across titles, body content, and tags',
        'Responsive grid/list layout for desktop and mobile browsers',
      ],
      systemArchitecture:
        'Client-side React + TypeScript SPA built with Vite and styled with Tailwind CSS.',
      implementationDecisions: [
        'Used strict TypeScript interfaces for note state to eliminate undefined serialization edge cases',
      ],
      technicalChallenges: [
        'Preventing search input lag while filtering across notes and tags simultaneously',
      ],
      testingAndValidation: [
        'Verified TypeScript compilation and manual CRUD + persistence across page reloads',
      ],
      knownLimitations: [
        'Notes are stored per browser via LocalStorage without cross-device cloud sync',
      ],
      futureImprovements: [
        'Add Markdown preview mode and JSON/Markdown export',
      ],
    },
  },
  {
    id: 'sms-spam-detection',
    title: 'NLP SMS Spam Classification Pipeline',
    tagline: 'TF-IDF Feature Extraction & Streamlit Inference App',
    oneLineDescription:
      'Machine learning NLP pipeline classifying SMS messages as spam or ham using TF-IDF vectorization, scikit-learn, and Streamlit.',
    category: 'AI / ML',
    technologies: ['Python', 'scikit-learn', 'NLP', 'TF-IDF', 'Streamlit'],
    image: imgSmsSpam,
    previewType: 'image',
    liveDemoUrl: 'https://mamfegbtbyckxtr4ncu3nq.streamlit.app/',
    githubUrl: 'https://github.com/Matam-Rohith/NLP/blob/main/sms_spam_detection_nlp.ipynb',
    displayUrl: 'streamlit.app/sms-spam-classifier',
    roles: ['ai-data'],
    caseStudy: {
      overview:
        'An end-to-end Natural Language Processing classification project converting raw SMS text into TF-IDF feature vectors to separate spam from legitimate messages.',
      problemStatement:
        'SMS spam relies on evolving phrasing and noisy abbreviations, making brittle keyword blacklists ineffective without statistical text modeling.',
      objective:
        'Train, evaluate, and deploy a lightweight text classification pipeline capable of real-time message inference in a web interface.',
      contribution:
        'Implemented text preprocessing, TF-IDF vectorization, model comparison in Jupyter Notebook, and interactive Streamlit deployment.',
      mainFeatures: [
        'Text normalization pipeline (lowercasing, tokenization, stop-word removal, stemming/lemmatization)',
        'TF-IDF vectorization capturing unigram and n-gram term importance',
        'Model evaluation prioritizing precision to minimize false positives on legitimate messages',
        'Interactive Streamlit web interface for live message classification',
      ],
      systemArchitecture:
        'Python scikit-learn training pipeline exported via serialized vectorizer/model artifacts into a Streamlit inference app.',
      implementationDecisions: [
        'Prioritized precision alongside accuracy so legitimate messages are rarely misclassified as spam',
      ],
      technicalChallenges: [
        'Handling class imbalance between legitimate (ham) and spam SMS samples during evaluation',
      ],
      testingAndValidation: [
        'Evaluated confusion matrix, precision, recall, and F1 score on held-out test splits before deploying to Streamlit',
      ],
      knownLimitations: [
        'Trained on English SMS datasets; multilingual or heavily obfuscated spam requires expanded training data',
      ],
      futureImprovements: [
        'Benchmark compact transformer embeddings alongside TF-IDF baselines',
      ],
    },
  },
  {
    id: 'gesture-vision',
    title: 'GestureVision — Real-Time Hand Gesture Filters',
    tagline: 'OpenCV & MediaPipe Computer Vision Application',
    oneLineDescription:
      'Real-time computer vision Python app using OpenCV and MediaPipe hand landmarks to trigger and control visual camera filters.',
    category: 'AI / ML',
    technologies: ['Python', 'OpenCV', 'MediaPipe', 'Computer Vision'],
    previewType: 'gesture-vision',
    githubUrl: 'https://github.com/Matam-Rohith/GestureVision',
    displayUrl: 'github.com/Matam-Rohith/GestureVision',
    roles: ['ai-data'],
    caseStudy: {
      overview:
        'GestureVision is a real-time Python computer vision application that tracks hand landmarks from a webcam feed to switch and control visual filters hands-free.',
      problemStatement:
        'Touch-free media and presentation interfaces require low-latency gesture recognition that runs smoothly on standard laptop webcams.',
      objective:
        'Combine MediaPipe hand landmark detection with OpenCV frame processing for responsive gesture-controlled visual effects.',
      contribution:
        'Implemented webcam capture loop, MediaPipe landmark distance/finger-state heuristics, and OpenCV filter rendering.',
      mainFeatures: [
        'Real-time 21-point hand landmark tracking via MediaPipe',
        'Finger-state gesture classification mapped to visual camera filters',
        'Live OpenCV frame rendering with minimal per-frame overhead',
      ],
      systemArchitecture:
        'Python desktop pipeline reading webcam frames with OpenCV, running MediaPipe Hands inference, and applying image transformations.',
      implementationDecisions: [
        'Used MediaPipe’s lightweight single-hand landmark pipeline to maintain smooth real-time frame rates on CPU',
      ],
      technicalChallenges: [
        'Debouncing rapid frame-to-frame hand tremors so filters do not flicker unintentionally',
      ],
      testingAndValidation: [
        'Verified gesture detection stability under varying indoor lighting conditions',
      ],
      knownLimitations: [
        'Requires local Python + webcam hardware; not deployed as a hosted browser app',
      ],
      futureImprovements: [
        'Add WebRTC browser support via MediaPipe Tasks JS',
      ],
    },
  },
  {
    id: 'smart-parking-iot',
    title: 'Smart Car Parking IoT Telemetry',
    tagline: 'Arduino UNO & IR Obstacle Sensor Hardware System',
    oneLineDescription:
      'Embedded IoT prototype using Arduino UNO and infrared sensors to detect parking bay occupancy and update status indicators in real time.',
    category: 'Embedded / IoT',
    technologies: ['Arduino UNO', 'C++', 'IR Sensors', 'Embedded Systems'],
    image: imgSmartParking,
    previewType: 'image',
    liveDemoUrl: 'https://drive.google.com/drive/folders/1LZD9eOQ0Dppm9OqawQy2y9vvebHRpe18',
    displayUrl: 'drive.google.com/smart-parking-iot',
    roles: ['it-support'],
    caseStudy: {
      overview:
        'A hardware-software IoT prototype built on Arduino UNO with infrared obstacle sensors to monitor parking slot occupancy and display live availability.',
      problemStatement:
        'Drivers waste time searching crowded parking lots when individual bay availability is invisible from the entrance.',
      objective:
        'Construct a low-cost microcontroller prototype demonstrating reliable sensor calibration and live bay status signaling.',
      contribution:
        'Wired the IR sensor array, wrote the C++ microcontroller polling and debounce logic, and documented hardware testing.',
      mainFeatures: [
        'Infrared obstacle detection calibrated per parking bay',
        'Microcontroller state loop driving visual availability indicators',
        'Debounced sensor readings preventing false triggers from brief shadows',
      ],
      systemArchitecture:
        'Arduino UNO microcontroller polling digital/analog IR sensor pins and updating output display/LED states.',
      implementationDecisions: [
        'Added reading debounce intervals in C++ to filter transient ambient IR noise',
      ],
      technicalChallenges: [
        'Calibrating IR detection distance reliably across varied ambient room lighting',
      ],
      testingAndValidation: [
        'Hardware bench testing with physical model vehicles verifying occupied/vacant state transitions',
      ],
      knownLimitations: [
        'Physical benchtop prototype without cloud MQTT telemetry',
      ],
      futureImprovements: [
        'Add ESP8266/ESP32 Wi-Fi module to stream bay occupancy to a web dashboard',
      ],
    },
  },
];

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  programType: 'Industry Internship' | 'Virtual Training Program';
  affiliation?: string;
  duration: string;
  location: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
  certificateUrl?: string;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ethara-llm',
    role: 'LLM Engineer Intern',
    organization: 'Ethara.ai',
    programType: 'Industry Internship',
    duration: 'February 2026 – May 2026',
    location: 'Remote',
    summary:
      'Evaluated Large Language Models (LLMs) by testing their responses across different prompts and scenarios to assess output quality, accuracy, and reliability.',
    responsibilities: [
      'Evaluated LLM-generated responses for accuracy, relevance, consistency, and instruction adherence.',
      'Identified incorrect, irrelevant, inconsistent, and hallucinated outputs across different test scenarios.',
      'Tested model performance across varied prompts and contexts, documenting observations and evaluation results.',
      'Analyzed model limitations and failure cases to understand response quality and reliability.',
    ],
    technologies: [
      'Large Language Models (LLMs)',
      'LLM Evaluation',
      'Prompt Testing',
      'AI Response Analysis',
    ],
  },
  {
    id: 'eduskills-aiml',
    role: 'AI & Machine Learning Virtual Intern',
    organization: 'EduSkills Foundation',
    programType: 'Virtual Training Program',
    affiliation: 'AICTE – National Internship Portal (AWS Academy Aligned)',
    duration: 'January 2025 – March 2025',
    location: 'Virtual',
    summary:
      'Structured 10-week virtual training program aligned with AWS Academy machine learning coursework and practical labs.',
    responsibilities: [
      'Completed guided labs on data preprocessing, feature engineering, train-test splitting, and normalization.',
      'Built and evaluated supervised classification and regression models in Python using scikit-learn and Pandas.',
      'Practiced foundational cloud machine learning concepts through AWS Academy sandbox exercises.',
    ],
    technologies: ['Python', 'Pandas', 'scikit-learn', 'AWS Academy ML'],
    certificateUrl: 'https://drive.google.com/file/d/1DQSc7tm59Q3oZWzrfExDq74VpAegjwW1/view?usp=sharing',
  },
  {
    id: 'eduskills-cloud',
    role: 'Cloud Virtual Intern',
    organization: 'EduSkills Foundation',
    programType: 'Virtual Training Program',
    affiliation: 'AICTE – National Internship Portal (AWS Academy Aligned)',
    duration: 'July 2024 – September 2024',
    location: 'Virtual',
    summary:
      'Structured 10-week cloud training program covering core AWS infrastructure, networking, IAM, and Linux basics.',
    responsibilities: [
      'Configured virtual private clouds (VPCs), subnets, EC2 instances, and S3 storage in AWS Academy labs.',
      'Applied IAM user, role, and permission concepts to manage controlled resource access.',
      'Practiced basic Linux command-line administration, security groups, and cloud architecture fundamentals.',
    ],
    technologies: ['AWS Academy', 'VPC & Subnets', 'IAM', 'Linux CLI', 'EC2 & S3'],
    certificateUrl: 'https://drive.google.com/file/d/1ZYLiim1DxtAYS8f9r7Pa2Y3aRRRzK0JM/view?usp=sharing',
  },
];

export interface SkillCategory {
  id: string;
  name: string;
  skills: string[];
  relatedRoles: Exclude<PortfolioRole, 'all'>[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming-languages',
    name: 'Languages',
    skills: ['Python', 'JavaScript', 'TypeScript', 'Java', 'SQL', 'C / C++'],
    relatedRoles: ['software-development', 'qa-testing', 'ai-data'],
  },
  {
    id: 'frontend-development',
    name: 'Frontend Development',
    skills: ['React', 'Tailwind CSS', 'HTML5 & CSS3', 'Chart.js', 'Recharts'],
    relatedRoles: ['software-development', 'it-support'],
  },
  {
    id: 'backend-databases',
    name: 'Backend & Databases',
    skills: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'PostgreSQL', 'MySQL'],
    relatedRoles: ['software-development', 'qa-testing', 'ai-data'],
  },
  {
    id: 'it-support-itsm',
    name: 'IT Support & ITSM',
    skills: [
      'ITIL v4 Service Workflows',
      'Incident & Request Management',
      'SLA Tracking & Triage',
      'Windows Troubleshooting',
      'SOP Documentation',
    ],
    relatedRoles: ['it-support', 'qa-testing'],
  },
  {
    id: 'networking-security',
    name: 'Networking & Access Control',
    skills: [
      'TCP/IP & Subnetting',
      'DNS & DHCP',
      'VLANs & Routing Basics',
      'Role-Based Access (RBAC)',
      'JWT Authentication',
    ],
    relatedRoles: ['it-support', 'software-development'],
  },
  {
    id: 'ai-data-tools',
    name: 'AI, Data & Developer Tools',
    skills: [
      'Pandas & NumPy',
      'scikit-learn & NLP (TF-IDF)',
      'LLM Evaluation & Prompt Testing',
      'Git & GitHub',
      'AWS Basics (EC2, S3, IAM)',
      'Vercel & Render',
    ],
    relatedRoles: ['ai-data', 'software-development'],
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Technology in Computer Science and Engineering',
  institution: 'SR University, Warangal',
  period: '2022–2026',
  cgpa: '7.26/10',
  graduated: 'June 2026',
  coursework: [
    'Computer Networks',
    'Operating Systems',
    'Database Management Systems',
    'Data Structures',
    'Software Engineering',
  ],
};

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  credentialType: 'Digital Badge' | 'Course Certificate' | 'Specialization' | 'Training Program';
  date: string;
  category: 'Cloud' | 'Networking & Security' | 'Data & AI' | 'Software Dev' | 'Operating Systems' | 'Management';
  link: string;
  featured?: boolean;
}

export const CERTIFICATIONS: CertificationItem[] = [
  // Featured 8 Verified Credentials (prioritizing AWS Academy, Cisco Networking Academy, Microsoft, IBM)
  {
    id: 'aws-architecting',
    title: 'AWS Academy Graduate — Cloud Architecting',
    issuer: 'AWS Academy',
    credentialType: 'Digital Badge',
    date: 'Feb 2024',
    category: 'Cloud',
    link: 'https://www.credly.com/badges/aa016e5d-000f-44ad-9868-2aaea878f756/public_url',
    featured: true,
  },
  {
    id: 'aws-foundations',
    title: 'AWS Academy Graduate — Cloud Foundations',
    issuer: 'AWS Academy',
    credentialType: 'Digital Badge',
    date: 'Feb 2024',
    category: 'Cloud',
    link: 'https://www.credly.com/badges/f7da821b-4136-4bed-82cf-c2e99d0cbb87/public_url',
    featured: true,
  },
  {
    id: 'cisco-intro-networks',
    title: 'Introduction to Networks (Networking Academy)',
    issuer: 'Cisco Networking Academy',
    credentialType: 'Digital Badge',
    date: 'Mar 2024',
    category: 'Networking & Security',
    link: 'https://www.credly.com/badges/5395ff92-075c-4fc2-8c25-038f8e0cdef4/public_url',
    featured: true,
  },
  {
    id: 'cisco-srwe',
    title: 'Switching, Routing & Wireless Essentials (Networking Academy)',
    issuer: 'Cisco Networking Academy',
    credentialType: 'Digital Badge',
    date: 'Mar 2024',
    category: 'Networking & Security',
    link: 'https://www.credly.com/badges/a1b54926-38f5-4960-8fc1-ba34edfb5eaa/public_url',
    featured: true,
  },
  {
    id: 'ms-azure-badge',
    title: 'Azure Fundamentals (AZ-900) — Coursework Badge',
    issuer: 'Microsoft / Credly',
    credentialType: 'Digital Badge',
    date: 'Mar 2024',
    category: 'Cloud',
    link: 'https://www.credly.com/badges/29363e1f-2059-4f18-b7c0-59fc049df3a4/public_url',
    featured: true,
  },
  {
    id: 'ibm-python-ds',
    title: 'Python Basics for Data Science',
    issuer: 'IBM (edX)',
    credentialType: 'Course Certificate',
    date: 'Oct 2023',
    category: 'Data & AI',
    link: 'https://courses.edx.org/certificates/93a4a7bdb6ab4fbfaf3d78aeee7ff334',
    featured: true,
  },
  {
    id: 'ibm-dsa-cpp',
    title: 'Data Structures & Algorithms (C++)',
    issuer: 'IBM (edX)',
    credentialType: 'Course Certificate',
    date: 'Oct 2023',
    category: 'Software Dev',
    link: 'https://courses.edx.org/certificates/5bf5f3f6c8454add9976b0c86e88b09b',
    featured: true,
  },
  {
    id: 'os-specialization',
    title: 'Operating Systems Specialization',
    issuer: 'Coursera',
    credentialType: 'Specialization',
    date: '2023',
    category: 'Operating Systems',
    link: 'https://coursera.org/share/3fd36755bc852a8ffc975f25cf9375ab',
    featured: true,
  },

  // Additional Verified Credentials (Accessible via View All Credentials)
  {
    id: 'aws-data-pipeline',
    title: 'AWS Academy Graduate — Data Engineering / Pipeline Builder',
    issuer: 'AWS Academy',
    credentialType: 'Digital Badge',
    date: 'Feb 2024',
    category: 'Cloud',
    link: 'https://www.credly.com/badges/8e430a47-e5c8-4d2a-bfb6-cbbe1d203d1d/public_url',
  },
  {
    id: 'aws-web-builder',
    title: 'AWS Academy Graduate — Cloud Web Application Builder',
    issuer: 'AWS Academy',
    credentialType: 'Digital Badge',
    date: 'Feb 2024',
    category: 'Cloud',
    link: 'https://www.credly.com/badges/757c26cb-57c8-41c4-8dbb-ebbe3ed461a2/public_url',
  },
  {
    id: 'aws-ml-foundations',
    title: 'AWS Academy Graduate — Machine Learning Foundations',
    issuer: 'AWS Academy',
    credentialType: 'Digital Badge',
    date: 'Feb 2024',
    category: 'Data & AI',
    link: 'https://www.credly.com/badges/ff75ac2a-f35f-415e-b823-50b81dbd37bd/public_url',
  },
  {
    id: 'ibm-cloud-badge',
    title: 'Introduction to Cloud Computing',
    issuer: 'IBM / Credly',
    credentialType: 'Digital Badge',
    date: '2024',
    category: 'Cloud',
    link: 'https://www.credly.com/badges/81893c4a-7884-4d84-aa21-e7c5227c2be5/public_url',
  },
  {
    id: 'azure-serverless',
    title: 'Creating Azure Serverless Functions',
    issuer: 'Coursera / Microsoft',
    credentialType: 'Course Certificate',
    date: '2024',
    category: 'Cloud',
    link: 'https://coursera.org/share/52239fe8c1b3047cef9c96412e90dfdb',
  },
  {
    id: 'intro-devops',
    title: 'Introduction to DevOps',
    issuer: 'Coursera',
    credentialType: 'Course Certificate',
    date: '2024',
    category: 'Cloud',
    link: 'https://coursera.org/share/bc1f935377ea8b3cd109a4bea3606697',
  },
  {
    id: 'cisco-networking-basics',
    title: 'Networking Basics',
    issuer: 'Cisco Networking Academy',
    credentialType: 'Digital Badge',
    date: '2024',
    category: 'Networking & Security',
    link: 'https://www.credly.com/badges/b12ac3d8-9eff-4f84-aa0d-21e66dac3f2b/public_url',
  },
  {
    id: 'cisco-cybersecurity',
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    credentialType: 'Digital Badge',
    date: '2024',
    category: 'Networking & Security',
    link: 'https://www.credly.com/badges/29f8f041-fd63-4fc9-9095-672a4e677264/public_url',
  },
  {
    id: 'cisco-endpoint-security',
    title: 'Endpoint Security',
    issuer: 'Cisco Networking Academy',
    credentialType: 'Digital Badge',
    date: '2024',
    category: 'Networking & Security',
    link: 'https://www.credly.com/badges/5c3a3e9e-3c61-4dd7-b26f-b6dcbc458e9e/public_url',
  },
  {
    id: 'cisco-jr-cyber',
    title: 'Junior Cybersecurity Analyst Career Path',
    issuer: 'Cisco Networking Academy',
    credentialType: 'Training Program',
    date: '2024',
    category: 'Networking & Security',
    link: 'https://www.credly.com/badges/a1807a54-c5ff-4a3f-aba9-b7a67b1a9278/public_url',
  },
  {
    id: 'coursera-ehe',
    title: 'Ethical Hacking Essentials (EHE)',
    issuer: 'Coursera',
    credentialType: 'Course Certificate',
    date: '2024',
    category: 'Networking & Security',
    link: 'https://coursera.org/share/588c7efdae5f7cf486ec9d3f4f3dd14b',
  },
  {
    id: 'cisco-data-analytics',
    title: 'Data Analytics Essentials',
    issuer: 'Cisco Networking Academy',
    credentialType: 'Digital Badge',
    date: '2024',
    category: 'Data & AI',
    link: 'https://www.credly.com/badges/83076e8f-5c24-4a75-b852-4c7d81bedeb6/public_url',
  },
  {
    id: 'coursera-databases',
    title: 'Introduction to Databases',
    issuer: 'Coursera',
    credentialType: 'Course Certificate',
    date: '2023',
    category: 'Data & AI',
    link: 'https://coursera.org/share/6b59d66e7da4af7ce75eedc302c976d1',
  },
  {
    id: 'mongodb-badge',
    title: 'MongoDB Basics for Students',
    issuer: 'MongoDB / Credly',
    credentialType: 'Digital Badge',
    date: '2024',
    category: 'Data & AI',
    link: 'https://www.credly.com/badges/74c9c332-f44f-43e9-b3cb-4624fc37c9a7/public_url',
  },
  {
    id: 'ibm-cpp',
    title: 'Fundamentals of C++',
    issuer: 'IBM (edX)',
    credentialType: 'Course Certificate',
    date: 'Oct 2023',
    category: 'Software Dev',
    link: 'https://courses.edx.org/certificates/cbc1c40a50684aadb3bd065be57c52ce',
  },
  {
    id: 'ibm-web-edx',
    title: 'Introduction to Web Development (HTML5 / CSS3 / JS)',
    issuer: 'IBM (edX)',
    credentialType: 'Course Certificate',
    date: 'Oct 2023',
    category: 'Software Dev',
    link: 'https://courses.edx.org/certificates/c046285ad4174109a801c77aa1d430be',
  },
  {
    id: 'ibm-se-badge',
    title: 'Software Engineering Essentials',
    issuer: 'IBM / Credly',
    credentialType: 'Digital Badge',
    date: '2023',
    category: 'Software Dev',
    link: 'https://www.credly.com/badges/7ccaa2f1-9bd0-43c4-9077-cb48300375f1/public_url',
  },
  {
    id: 'cisco-python-essentials',
    title: 'Python Essentials 1 & 2',
    issuer: 'Cisco Networking Academy',
    credentialType: 'Digital Badge',
    date: '2023',
    category: 'Software Dev',
    link: 'https://www.credly.com/badges/60cfd76e-a0dc-4f78-8994-23e26d76b340/public_url',
  },
  {
    id: 'coursera-git-github',
    title: 'Introduction to Git and GitHub',
    issuer: 'Coursera',
    credentialType: 'Course Certificate',
    date: '2023',
    category: 'Software Dev',
    link: 'https://coursera.org/share/1a71c18ea7a4771a00378105aa90a8dc',
  },
  {
    id: 'arm-microprocessors',
    title: 'Introduction to Microprocessors',
    issuer: 'ArmEducationX (edX)',
    credentialType: 'Course Certificate',
    date: 'Oct 2023',
    category: 'Operating Systems',
    link: 'https://courses.edx.org/certificates/e4eede1dbb064fc1a7a2784fff0f0d70',
  },
  {
    id: 'google-pm',
    title: 'Foundations of Project Management',
    issuer: 'Coursera / Google',
    credentialType: 'Course Certificate',
    date: '2023',
    category: 'Management',
    link: 'https://coursera.org/share/ab40d22bcb21288116b61c6c657845b2',
  },
];
