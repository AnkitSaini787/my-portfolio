export const projectsData = [
  {
    id: 1,
    slug: "trackify-gps",
    title: "Trackify – Live GPS Tracking",
    shortTitle: "Trackify GPS",
    category: "Mobile",
    tagline: "Real-time GPS tracking & vehicle management for Android",
    description:
      "Trackify is a comprehensive, real-time GPS tracking and vehicle management application built natively for Android. Designed to provide users with precise location tracking, emergency SOS capabilities, and detailed analytics, Trackify serves as a complete solution for personal and fleet vehicle monitoring.",
    image: "/trackify_gps.png",
    color: "#3b82f6",
    gradient: "linear-gradient(135deg, #3b82f6, #06b6d4)",
    icon: "📍",
    features: [
      {
        icon: "🛰️",
        title: "Real-Time Live Tracking",
        desc: "View the exact live location of vehicles on an interactive map with minimal latency.",
      },
      {
        icon: "🔲",
        title: "Geofencing & Alerts",
        desc: "Create custom geographical boundaries and receive instant push notifications when a vehicle enters or exits safe zones.",
      },
      {
        icon: "🆘",
        title: "SOS Emergency System",
        desc: "One-tap SOS feature that instantly broadcasts the user's current location to predefined emergency contacts.",
      },
      {
        icon: "📤",
        title: "Location Sharing",
        desc: "Securely share live location links with family and friends for a defined period.",
      },
      {
        icon: "📊",
        title: "Track History & Reports",
        desc: "Access historical route playback and generate comprehensive movement reports.",
      },
      {
        icon: "🚗",
        title: "Multi-Vehicle Management",
        desc: "Seamlessly add, manage, and monitor multiple tracking devices/vehicles from a single dashboard.",
      },
      {
        icon: "🌐",
        title: "Multi-language Support",
        desc: "Fully localized application supporting multiple languages including Hindi.",
      },
      {
        icon: "💎",
        title: "Subscription Management",
        desc: "Built-in module for handling user subscriptions and premium features access.",
      },
    ],
    techStack: {
      core: [
        { name: "Kotlin", icon: "🟣" },
        { name: "Jetpack Compose", icon: "🎨" },
        { name: "MVVM Architecture", icon: "🏗️" },
      ],
      libraries: [
        { name: "Navigation Compose", icon: "🧭" },
        { name: "ViewModel & StateFlow", icon: "🔄" },
        { name: "Google Maps Compose", icon: "🗺️" },
        { name: "Google Play Services (Location)", icon: "📍" },
      ],
      backend: [
        { name: "Firebase Auth", icon: "🔐" },
        { name: "Firebase Realtime DB", icon: "⚡" },
        { name: "Cloud Firestore", icon: "☁️" },
        { name: "Firebase Cloud Messaging", icon: "📬" },
        { name: "Firebase Cloud Storage", icon: "🗄️" },
      ],
    },
    architecture: [
      {
        step: "01",
        title: "Location Fetching & Foreground Services",
        desc: "Utilizes Android Foreground Service with Fused Location Provider Client to continuously monitor GPS coordinates, even when the app is backgrounded or killed.",
      },
      {
        step: "02",
        title: "Real-time Synchronization",
        desc: "Location data streams to Firebase Realtime Database. The Compose UI observes database nodes using Kotlin Flows, instantly redrawing map markers for smooth live-movement.",
      },
      {
        step: "03",
        title: "State Management",
        desc: "TrackingViewModel and AuthViewModel handle business logic via Firebase Repositories. UI layers observe StateFlow and react to state emissions (Loading, Success, Error).",
      },
      {
        step: "04",
        title: "Geofencing & Notifications",
        desc: "Geofence coordinates are saved to Firestore. Background workers check vehicle locations against boundaries and trigger FCM notifications when breached.",
      },
      {
        step: "05",
        title: "Security & Permissions",
        desc: "Best practices for Android 14+ with granular location access (Foreground, Background, Precise) and post notifications via a dedicated PermissionSetupScreen.",
      },
    ],
    highlights: [
      "Architected entire application from scratch using modern Jetpack Compose",
      "Integrated complex map rendering and marker animations using Google Maps Compose",
      "Designed Firebase database schema optimized for rapid read/writes",
      "Implemented battery-optimized background location services",
      "Premium, responsive UI/UX across various screen sizes",
    ],
  },
  {
    id: 2,
    slug: "mobistock",
    title: "MoBiStock – Inventory & Billing",
    shortTitle: "MoBiStock",
    category: "Mobile",
    tagline: "Offline-first inventory management & billing for mobile retail shops",
    description:
      "MoBiStock is a comprehensive, offline-first Android application designed specifically for mobile retail shops. It streamlines daily operations by managing inventory, tracking IMEI numbers, generating sales bills, and providing deep insights into profits and stock levels.",
    image: "/mobistock.png",
    color: "#8b5cf6",
    gradient: "linear-gradient(135deg, #8b5cf6, #ec4899)",
    icon: "📱",
    features: [
      {
        icon: "📊",
        title: "Interactive Dashboard",
        desc: "High-level overview with Total Investment, Stock Value, Revenue, and Profit metrics plus low stock alerts.",
      },
      {
        icon: "📦",
        title: "Advanced Inventory Management",
        desc: "Separate tracking for Devices & Accessories with real-time stock monitoring and restocking system.",
      },
      {
        icon: "🏷️",
        title: "Dedicated IMEI Tracking",
        desc: "Robust IMEI system preventing duplicates, linked to specific devices with automatic status updates on sale.",
      },
      {
        icon: "🛒",
        title: "Sales & Billing System",
        desc: "Smart cart with multi-product support, real-time discount/profit calculation, and customer records.",
      },
      {
        icon: "📈",
        title: "Profit & Analytics",
        desc: "Analyze revenue and profit margins over custom date ranges (Daily, Weekly, Monthly) with top-selling insights.",
      },
      {
        icon: "🔔",
        title: "Alert System",
        desc: "Automated low stock notifications with unread alert counters for critical inventory updates.",
      },
      {
        icon: "⚙️",
        title: "Settings & Data Export",
        desc: "Dynamic theming (Light/Dark/System), PDF/CSV reports export, and full database backup capabilities.",
      },
    ],
    techStack: {
      core: [
        { name: "Kotlin", icon: "🟣" },
        { name: "Jetpack Compose", icon: "🎨" },
        { name: "Material Design 3", icon: "✨" },
        { name: "MVVM Architecture", icon: "🏗️" },
      ],
      libraries: [
        { name: "Navigation Compose", icon: "🧭" },
        { name: "Kotlin Coroutines & Flow", icon: "🔄" },
        { name: "Jetpack DataStore", icon: "💾" },
        { name: "Android FileProvider", icon: "📁" },
      ],
      backend: [
        { name: "Custom SQLite (SQLiteOpenHelper)", icon: "🗃️" },
        { name: "Repository Pattern", icon: "📋" },
        { name: "100% Offline Architecture", icon: "📴" },
      ],
    },
    architecture: [
      {
        step: "01",
        title: "Offline-First Approach",
        desc: "Robust custom SQLite database with strict Foreign Key constraints and Cascade Deletions guaranteeing 100% data integrity without internet.",
      },
      {
        step: "02",
        title: "Complex Relational Queries",
        desc: "Native JOIN operations in SQLite to calculate dynamic metrics like Total Profit and Stock Value directly at the database level.",
      },
      {
        step: "03",
        title: "Reactive UI with Compose",
        desc: "Entirely Jetpack Compose UI with highly reusable components (custom cards, dialogs, form fields) and reduced code complexity.",
      },
      {
        step: "04",
        title: "Safe Data Handling",
        desc: "Jetpack DataStore for asynchronous and thread-safe user preference management instead of deprecated SharedPreferences.",
      },
    ],
    highlights: [
      "100% offline architecture with complex SQLite relational queries",
      "Custom-built inventory management with IMEI tracking",
      "Real-time profit/loss calculations at database level",
      "PDF/CSV report generation with secure file sharing",
      "Dynamic theming with Material Design 3",
    ],
  },
  {
    id: 3,
    slug: "vahan-setu",
    title: "Vahan Setu – Digital Transport",
    shortTitle: "Vahan Setu",
    category: "Full Stack",
    tagline: "Multi-role digital logistics & fleet management ecosystem",
    description:
      "Vahan Setu (BTC Transport) is a comprehensive, multi-role digital logistics and fleet management Android application. Designed with a 'Zero-Leaked-Data' philosophy, it offers a secure, real-time ecosystem connecting transporters (admins), drivers, consigners, and staff.",
    image: "/vahan_setu.png",
    color: "#f59e0b",
    gradient: "linear-gradient(135deg, #f59e0b, #ef4444)",
    icon: "🚚",
    features: [
      {
        icon: "👑",
        title: "Admin & Fleet Management",
        desc: "Fleet control, GPS live tracking, RTO document vault, company setup, tax invoices, and data backup/restore.",
      },
      {
        icon: "🚚",
        title: "Driver Panel",
        desc: "Real-time job dispatch with Online/Offline toggles, 5-min timeout window, trip status updates, and Google Maps navigation.",
      },
      {
        icon: "📦",
        title: "Consigner & Trip Operations",
        desc: "Service requests (SR), real-time shipment tracking, dynamic rate calculation, E-POD with signature capture.",
      },
      {
        icon: "📈",
        title: "Finance & Khata System",
        desc: "Master ledger, Party/Truck/Fleet Khata, bank/cash accounts, Day Book, P&L statements, and balance sheets.",
      },
      {
        icon: "💬",
        title: "Communication & Support",
        desc: "In-app chat for Admin-User communication, support chat, and broadcast notifications across the community.",
      },
      {
        icon: "📄",
        title: "Digital Documents",
        desc: "Automated PDF generation for invoices, E-Bilty, reports using iText7 Core library.",
      },
    ],
    techStack: {
      core: [
        { name: "Java / Kotlin", icon: "☕" },
        { name: "Material Design", icon: "🎨" },
        { name: "3D CardViews", icon: "🃏" },
        { name: "RecyclerViews", icon: "📜" },
      ],
      libraries: [
        { name: "Google Maps API", icon: "🗺️" },
        { name: "Google Play Services Location", icon: "📍" },
        { name: "iText7 Core (PDF)", icon: "📄" },
        { name: "Background GPS Services", icon: "🛰️" },
      ],
      backend: [
        { name: "Firebase Realtime DB", icon: "⚡" },
        { name: "Firebase Auth", icon: "🔐" },
        { name: "Firebase Cloud Storage", icon: "☁️" },
        { name: "Firebase BOM", icon: "📦" },
      ],
    },
    architecture: [
      {
        step: "01",
        title: "Request Creation",
        desc: "Consigner creates a new Service Request (SR) detailing cargo, pickup, and drop locations from their dashboard.",
      },
      {
        step: "02",
        title: "Dispatch & Assignment",
        desc: "Admin reviews the SR and assigns it to an available, nearby Driver.",
      },
      {
        step: "03",
        title: "Driver Action",
        desc: "Driver receives real-time push notification with a 5-minute window to Accept or Reject the assignment.",
      },
      {
        step: "04",
        title: "In-Transit Tracking",
        desc: "Driver's GPS is broadcast to Admin and Consigner. Status progresses: On Way → Arrived → Completed.",
      },
      {
        step: "05",
        title: "E-POD & Financials",
        desc: "Driver captures receiver's signature (E-POD). System auto-calculates freight/expenses, updates Khata ledgers and Driver earnings.",
      },
      {
        step: "06",
        title: "Review",
        desc: "Consigner rates the driver, completing the full lifecycle of the trip.",
      },
    ],
    highlights: [
      "Complex state management across 5+ simultaneous user roles",
      "Enterprise-grade double-entry Khata/Ledger accounting system",
      "Optimized continuous background GPS tracking",
      "Digital transformation of paper processes (Bilty, POD, RTO docs)",
      "Role-based access control (RBAC) for data security",
    ],
  },
  {
    id: 4,
    slug: "ideato",
    title: "IdeaTo: AI-Powered Idea Incubation Platform",
    shortTitle: "IdeaTo",
    category: "Web App",
    tagline: "AI-powered idea incubation & collaboration platform",
    description:
      "IdeaTo is a modern, responsive web application designed specifically for developers, creators, and tech enthusiasts. It serves as a centralized hub to pitch, explore, validate, and collaborate on project ideas, integrating AI semantic search and real-time collaboration.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
    color: "#10b981",
    gradient: "linear-gradient(135deg, #10b981, #3b82f6)",
    icon: "💡",
    features: [
      {
        icon: "🧠",
        title: "AI-Driven Semantic Search",
        desc: "Uses Google Generative AI (Gemini) and Pinecone Vector Database to return conceptually similar ideas rather than exact keyword matches.",
      },
      {
        icon: "⚡",
        title: "Real-Time Idea Feed",
        desc: "Instant live updates for new ideas, upvotes, and comments without page refreshes, powered by Firebase Cloud Firestore.",
      },
      {
        icon: "👤",
        title: "Comprehensive User Ecosystem",
        desc: "Dynamic profiles, bookmarking, built-in networking, and secure authentication to find perfect collaborators.",
      },
      {
        icon: "🏷️",
        title: "Categorization & Filtering",
        desc: "Structured tags and skill level requirements to match developers with suitable projects.",
      },
    ],
    techStack: {
      core: [
        { name: "React.js", icon: "⚛️" },
        { name: "Vite", icon: "⚡" },
        { name: "React Router", icon: "🧭" },
        { name: "Custom CSS", icon: "🎨" },
      ],
      libraries: [
        { name: "Lucide-React", icon: "🖼️" },
        { name: "Google Gen AI", icon: "🤖" },
        { name: "Pinecone", icon: "🌲" },
      ],
      backend: [
        { name: "Firebase Firestore", icon: "🔥" },
        { name: "Firebase Auth", icon: "🔐" },
        { name: "Firebase Storage", icon: "🗄️" },
      ],
    },
    architecture: [
      {
        step: "01",
        title: "Idea Creation",
        desc: "User posts a new idea which is sent to the Gemini API for processing.",
      },
      {
        step: "02",
        title: "Vector Generation",
        desc: "Gemini's text-embedding-004 model generates a 768-dimensional numerical vector representing semantic meaning.",
      },
      {
        step: "03",
        title: "Storage",
        desc: "Vector is upserted to Pinecone DB while raw textual data is saved in Firestore for client-side rendering.",
      },
      {
        step: "04",
        title: "Semantic Querying",
        desc: "Search queries are vectorized and compared via cosine similarity in Pinecone, instantly returning relevant ideas.",
      },
    ],
    highlights: [
      "AI semantic search using Google Gemini and Pinecone",
      "Real-time database updates and live collaboration via Firestore",
      "Performance optimized with React lazy loading and Suspense",
      "Modern UI with glassmorphism and sleek micro-animations",
      "Scalable decoupled architecture for data and search infrastructure",
    ],
  },
  {
    id: 5,
    slug: "barcode-generator",
    title: "Barcode & QR Code Generator",
    shortTitle: "Barcode Generator",
    category: "Mobile",
    tagline: "Offline multi-format barcode generator & scanner with PDF export",
    description:
      "A fast, reliable, native Android utility application to seamlessly generate, scan, and manage various types of barcodes. Features offline SQLite storage, automatic PDF report generation, and smart monetization via Google AdMob.",
    image: "/barcode_generator.png",
    color: "#f43f5e",
    gradient: "linear-gradient(135deg, #f43f5e, #f97316)",
    icon: "🔲",
    features: [
      {
        icon: "🔄",
        title: "Multi-Format Generation",
        desc: "Instantly generate QR Code, Code 128, Code 39, EAN-13, and UPC-A formats.",
      },
      {
        icon: "📷",
        title: "Integrated Smart Scanner",
        desc: "Fast and accurate built-in scanner to read almost any standard barcode format using the device camera.",
      },
      {
        icon: "📄",
        title: "Instant PDF Exporting",
        desc: "Automatically generates and downloads a structured PDF report containing scanned data, timestamp, and visual barcode.",
      },
      {
        icon: "🗃️",
        title: "Offline History Management",
        desc: "Locally persists generated and scanned barcode histories in a SQLite database via Base64 encoding.",
      },
      {
        icon: "💰",
        title: "Smart Monetization",
        desc: "Strategically integrated Google AdMob with App Open Ads and In-App Reviews via Google Play Core API.",
      },
    ],
    techStack: {
      core: [
        { name: "Java", icon: "☕" },
        { name: "Android SDK", icon: "📱" },
        { name: "Material Components", icon: "🎨" },
      ],
      libraries: [
        { name: "ZXing", icon: "🦓" },
        { name: "iText PDF", icon: "📄" },
        { name: "Glide", icon: "🖼️" },
        { name: "SQLite", icon: "💾" },
      ],
      backend: [
        { name: "Google AdMob", icon: "📈" },
        { name: "Play Core API", icon: "⭐" },
        { name: "Offline Architecture", icon: "📴" },
      ],
    },
    architecture: [
      {
        step: "01",
        title: "Generation Flow",
        desc: "User input is encoded into a BitMatrix by ZXing Writer, converted into an Android Bitmap, and rendered.",
      },
      {
        step: "02",
        title: "Smart Scanning & PDF",
        desc: "IntentIntegrator reads barcode, extracts payload, generates visual QR, and constructs a PDF document directly to downloads.",
      },
      {
        step: "03",
        title: "Data Persistence",
        desc: "Barcodes are serialized into Base64 byte arrays and stored in structured SQLite tables to separate generated from scanned content.",
      },
    ],
    highlights: [
      "Unified two-way utility tool for both generation and scanning",
      "Automatic PDF reporting for verifiable logistics documentation",
      "Completely offline-capable utilizing local SQLite database",
      "Optimized lifecycle management for seamless App Open Ads",
      "Fast processing engine powered by ZXing library",
    ],
  },
  {
    id: 6,
    slug: "internet-banking",
    title: "Internet Banking System (iBank)",
    shortTitle: "Internet Banking",
    category: "Full Stack",
    tagline: "Secure web-based banking simulation with client, staff, and admin portals",
    description:
      "The Internet Banking System (iBank) is a comprehensive web-based banking application designed to simulate real-world financial operations. It provides a secure and interactive environment for clients to manage their bank accounts, perform financial transactions, and track their financial history, alongside robust administrative and staff portals.",
    image: "/internet_banking.png",
    color: "#0ea5e9",
    gradient: "linear-gradient(135deg, #0ea5e9, #2563eb)",
    icon: "🏦",
    features: [
      {
        icon: "👤",
        title: "Client Portal",
        desc: "Secure authentication, account management, and seamless financial transactions including deposits, withdrawals, and transfers.",
      },
      {
        icon: "👨‍💼",
        title: "Staff / Teller Portal",
        desc: "Manage clients and accounts, oversee transaction processing, and generate detailed financial reports.",
      },
      {
        icon: "👑",
        title: "Admin Dashboard",
        desc: "Superuser control with advanced analytics, interactive charts for banking metrics, and complete role management.",
      },
      {
        icon: "🔐",
        title: "Secure Transactions",
        desc: "Accurate real-time wallet balance calculations and robust handling of core banking operations.",
      },
    ],
    techStack: {
      core: [
        { name: "PHP", icon: "🐘" },
        { name: "JavaScript", icon: "⚡" },
        { name: "HTML5/CSS3", icon: "🌐" },
      ],
      libraries: [
        { name: "Bootstrap", icon: "🎨" },
        { name: "AdminLTE", icon: "📊" },
        { name: "jQuery", icon: "🧩" },
        { name: "Chart.js", icon: "📈" },
      ],
      backend: [
        { name: "MySQL", icon: "🗄️" },
        { name: "LAMP/XAMPP", icon: "⚙️" },
      ],
    },
    architecture: [
      {
        step: "01",
        title: "Role-Based Access Control (RBAC)",
        desc: "Secure sessions and dedicated routing configured separately for Admin, Staff, and Client portals.",
      },
      {
        step: "02",
        title: "Relational Database Design",
        desc: "Optimized MySQL schemas designed to handle complex financial transactions accurately and reliably.",
      },
      {
        step: "03",
        title: "Real-time Balance Calculation",
        desc: "Dynamic computation of wallet balances based on aggregated deposit, withdrawal, and transfer records.",
      },
      {
        step: "04",
        title: "Data Visualization",
        desc: "Integration of Chart.js to render complex raw banking metrics into intuitive, interactive analytical graphs.",
      },
    ],
    highlights: [
      "End-to-end full-stack web development with PHP and MySQL",
      "Implementation of robust Role-Based Access Control (RBAC)",
      "Secure handling of financial transactions and account balances",
      "Interactive data visualization for administrative analytics",
      "Classic LAMP stack architecture with intuitive AdminLTE dashboards",
    ],
  },
];

export function getProjectBySlug(slug) {
  return projectsData.find((p) => p.slug === slug) || null;
}

export function getAllProjectSlugs() {
  return projectsData.map((p) => p.slug);
}
