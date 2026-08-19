export const PROFILE = {
  name: "MOHAMED MAFAZ",
  initials: "MM",
  eyebrow: "FUTURE READY DEVELOPER",
  tagline: "Software Developer | Web • Mobile • AI & ML • IoT Solutions",
  cgpa: "8.3",
  graduation: "2026",
  email: "mafazsafi64@gmail.com",
  phone: "+91 8124817806",
  location: "Madurai, TN, India",
  github: "https://github.com/mohamedmafaz007",
  linkedin:
    "https://www.linkedin.com/in/mdmafaz?utm_source=share_via&utm_content=profile&utm_medium=member_android",
};

export const NAV_LINKS = [
  { label: "ABOUT", href: "#about" },
  { label: "SKILLS", href: "#skills" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "PROJECTS", href: "#projects" },
  { label: "CONTACT", href: "#contact" },
];

const devicon = (n: string, v = "original") =>
  `https://raw.githubusercontent.com/devicons/devicon/master/icons/${n}/${n}-${v}.svg`;
const simple = (n: string, c = "white") => `https://cdn.simpleicons.org/${n}/${c}`;

export type SkillDomain = {
  id: string;
  title: string;
  icon: string;
  number: string;
  description: string;
  stack: { name: string; icon: string }[];
  capabilities: string[];
};

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: "web",
    title: "Web Development",
    icon: "globe",
    number: "01",
    description:
      "Modern, high-performance responsive web applications and dashboards tailored for seamless user experience.",
    stack: [
      { name: "React.js", icon: devicon("react") },
      { name: "TypeScript", icon: devicon("typescript") },
      { name: "JavaScript", icon: devicon("javascript") },
      { name: "Tailwind CSS", icon: simple("tailwindcss", "06B6D4") },
      { name: "Vite", icon: devicon("vitejs") },
      { name: "HTML5 / CSS3", icon: devicon("html5") },
    ],
    capabilities: [
      "Responsive website development",
      "Modern UI/UX implementation",
      "Business & portfolio websites",
      "Admin dashboards & web apps",
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    icon: "server",
    number: "02",
    description:
      "Scalable server-side architecture, RESTful APIs, and secure authentication systems.",
    stack: [
      { name: "Node.js", icon: devicon("nodejs") },
      { name: "Express.js", icon: devicon("express") },
      { name: "REST APIs", icon: simple("postman", "FF6C37") },
      { name: "Python", icon: devicon("python") },
      { name: "Auth / JWT", icon: simple("jsonwebtokens") },
    ],
    capabilities: [
      "REST API development & integration",
      "Authentication & backend services",
      "Database integration & ORM mapping",
      "Server-side debugging & deployment",
    ],
  },
  {
    id: "database",
    title: "Database & Cloud",
    icon: "database",
    number: "03",
    description:
      "Relational & NoSQL database management, cloud asset storage, and robust hosting setups.",
    stack: [
      { name: "PostgreSQL", icon: devicon("postgresql") },
      { name: "MongoDB", icon: devicon("mongodb") },
      { name: "Prisma ORM", icon: simple("prisma") },
      { name: "Neon Postgres", icon: simple("postgresql") },
      { name: "Cloudinary", icon: simple("cloudinary", "3448C5") },
    ],
    capabilities: [
      "Prisma schema design & migrations",
      "Neon serverless PostgreSQL hosting",
      "Cloud asset optimization (Cloudinary)",
      "Production deployment & troubleshooting",
    ],
  },
  {
    id: "mobile",
    title: "Mobile App Development",
    icon: "smartphone",
    number: "04",
    description:
      "Cross-platform mobile applications for Android with clean state management and native feel.",
    stack: [
      { name: "Flutter", icon: simple("flutter", "47C5FB") },
      { name: "Dart", icon: devicon("dart") },
      { name: "Riverpod", icon: simple("flutter", "02569B") },
      { name: "Android", icon: devicon("android") },
      { name: "Google Play", icon: simple("googleplay") },
    ],
    capabilities: [
      "Android application development",
      "Riverpod state management",
      "API-integrated mobile apps",
      "Google Play Console deployment",
    ],
  },
  {
    id: "ai",
    title: "AI / Machine Learning",
    icon: "brain",
    number: "05",
    description:
      "Intelligent computer vision, object detection models, neural networks, and LLM integrations.",
    stack: [
      { name: "OpenCV", icon: devicon("opencv") },
      { name: "YOLOv8 / v3", icon: devicon("python") },
      { name: "TensorFlow", icon: devicon("tensorflow") },
      { name: "PyTorch", icon: devicon("pytorch") },
      { name: "OpenAI / Claude", icon: simple("openai") },
    ],
    capabilities: [
      "Real-time object detection (YOLO / MobileNet)",
      "Computer vision & image processing",
      "OCR / Tesseract text extraction",
      "AI API integration & intelligent automation",
    ],
  },
  {
    id: "iot",
    title: "IoT & Embedded Systems",
    icon: "cpu",
    number: "06",
    description:
      "Hardware automation, microcontrollers, camera IoT modules, and sensor-to-cloud telemetry.",
    stack: [
      { name: "ESP32 / CAM", icon: devicon("arduino") },
      { name: "ESP8266", icon: devicon("cplusplus") },
      { name: "Arduino", icon: devicon("arduino") },
      { name: "Sensors & GPS", icon: simple("espressif") },
      { name: "Blynk / Cloud", icon: simple("blynk") },
    ],
    capabilities: [
      "Camera-based IoT streaming systems",
      "Sensors & hardware integration",
      "GSM / GPS navigation modules",
      "IoT-to-cloud & REST API pipeline",
    ],
  },
  {
    id: "tools",
    title: "Development Tools",
    icon: "wrench",
    number: "07",
    description:
      "Modern developer workflow tools, version control, IDEs, and AI-accelerated programming environments.",
    stack: [
      { name: "Git & GitHub", icon: devicon("git") },
      { name: "VS Code", icon: devicon("vscode") },
      { name: "Arduino IDE", icon: devicon("arduino") },
      { name: "Cursor AI", icon: "https://github.com/getcursor.png" },
      { name: "Antigravity", icon: "https://github.com/deepmind.png" },
    ],
    capabilities: [
      "Git & GitHub collaboration workflows",
      "API testing, debugging & profiling",
      "Thonny & embedded toolchains",
      "AI-assisted rapid prototyping",
    ],
  },
];

export const OFFERINGS = [
  {
    tag: "Web & E-Commerce",
    title: "Business & E-Commerce Portals",
    description:
      "Custom corporate websites, e-commerce stores, product catalogs, and fast booking platforms with modern payment & cart workflows.",
    icon: "shopping-cart",
  },
  {
    tag: "Full-Stack SaaS",
    title: "Admin Dashboards & SaaS Apps",
    description:
      "Rich administrative control panels, analytics dashboards, user management, billing, and invoice generation systems.",
    icon: "layout-dashboard",
  },
  {
    tag: "Mobile Development",
    title: "Cross-Platform Mobile Apps",
    description:
      "Interactive Android & mobile applications crafted with Flutter, Riverpod state management, and Google Play Store readiness.",
    icon: "smartphone",
  },
  {
    tag: "AI & Automation",
    title: "AI & Computer Vision Solutions",
    description:
      "Object detection, YOLOv8 surveillance pipelines, OCR receipt/document scanning, and custom AI API integrations.",
    icon: "brain",
  },
  {
    tag: "IoT & Robotics",
    title: "Smart IoT & Embedded Automation",
    description:
      "ESP32, ESP32-CAM, and sensor-driven hardware solutions with real-time cloud telemetry and mobile/web remote monitoring.",
    icon: "cpu",
  },
  {
    tag: "Maintenance & DevOps",
    title: "Modernization & Production Fixes",
    description:
      "Codebase refactoring, UI/UX redesigns, bug fixing, database migrations, domain setups, and production troubleshooting.",
    icon: "wrench",
  },
];

export const APPROACH = [
  {
    number: "01",
    title: "Requirement & Architecture",
    description:
      "Understanding business goals, scoping user flows, and planning scalable system architecture.",
  },
  {
    number: "02",
    title: "Full-Stack Engineering",
    description:
      "Building clean frontend interfaces, robust backend APIs, and efficient database structures.",
  },
  {
    number: "03",
    title: "Integration & AI/IoT Logic",
    description:
      "Connecting third-party APIs, AI vision models, sensors, and payment/auth pipelines.",
  },
  {
    number: "04",
    title: "Testing & Production Launch",
    description:
      "End-to-end debugging, performance optimization, domain setup, and cloud deployment.",
  },
];

export const EXPERIENCE = [
  {
    period: "2025 - Present",
    current: true,
    role: "Software Developer",
    company: "Aatzy Technologies",
    points: [
      "Architecting and building full-stack web, mobile, AI, and IoT solutions for clients and businesses.",
      "Developing high-performance REST APIs, database schemas, and seamless frontend user experiences.",
      "Leading end-to-end solution engineering, feature delivery, and cloud production deployments.",
    ],
  },
  {
    period: "2024 - 2025",
    current: false,
    role: "Web Developer",
    company: "GlossixPro",
    points: [
      "Engineered modern, responsive web applications and corporate websites with React and Tailwind CSS.",
      "Created smooth micro-animations, interactive components, and high-converting landing pages.",
      "Collaborated on domain integrations, performance tuning, and client project deliverables.",
    ],
  },
  {
    period: "May 2024 - June 2024",
    current: false,
    role: "Django Framework Intern",
    company: "Phoenix Softech",
    points: [
      "Developed and maintained web applications using the Django framework.",
      "Gained hands-on experience in backend development, database integration, and API creation.",
      "Improved understanding of MVC architecture and dynamic web design principles.",
    ],
  },
  {
    period: "June 2023 - July 2023",
    current: false,
    role: "Angular Framework Intern",
    company: "Amizth Infotech",
    points: [
      "Built dynamic and responsive user interfaces using Angular.",
      "Learned component-based development and worked on real-time frontend projects.",
      "Strengthened skills in HTML, CSS, JavaScript.",
    ],
  },
];

export type Project = {
  category: "Web" | "IoT" | "AI";
  kicker: string;
  title: string;
  description: string;
  tags: string[];
  live?: string;
  image?: string;
};

export const PROJECTS: Project[] = [
  {
    category: "Web",
    kicker: "Web Development | Professional Portfolio",
    title: "GlossixPro",
    description:
      "A professional agency website built with modern web technologies, featuring smooth animations and a premium design aesthetic.",
    tags: ["React", "Tailwind CSS", "Framer Motion"],
    live: "https://glossixpro.netlify.app/",
  },
  {
    category: "Web",
    kicker: "Travel Website | MERN Stack",
    title: "WeTreck India",
    description:
      "Full-stack travel booking platform for trekking enthusiasts. Features include destination showcases, package booking, and user reviews.",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    live: "https://wetreckindia.netlify.app/",
  },
  {
    category: "Web",
    kicker: "Web Development | EV Charging Network",
    title: "Safa Power Hub",
    description:
      "Official platform for India's leading EV charging network and clean energy infrastructure, with interactive stations and service info.",
    tags: ["React", "Tailwind CSS", "Vite"],
    live: "https://safapowerhub.com/",
  },
  {
    category: "Web",
    kicker: "Travel & Tourism | Luxury Tours",
    title: "SkyNow Holidays",
    description:
      "Luxury international tour packages and holiday booking portal featuring curated itineraries and global travel solutions.",
    tags: ["Next.js", "React", "Tailwind CSS"],
    live: "https://www.skynowholidays.com/",
  },
  {
    category: "Web",
    kicker: "Travel Agency | Tour Operator Portal",
    title: "Planet Life Holidays",
    description:
      "Comprehensive travel agency platform offering customized vacation packages, domestic and international tour bookings.",
    tags: ["React", "Tailwind CSS", "JavaScript"],
    live: "https://planetlifeholidays.com/",
  },
  {
    category: "Web",
    kicker: "E-Commerce | Festive Crackers Store",
    title: "Radhe Crackers",
    description:
      "Online fireworks and festive crackers shopping portal featuring product catalogues, quick pricing, and direct ordering.",
    tags: ["PHP / Laravel", "Tailwind CSS", "E-Commerce"],
    live: "https://radhecrackers.com/",
  },
  {
    category: "Web",
    kicker: "Web Application | Matrimonial Portal",
    title: "Sri Mayan Matrimony",
    description:
      "Modern matrimonial and matchmaking portal connecting verified profiles with intuitive search and family connect features.",
    tags: ["React", "Node.js", "Full Stack"],
    live: "https://srimayanmatrimony.com/",
  },
  {
    category: "Web",
    kicker: "FinTech | Chit Funds & Savings",
    title: "Sri Mangalam Chit Funds",
    description:
      "Trusted financial services and chit fund management portal offering transparent savings plans and customer schemes.",
    tags: ["Next.js", "React", "Tailwind CSS"],
    live: "https://www.srimangalamchitfundsnellai.com/",
  },
  {
    category: "Web",
    kicker: "Corporate Portal | Engineering & Fabrication",
    title: "Metallica GCC",
    description:
      "Corporate industrial website showcasing specialized engineering services, metal fabrication projects, and supply solutions across GCC.",
    tags: ["React", "Tailwind CSS", "Modern Web"],
    live: "https://metallicagcc.com/",
  },
  {
    category: "Web",
    kicker: "Web Development | Luxury Spa & Wellness",
    title: "Diosa Bali Spa",
    description:
      "A high-end luxury wellness sanctuary website offering bespoke spa booking, organic body rituals, and holistic wellness showcase.",
    tags: ["Next.js", "React", "Tailwind CSS"],
    live: "https://diosabalispa.vercel.app/",
  },
  {
    category: "IoT",
    kicker: "Robotics | IoT",
    title: "Autonomous Fire Fighting Bot",
    description:
      "An autonomous robot designed to detect and extinguish small fires using flame sensors and water pumping mechanisms.",
    tags: ["Arduino/ESP32", "Flame Sensors", "Motor Drivers"],
    image:
      "https://images.unsplash.com/photo-1555255707-c07966088b7b?q=80&w=2070&auto=format&fit=crop",
  },
  {
    category: "IoT",
    kicker: "IoT | Smart Home",
    title: "Home Automation System",
    description:
      "Smart home system enabling remote control of appliances via smartphone app, featuring voice control integration and energy monitoring.",
    tags: ["IoT", "NodeMCU", "Blynk App"],
    image:
      "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?q=80&w=2070&auto=format&fit=crop",
  },
  {
    category: "AI",
    kicker: "AI Vision | Accessibility",
    title: "Object Detection for Visually Impaired",
    description:
      "Smart vision system using AI to detect objects and provide audio feedback to assist visually impaired users in navigation.",
    tags: ["OpenCV", "Python", "TensorFlow"],
    image:
      "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=2070&auto=format&fit=crop",
  },
  {
    category: "IoT",
    kicker: "Environmental Robotics",
    title: "Autonomous Water Hyacinth Bot",
    description:
      "Autonomous boat robot capable of identifying and clearing water hyacinths from water bodies to improve ecosystem health.",
    tags: ["Robotics", "Computer Vision", "Eco-Tech"],
    image:
      "https://images.unsplash.com/photo-1574943320219-553eb213f72d?q=80&w=2070&auto=format&fit=crop",
  },
];
