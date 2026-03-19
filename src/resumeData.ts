export const resumeData = {
  personalDetails: {
    name: "Akshay",
    title: "Backend Developer – Python / Django",
    title2: "Backend + Full‑Stack Builder",
    location: "Calicut, Kerala, India",
    phone: "+91 8075951964",
    email: "akshay.e.elayadath@gmail.com",
    github: "https://github.com/akshay55518",
    linkedin: "https://linkedin.com/in/akshay55518",
    instagram: "https://instagram.com/akshay55518",
    resumeLink: "/Akshay.pdf",
    profileImage: "/profile.png",
  },
  professionalSummary:
    "I'm a Python backend developer with hands-on experience building and maintaining production systems using Django and Django REST Framework. I focus on secure authentication workflows, clean REST APIs, and database design/optimization. Alongside backend work, I also build full-stack features with React + Tailwind and experiment with computer-vision prototypes using OpenCV and MediaPipe.",
  skills: [
    { category: "Languages", items: ["Python", "JavaScript"] },
    { category: "Backend Frameworks", items: ["Django", "Django REST Framework", "Flask"] },
    { category: "Databases", items: ["MySQL", "MongoDB", "SQLite", "PostgreSQL"] },
    { category: "Cloud & Infrastructure", items: ["AWS EC2", "AWS S3", "AWS RDS"] },
    { category: "Frontend", items: ["React", "Vite", "Tailwind CSS"] },
    { category: "Tools", items: ["Git", "GitHub", "GitLab", "Docker", "Postman"] },
    {
      category: "Authentication & Security",
      items: ["JWT Authentication", "OTP-based Authentication", "Role-Based Access Control (RBAC)"],
    },
    { category: "Concepts", items: ["REST APIs", "MVC Architecture", "ORM", "API Security"] },
    { category: "Computer Vision", items: ["OpenCV", "MediaPipe", "NumPy"] },
  ],
  experience: [
    {
      role: "Backend Developer (Python)",
      company: "Brandmagics",
      duration: "Nov 2025 – Present",
      achievements: [
        "Developing and maintaining scalable backend systems using Django and Django REST Framework.",
        "Implemented secure authentication and authorization using OTP-based login, JWT authentication, and role-based access control.",
        "Designed and optimized relational database schemas using MySQL to improve query efficiency and data consistency.",
        "Built RESTful APIs with pagination, filtering, validation, and permission handling.",
        "Developed admin, reporting, and analytics APIs for dashboards and operational insights.",
        "Integrated third-party services and internal systems via secure APIs.",
        "Collaborated with frontend, QA, and product teams on business-critical systems.",
      ],
    },
    {
      role: "Python Developer",
      company: "Protec",
      duration: "Jul 2025 – Oct 2025",
      achievements: [
        "Developed backend modules for management and content-driven platforms using Django.",
        "Created REST APIs with pagination, filtering, and role-based permission controls.",
        "Built admin-side APIs for analytics, monitoring, and user management.",
        "Refactored existing codebases and optimized database queries to improve backend performance.",
      ],
    },
    {
      role: "Python Developer Trainee",
      company: "Quest Innovative Solutions",
      duration: "Jun 2023 – Feb 2024",
      achievements: [
        "Gained a strong foundation in Python programming and object-oriented concepts.",
        "Built Django and Flask applications with authentication, CRUD operations, and REST APIs.",
        "Worked with SQL databases, API integrations, and basic frontend-backend interaction.",
      ],
    },
  ],
  projects: [
    {
      title: "AirBooking Platform",
      description:
        "A full-stack flight booking platform with JWT authentication, admin workflows, flight search, bookings, and a modern React UI.",
      category: "Full Stack",
      highlights: [
        "Built Django/DRF APIs for authentication, flight search, and booking flows.",
        "Designed modular Django apps for users, flights, and bookings with serializers and permission classes.",
        "Implemented an admin approval workflow for user registration and flight data management.",
        "Added async background jobs with Celery + Redis for scalable booking confirmation processing.",
        "Developed a React + Tailwind frontend with filters, booking UI, and reusable component architecture.",
      ],
      frameworks: ["Django", "Django REST Framework", "SimpleJWT", "Celery", "Redis", "SQLite", "React", "Vite", "Tailwind CSS"],
    },
    {
      title: "Employee Location Tracker Dashboard",
      description:
        "A modern React dashboard for tracking employee timelines, tasks, and checklists with filtering and export capabilities.",
      category: "Frontend",
      highlights: [
        "Built a three-column layout with projects, live timeline, and checklists for fast operational scanning.",
        "Implemented multi-dimensional filtering (date, employee, project, status, search) to navigate large datasets.",
        "Added export flows for Excel and PDF reports via a modular API service abstraction layer.",
        "Designed a responsive, performance-optimized UI for daily operational use.",
      ],
      frameworks: ["React", "Vite", "JavaScript", "CSS", "API Integration"],
    },
    {
      title: "Authentication System (OTP + JWT)",
      description:
        "A reusable backend authentication module providing secure OTP-based login, JWT token management, and role-based access control for Django web applications.",
      category: "Backend",
      highlights: [
        "Implemented OTP generation and verification workflow for secure user login.",
        "Integrated SimpleJWT for token issuance, validation, and refresh handling.",
        "Designed role-based access control (RBAC) using Django permission classes to protect API endpoints.",
        "Structured authentication services as reusable modules for easy integration across multiple projects.",
        "Secured MySQL-backed user data with proper schema design and access restrictions.",
      ],
      frameworks: ["Django", "Django REST Framework", "SimpleJWT", "MySQL"],
    },
    {
      title: "Driver Fatigue Detection",
      description:
        "A real-time fatigue monitoring prototype using face landmarks to estimate eye/mouth metrics and head pose for alerting.",
      category: "Computer Vision",
      highlights: [
        "Extracted facial landmarks using MediaPipe to calculate Eye Aspect Ratio (EAR), Mouth Aspect Ratio (MAR), and head pose in real time.",
        "Combined multi-signal metrics into a unified fatigue score mapped to alert levels displayed via OpenCV overlays.",
        "Designed a modular detector and scoring pipeline for easy experimentation and threshold tuning.",
      ],
      frameworks: ["Python", "OpenCV", "MediaPipe", "NumPy"],
    },
    {
      title: "Hand Gesture Mouse Controller",
      description:
        "A gesture-based mouse controller using hand tracking to move the cursor, click/drag, right-click, scroll, and toggle control.",
      category: "Computer Vision",
      highlights: [
        "Tracked hand landmarks with MediaPipe and mapped positions to screen coordinates with smoothing and a dead zone for stability.",
        "Implemented pinch-based click/drag and middle-finger tap right-click with cooldown logic to prevent false triggers.",
        "Added scroll mode and a gesture-based enable/disable toggle for safe hands-free OS control.",
      ],
      frameworks: ["Python", "OpenCV", "MediaPipe", "PyAutoGUI", "NumPy"],
    },
    {
      title: "Object Learning and Recognition System",
      description:
        "An interactive object 'memory' tool that detects objects, extracts visual features, and re-identifies them across sessions.",
      category: "Computer Vision",
      highlights: [
        "Detected objects via contour and edge detection, then extracted HSV color histograms and geometric features.",
        "Matched objects across sessions using histogram correlation for reliable visual re-identification.",
        "Persisted learned object metadata to JSON storage and built a simple learn/label workflow for quick experimentation.",
      ],
      frameworks: ["Python", "OpenCV", "MediaPipe", "NumPy", "JSON"],
    },
  ],
  education: [
    {
      degree: "B.Tech in Mechanical Engineering",
      institution: "Ponnaiyah Ramajayam Institute of Science and Technology, Tamil Nadu",
      description: "Completed a four-year engineering degree focused on analytical thinking, technical problem-solving, and applied mathematics. Built a strong foundation in systematic design and engineering principles.",
    },
    {
      degree: "HSC",
      institution: "St. Pauls Higher Secondary School, Calicut University",
      description: "Completed higher secondary education with a focus on science and mathematics. Developed strong fundamentals in physics, chemistry, and analytical reasoning that underpin technical learning.",
    },
    {
      degree: "SSLC",
      institution: "St Francis English Medium School, Kozhikode",
      description: "Completed secondary schooling with a broad academic curriculum. Established core competencies in logical thinking, language, and quantitative skills as the base for further education.",
    },
  ],
} as const;