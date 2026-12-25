export const projects = [
  {
    id: 'fairride',
    number: '01',
    name: 'FairRide',
    type: 'Fleet & Ride Platform',
    period: '2025 — 2026',
    description:
      'A multi-tier ride-hailing platform supporting Admin, Fleet Owner, Driver and Passenger workflows with role-based access.',
    stack: ['FastAPI', 'MySQL', 'SQLAlchemy', 'Redis', 'JWT', 'GeoAlchemy2'],
    points: [
      'Implemented role-based JWT authentication and OTP verification.',
      'Developed fleet and driver modules covering document verification, vehicle onboarding, wallet and earnings management.',
      'Supported automated driver dispatch, push notifications and pricing rules based on surge, distance and wait time.',
    ],
    details: {
      subtitle: 'Multi-Tier Fleet, Dispatch & Ride-Hailing Backend',
      overview:
        'A modular FastAPI backend powering a multi-role ride-hailing ecosystem across Admin, Fleet Owner, Driver and Passenger apps. The platform manages geospatial service hierarchies (Region, Zone, Area, Branch), ride dispatching, fare estimation, e-wallets and role-based access control backed by MySQL, SQLAlchemy 2.0 and Redis.',
      requirements: [
        'Separate authentication and middleware pipelines for Admin/Staff, Drivers and Passengers',
        'Hierarchical branch and geospatial zone management for service coverage and pricing rules',
        'End-to-end ride lifecycle supporting instant requests, scheduled future rides and driver-not-found recovery',
        'Real-time driver status tracking, notifications, lost-and-found handling and reject-reason analytics',
        'Separate driver and passenger e-wallet ledgers for earnings, trip billing and transactions',
      ],
      implementation: [
        {
          title: 'Multi-Role Auth & RBAC Middleware',
          description:
            'Built dedicated authentication middleware for admins, drivers and passengers using JWT (python-jose), bcrypt password hashing, OTP verification and granular role/permission services.',
        },
        {
          title: 'Geospatial Branch & Zone Management',
          description:
            'Structured Region, Zone, Area and Branch services using GeoAlchemy2 and Shapely to map operating boundaries, driver assignments and regional configurations.',
        },
        {
          title: 'Ride Dispatch & Scheduling',
          description:
            'Developed ride request services for both immediate and future rides, automated driver dispatch, cancellation/reject reason tracking and driver-not-found fallback flows.',
        },
        {
          title: 'Fare Estimation & Pricing Engine',
          description:
            'Implemented distance-based fare estimation and configurable pricing rules covering base fare, distance, wait time and surge conditions.',
        },
        {
          title: 'E-Wallets & Transaction Modules',
          description:
            'Built separate driver and passenger e-wallet services to track trip billing, balances, payouts and transaction histories reliably.',
        },
        {
          title: 'Caching, Migrations & Operations',
          description:
            'Integrated Redis (hiredis) caching for low-latency lookups, Alembic migrations for SQLAlchemy 2.0 schema versioning, structured logging, lost-and-found APIs and friends-and-family passenger features.',
        },
      ],
      results:
        'Delivered a cleanly modularized 10-domain FastAPI backend covering Admin dashboards, Fleet & Driver operations, Passenger flows, Fare Management and Billing with versioned Alembic migrations.',
      conclusion:
        'FairRide strengthened my experience designing large multi-role backend architectures with clear service boundaries, geospatial modeling, secure middleware pipelines and financial ledger workflows.',
      technologies: [
        { name: 'FastAPI', role: 'High-performance async REST API framework with automatic OpenAPI docs' },
        { name: 'SQLAlchemy 2.0', role: 'ORM and relational modeling with Alembic schema migrations' },
        { name: 'MySQL', role: 'Primary relational database for rides, users, fleets and transactions' },
        { name: 'Redis', role: 'Caching and fast runtime state lookups (with hiredis)' },
        { name: 'GeoAlchemy2 & Shapely', role: 'Geospatial zone, area and boundary handling' },
        { name: 'JWT & bcrypt', role: 'Multi-role token authentication and secure password hashing' },
      ],
    },
  },
  {
    id: 'mefriend-events',
    number: '02',
    name: 'MeFriend Events',
    type: 'Event Booking Platform',
    period: '2025',
    description:
      'An event booking platform where users can register for events, book tickets and review their booking history.',
    stack: ['Django', 'DRF', 'MySQL', 'Celery', 'Django Templates'],
    points: [
      'Built backend features for event registration, ticket booking and booking history.',
      'Developed an admin panel to manage events, tickets, registrations and user data.',
      'Exposed REST APIs to connect frontend and backend services.',
    ],
    details: {
      subtitle: 'Event Registration, Ticketing & Admin Management Backend',
      overview:
        'A Django and Django REST Framework backend supporting both web admin management and mobile app APIs for event discovery, registration, ticket booking, payments and booking history tracking — complete with background task processing and notification templates.',
      requirements: [
        'Event catalog, registration workflows and ticket booking with full booking history',
        'Admin dashboard to create events, manage ticket tiers, monitor registrations and administer users',
        'Dedicated REST APIs serving mobile app and web frontend clients',
        'Payment module integration and automated booking confirmations',
        'Background processing for asynchronous notifications and operational tasks',
      ],
      implementation: [
        {
          title: 'Modular Django Architecture',
          description:
            'Organized the backend into focused Django apps for events, users, payments, admin_panel, mobile_app APIs and shared utilities to keep business logic decoupled.',
        },
        {
          title: 'Events & Ticketing Workflows',
          description:
            'Built event creation, ticket inventory, user registration and booking-history endpoints with fixtures and custom Django management commands for data setup.',
        },
        {
          title: 'Custom Admin Panel',
          description:
            'Developed a Django Templates-powered admin panel with custom template tags and dedicated API views for managing events, tickets, registrations and user records.',
        },
        {
          title: 'Payments & Notification Templates',
          description:
            'Structured a dedicated payments module with API and template views alongside WhatsApp notification template flows for booking updates.',
        },
        {
          title: 'Asynchronous Task Processing',
          description:
            'Integrated Celery workers with dedicated logging to offload non-blocking tasks like notification dispatch outside the HTTP request cycle.',
        },
      ],
      results:
        'Delivered a unified event booking backend serving both a custom administrative dashboard and mobile client APIs with reliable ticketing and payment modules.',
      conclusion:
        'MeFriend Events reinforced my ability to structure multi-app Django projects combining server-rendered admin tools, clean REST APIs and Celery background jobs.',
      technologies: [
        { name: 'Django', role: 'Core web framework, ORM, admin templates and management commands' },
        { name: 'Django REST Framework', role: 'REST API layer for mobile and frontend integration' },
        { name: 'MySQL', role: 'Relational storage for events, bookings, tickets and users' },
        { name: 'Celery', role: 'Background worker execution for notifications and async jobs' },
        { name: 'Django Templates', role: 'Server-rendered admin dashboard and payment views' },
      ],
    },
  },
  {
    id: 'qms',
    number: '03',
    name: 'Quotation Management System',
    type: 'QMS',
    period: '2025',
    description:
      'A workflow platform automating RFQ-to-quotation processes between retailers and wholesalers.',
    stack: ['FastAPI', 'MySQL', 'SQLAlchemy', 'JWT', 'OTP'],
    points: [
      'Worked on quotation engine, order and invoice modules, and real-time notifications.',
      'Secured REST APIs with OTP and JWT authentication.',
      'Implemented role-based access for Admin, Retailer and Wholesaler roles.',
    ],
    details: {
      subtitle: 'Automated RFQ-to-Quotation, Order & Invoice Workflow API',
      overview:
        'A B2B workflow backend designed to streamline the complete Request-for-Quotation (RFQ) lifecycle between retailers and wholesalers. It automates quotation generation, approvals, order conversion, invoicing and real-time status notifications behind role-based JWT and OTP authentication.',
      requirements: [
        'Digital RFQ submission and automated quotation generation between retailers and wholesalers',
        'Strict role-based access control separating Admin, Retailer and Wholesaler capabilities',
        'Seamless conversion from approved quotations into orders and invoices',
        'OTP verification and JWT authentication securing every API endpoint',
        'Real-time notifications keeping buyers and suppliers synced on quote updates',
      ],
      implementation: [
        {
          title: 'Quotation Engine',
          description:
            'Contributed to backend logic automating RFQ intake, quote drafting, pricing comparisons, revisions and approval state transitions.',
        },
        {
          title: 'Order & Invoice Modules',
          description:
            'Built relational SQLAlchemy models and REST APIs to convert accepted quotations into trackable orders and generated invoices.',
        },
        {
          title: 'Authentication & RBAC',
          description:
            'Secured endpoints with OTP verification and JWT access tokens, enforcing strict role checks across Admin, Retailer and Wholesaler workflows.',
        },
        {
          title: 'Real-Time Notifications',
          description:
            'Integrated notification triggers across key RFQ, quotation, order and invoice milestones to keep trading partners immediately informed.',
        },
      ],
      results:
        'Replaced manual quote exchanges with a structured, auditable API workflow connecting retailers and wholesalers from initial RFQ through final invoicing.',
      conclusion:
        'Working on QMS sharpened my skills in modeling multi-step B2B state machines, role-scoped permissions and clean RESTful domain APIs in FastAPI.',
      technologies: [
        { name: 'FastAPI', role: 'REST API framework powering quotation, order and invoice services' },
        { name: 'SQLAlchemy', role: 'Relational ORM for RFQs, quotes, line items, orders and invoices' },
        { name: 'MySQL', role: 'Transactional relational database ensuring workflow consistency' },
        { name: 'JWT & OTP', role: 'Secure token-based authentication and verification layer' },
      ],
    },
  },
  {
    id: 'enervue',
    number: '04',
    name: 'EnerVue',
    type: 'Real-Time Mobile App · Jun – Aug 2024',
    period: 'June 2024 — August 2024',
    description:
      'A Flutter-based Android app integrating real-time energy data via Socket.IO and Firebase Auth for appliance monitoring, anomaly detection and cost insights.',
    stack: ['Flutter', 'Firebase Auth', 'Socket.IO', 'NILM', 'Android'],
    points: [
      'Implemented Firebase Auth email/password login with loading states and error handling.',
      'Built a live Socket.IO dashboard tracking active/inactive appliances, consumption metrics and weekly usage charts.',
      'Added per-appliance anomaly detection, push notification alerts for usage thresholds and weekly anomaly charts.',
      'Integrated regional-rate cost estimation, report generation and customizable UI themes.',
    ],
    screenshots: [
      { src: '/projects/enervue/dashboard.jpg', alt: 'EnerVue live consumption dashboard', caption: 'Live Consumption Dashboard' },
      { src: '/projects/enervue/appliance-details.jpg', alt: 'EnerVue appliance consumption details', caption: 'Appliance Stats & Weekly Chart' },
      { src: '/projects/enervue/anomaly-alerts.jpg', alt: 'EnerVue anomaly detection alerts', caption: 'Real-Time Anomaly Alerts' },
      { src: '/projects/enervue/weekly-anomalies.jpg', alt: 'EnerVue weekly anomaly chart', caption: 'Weekly Anomaly Detections' },
    ],
    links: [
      { label: 'Flutter Repo', url: 'https://github.com/Mohammedsinan-7/EnervueFlutter' },
      { label: 'NILM Repo', url: 'https://github.com/Mohammedsinan-7/EnervueNILM' },
    ],
    details: {
      subtitle: 'Real-Time Energy Insights Interface & NILM Backend',
      overview:
        'Developed a Flutter-based mobile app integrating real-time energy data via Socket.IO from a Flask + CNN-LSTM Non-Intrusive Load Monitoring (NILM) backend, with Firebase Auth for secure login, delivering appliance-level monitoring, anomaly detection and cost insights.',
      requirements: [
        'Secure user authentication with email and password',
        'Real-time display of appliance statuses and usage metrics',
        'Anomaly detection with push notifications and configurable usage limits',
        'Historical analytics, cost estimation using regional rates and report generation',
        'Cross-platform compatibility with a responsive, customizable UI',
      ],
      implementation: [
        {
          title: 'Authentication Module',
          description:
            'Implemented Firebase Auth email/password login via ChangeNotifier (AuthService) with loading states, friendly error mapping and sign-out handling.',
        },
        {
          title: 'Real-Time Dashboard',
          description:
            'Built a live dashboard connected over Socket.IO to stream active/inactive appliance states, current power draw and anomalies every 2 seconds.',
        },
        {
          title: 'Detailed Appliance Consumption & Anomalies',
          description:
            'Created per-appliance detail screens displaying kWh usage, runtime, average/peak power, ON/OFF cycles, weekly usage graphs and weekly anomaly bar charts.',
        },
        {
          title: 'NILM Backend & Cost APIs',
          description:
            'Paired the app with a Dockerized PostgreSQL + Flask/Socket.IO backend featuring a CNN-LSTM predictor, ESP32 simulator and REST endpoints for historical data, threshold updates and regional-rate cost estimation.',
        },
        {
          title: 'Notification System & Alerts',
          description:
            'Developed push/local notifications with sound alerts whenever appliance consumption crosses backend anomaly flags or custom user-defined watt thresholds.',
        },
        {
          title: 'UI Customization & Reporting',
          description:
            'Added customizable UI themes and PDF-ready usage/cost reporting screens for reviewing energy spending over weekly and monthly durations.',
        },
      ],
      results:
        'Delivered a responsive Android application with real-time Socket.IO updates, dynamic anomaly alerts, weekly consumption/anomaly charts and regional cost projections backed by a containerized NILM pipeline.',
      conclusion:
        'EnerVue showcased full-stack mobile and real-time system integration — connecting Flutter UI/UX, Firebase Auth, WebSocket streaming and a Python ML backend into a practical energy management tool.',
      technologies: [
        { name: 'Flutter', role: 'Framework for cross-platform mobile UI and state management (Provider)' },
        { name: 'Firebase Auth', role: 'Email/password authentication with error handling in the app' },
        { name: 'Socket.IO', role: 'Real-time WebSocket streaming of appliance states and anomalies' },
        { name: 'Flask & PostgreSQL', role: 'REST API, WebSocket server and time-series storage (EnervueNILM)' },
        { name: 'PyTorch (CNN-LSTM)', role: 'NILM model disaggregating total load into appliance predictions' },
        { name: 'Docker Compose', role: 'Orchestrating database, simulator, ML predictor and API services' },
      ],
    },
  },
  {
    id: 'exercise-pose-correction',
    number: '05',
    name: 'Real-Time Exercise Pose Correction System',
    type: 'Computer Vision · Jan – Apr 2024',
    period: 'January 2024 — April 2024',
    description:
      'A desktop application using MediaPipe and OpenCV to monitor exercise poses in real-time, providing live form feedback and rep counting through a Tkinter GUI.',
    stack: ['Python', 'OpenCV', 'MediaPipe', 'Tkinter', 'Real-Time'],
    points: [
      'Integrated MediaPipe with OpenCV to detect body landmarks and calculate joint angles in real time.',
      'Designed a state machine to track exercise phases, count reps accurately (>90%) and flag form issues.',
      'Built a multi-threaded Tkinter GUI with live video, demo playback, data logging and user profiles.',
    ],
    links: [
      { label: 'GitHub Repo', url: 'https://github.com/Mohammedsinan-7/Exercise-Pose-Detection-System' },
    ],
    details: {
      subtitle: 'Computer Vision Fitness Tracking & Form Feedback Tool',
      overview:
        'Built a Python desktop application using MediaPipe and OpenCV to monitor exercise poses in real time, providing corrective feedback and repetition counting through a responsive Tkinter GUI designed to support safer, more effective workouts.',
      requirements: [
        'Real-time pose detection and joint angle tracking for supported exercises',
        'Live feedback on form correctness and accurate repetition counting',
        'Interactive desktop GUI featuring live webcam feed and exercise demo playback',
        'Session data logging for post-workout analysis and progress tracking',
        'User profile support to persist personalized settings and exercise history',
      ],
      implementation: [
        {
          title: 'Pose Tracking',
          description:
            'Integrated MediaPipe Pose with OpenCV to extract 2D/3D body landmarks from live video streams and compute joint angles for exercise states.',
        },
        {
          title: 'State Machine',
          description:
            'Designed a finite state machine to track concentric/eccentric exercise phases, validate full range of motion and trigger form-correction cues.',
        },
        {
          title: 'GUI Development',
          description:
            'Created a Tkinter desktop interface displaying live video, side-by-side demo playback and real-time rep/status counters kept smooth via threading.',
        },
        {
          title: 'Feedback Calibration',
          description:
            'Calibrated joint angle thresholds and timing windows across different exercises to minimize false counts and noisy feedback.',
        },
        {
          title: 'Data Logging System',
          description:
            'Implemented a structured logging mechanism to record reps, timestamps and form metrics for post-session review.',
        },
        {
          title: 'User Profile Management',
          description:
            'Added save/load support for user-specific settings, preferences and historical workout logs across sessions.',
        },
      ],
      results:
        'Achieved over 90% accuracy in repetition counting with real-time corrective feedback and a stable, responsive Tkinter interface displaying live metrics and logged session data.',
      conclusion:
        'This project demonstrated practical computer vision, state-machine design and multi-threaded desktop GUI engineering, delivering an accessible real-time fitness tool.',
      technologies: [
        { name: 'Python', role: 'Core language for computer vision pipeline and application logic' },
        { name: 'OpenCV', role: 'Webcam video capture, frame processing and overlay rendering' },
        { name: 'MediaPipe', role: 'Real-time human pose landmark detection' },
        { name: 'Tkinter', role: 'Desktop GUI framework for video feed, demos and controls' },
        { name: 'Threading & Real-Time I/O', role: 'Keeping video analysis and UI updates responsive' },
      ],
    },
  },
  {
    id: 'redmine-crm',
    number: '06',
    name: 'Redmine CRM Integration',
    type: 'CRM & External System Integration',
    period: '2025 — 2026',
    description:
      'A Redmine-integrated backend for centralized project tracking and issue management in CRM workflows.',
    stack: ['Django', 'DRF', 'Redis', 'JWT', 'python-redmine'],
    points: [
      'Built JWT authentication and Redis-backed session management.',
      'Developed REST APIs to manage Redmine projects, issues, statuses, priorities and users.',
      'Connected external project-management workflows with CRM functionality.',
    ],
    details: {
      subtitle: 'Stateless JWT & Redis Proxy API Over Redmine',
      overview:
        'A lightweight Django REST Framework integration layer connecting internal CRM workflows to an external Redmine instance. Instead of duplicating user accounts in a local database, it authenticates users via SimpleJWT and stores encrypted/scoped Redmine session credentials in Redis to proxy every project, issue, comment and attachment operation.',
      requirements: [
        'Seamless login, logout and token refresh without maintaining duplicate user tables',
        'Centralized REST APIs for listing Redmine projects, members and issues',
        'Dropdown metadata endpoints for trackers, issue statuses and priorities',
        'Full issue creation, updates, comment removal and file attachment uploads/downloads',
        'Fast, reusable Redmine client handling across concurrent requests',
      ],
      implementation: [
        {
          title: 'Custom JWT-to-Redmine Authentication',
          description:
            'Implemented a custom DRF BaseAuthentication class (JWTToRedmineAuthentication) that validates SimpleJWT AccessTokens, reads user sessions from Redis (redmine_session:{uid}) and retrieves the user’s Redmine API key dynamically.',
        },
        {
          title: 'Reusable Client Middleware',
          description:
            'Built RedmineMiddleware to initialize a single shared python-redmine client once and attach it to incoming requests, avoiding redundant per-request setup overhead.',
        },
        {
          title: 'Projects, Members & Metadata APIs',
          description:
            'Exposed endpoints for project listings, project members, trackers, issue statuses and issue priorities to power CRM dropdowns and filtering.',
        },
        {
          title: 'Issues, Comments & Attachments',
          description:
            'Developed full issue lifecycle APIs supporting creation, PATCH updates, detail retrieval, comment deletion and multipart attachment upload/image streaming.',
        },
        {
          title: 'Token Lifecycle Endpoints',
          description:
            'Implemented login, logout (clearing Redis session state) and refresh-token endpoints using djangorestframework-simplejwt.',
        },
      ],
      results:
        'Enabled CRM teams to manage Redmine projects, issues, metadata and attachments from a single authenticated interface without duplicating Redmine user records locally.',
      conclusion:
        'This integration showcased custom DRF authentication backends, Redis session architecture, middleware optimization and clean third-party API wrapping.',
      technologies: [
        { name: 'Django & DRF', role: 'REST API proxy layer and custom authentication framework' },
        { name: 'SimpleJWT', role: 'Stateless access and refresh token authentication' },
        { name: 'Redis (django-redis)', role: 'Fast server-side session storage mapping JWT uid to Redmine API keys' },
        { name: 'python-redmine', role: 'Official Python SDK wrapping Redmine REST endpoints' },
        { name: 'CORS & python-decouple', role: 'Cross-origin support and environment-driven configuration' },
      ],
    },
  },
  {
    id: 'solver-wrapper',
    number: '07',
    name: 'Solver Wrapper Platform',
    type: 'Async Execution & Management API',
    period: '2026',
    description:
      'A containerized Django & Celery backend for orchestrating external engineering solver executables with per-case file pipelines, access control and audit reporting.',
    stack: ['Django', 'DRF', 'MySQL', 'Celery', 'Redis', 'Docker'],
    points: [
      'Built async solver execution using Celery tasks and Redis distributed locks to prevent concurrent collisions per solver.',
      'Implemented headless subprocess management with timeout handling, automated stdin prompts, structured error logging and execution-time tracking.',
      'Developed REST APIs for solver and frame CRUD, master input libraries, user manuals, case lifecycle (execute, save, complete, compare) and output bookmarks.',
      'Added role-based solver/manual permissions, scheduled Celery Beat cleanup of unsaved cases, and combined solver/user audit logs with Excel (openpyxl) export.',
    ],
    details: {
      subtitle: 'Containerized Engineering Solver Orchestration & Audit API',
      overview:
        'A Django REST Framework, Celery and Redis backend that wraps legacy command-line engineering solver executables behind a secure web API. Engineers can upload inputs, execute isolated solver runs without manual terminal commands, compare completed cases side by side and export audit logs to Excel.',
      requirements: [
        'Safe execution of long-running external CLI/CMD solver binaries without OS popup freezes',
        'Concurrency protection ensuring conflicting jobs cannot run simultaneously on the same solver',
        'Granular admin controls over solvers, frames, departments, master input libraries and user manuals',
        'Case lifecycle workflows including draft, save, completion, deletion, bookmarks and case comparison',
        'Automated cleanup of abandoned unsaved cases and downloadable compliance audit reports',
      ],
      implementation: [
        {
          title: 'Headless Subprocess Runner',
          description:
            'Built run_wrapper() using subprocess.Popen with CREATE_NO_WINDOW and ctypes.windll SetErrorMode to suppress OS dialogs, a daemon thread feeding periodic ENTER prompts, stdout/stderr file logging, timeout termination and execution-time tracking.',
        },
        {
          title: 'Per-Solver Input/Output Isolation',
          description:
            'Implemented GetWrapperForSolvers() and create_input_directory() to resolve wrapper scripts dynamically by solver type and prepare isolated per-case folders for dependent and standalone solvers.',
        },
        {
          title: 'Celery Queue & Redis Distributed Locks',
          description:
            'Used Redis DB 0 as the Celery broker and DB 1 for result storage and distributed locks (lock:<solver_ref_id>, timeout=5000s, acks_late=True) so concurrent runs targeting the same solver never collide.',
        },
        {
          title: 'Scheduled Cleanup (Celery Beat)',
          description:
            'Configured a daily midnight Celery Beat task (delete_unsaved_cases) to purge abandoned NOT_SAVED cases from both disk storage and MySQL.',
        },
        {
          title: 'Case Comparison, Bookmarks & RBAC',
          description:
            'Developed REST endpoints for execute/save/complete/delete workflows, side-by-side case comparison (compare_cases), output bookmarks, departments and per-user solver/manual permissions (UserSolverAccess, UserPermissions).',
        },
        {
          title: 'Audit Logging & Excel Export',
          description:
            'Combined solver and user activity logs behind filterable admin endpoints with on-demand Excel spreadsheet generation powered by openpyxl, deployed via Docker + Gunicorn with automatic MySQL readiness checks and migrations.',
        },
      ],
      results:
        'Replaced fragile manual CLI execution with a governed, containerized REST platform featuring isolated file pipelines, distributed locking, nightly maintenance and exportable audit trails.',
      conclusion:
        'The Solver Wrapper Platform deepened my practical backend engineering skills across distributed locking, subprocess lifecycle safety, Celery Beat scheduling, RBAC and Dockerized deployment.',
      technologies: [
        { name: 'Django & DRF', role: 'Token-authenticated REST API, ORM models and permission controls' },
        { name: 'MySQL', role: 'Persistent storage for solvers, cases, permissions and audit logs' },
        { name: 'Celery & Celery Beat', role: 'Background solver execution and scheduled midnight cleanup' },
        { name: 'Redis', role: 'Message broker (DB 0), result backend and distributed locks (DB 1)' },
        { name: 'openpyxl', role: 'Dynamic Excel export for combined solver and user audit logs' },
        { name: 'Docker & Gunicorn', role: 'Containerized deployment with DB wait script and auto-migrations' },
      ],
    },
  },
]
