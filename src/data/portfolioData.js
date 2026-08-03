
//  HAZ'S PORTFOLIO DATA

export const PERSONAL_INFO = {
  name: "Fathiah Haziqah",
  shortName: "Haz",
  title: "Computer Science Student",
  university: "Universiti Kebangsaan Malaysia (UKM)",
  specialization: "Software Technology",
  email: "fathiahhaziqah66@gmail.com",           // ← update
  github: "https://github.com/fathiahhaziqah66-ops", // ← update
  linkedin: "https://www.linkedin.com/in/fathiahhaziqah", // ← update
  description:
    "Final-year CS student specializing in Computer Science (Software Technology) at UKM. Passionate about Software/Mobile/Web Development and building tech that matters.",
  profilePhoto: "/profile.jpg",  // ← put your photo as public/profile.jpg
  resumeLink: "/certificates/Fathiah_Haziqah_CV.pdf", // ← link to your resume PDF
  typingWords: [
    "Mobile Developer",
    "Web Developer",
    "Software Developer",
    "Tech Development",
    "Software Computing/Technology Enthusiast",
    "Final Year @ UKM",
  ],
  techStack: ["Kotlin", "Firebase", "Android Studio", "VSCode", "Java", "Python", "Linux", "C++/C", "JavaScript", "SQL", "HTML/CSS/PHP"],
};

export const STATS = [
  { value: "3.67",  label: "CGPA",           description: "Distinction" },
  { value: "8+",    label: "Projects",        description: "Academic & personal projects" },
  { value: "2×",    label: "Dean's List",     description: "Consecutive academic excellence" },
  { value: "7+",    label: "Certifications",  description: "Industry & academic certs" },
];

// ─── PROJECTS ────────────────────────────────────────────────
// Images: place files in /public/projects/<filename>
// Demo videos: YouTube full URL
export const PROJECTS = [
  {
    id: "spending-tracker",
    title: "Spending Tracker",
    category: "Mobile Development",
    tags: ["Android", "Java", "SQLite", "Material UI"],
    image: "/projects/spending-tracker.gif",
    demoVideos: [
      "https://youtu.be/MOyeYNpEVvE",
      "https://youtu.be/1UnhFMxuRjg",
    ],
    liveLink: "",
    context:
      "A personal finance Android app that helps users log, categorise, and visualise their daily spending habits.",
    problem:
      "Students often lose track of where their money goes, leading to unplanned overspending with no clear visibility into patterns.",
    mission:
      "Build an intuitive, lightweight Android app to record expenses, view summaries, and set simple budget goals.",
    approach:
      "Java + SQLite for local offline-first storage. Material Design components deliver a clean, familiar Android UX.",
  },
{
  id: "smpweb2",
  title: "SMPWEB 2.0",
  category: "App Development",
  tags: ["Java", "IDE Eclipse", "SQL", "OOP"],
  image: "/projects/smpweb.gif",
  demoVideos: ["/projects/smpweb2.gif"],
  liveLink: "",
  context:
    "A revamped school management system built using Java in IDE Eclipse for managing student records, exam results, and announcements.",
  problem:
    "The original system had an outdated interface and no proper data management — frustrating for both admin staff and students.",
  mission:
    "Redesign and re-engineer the system with a cleaner interface and optimised data handling.",
  approach:
    "Java OOP principles kept the codebase clean and maintainable. IDE Eclipse used for development with SQL for data storage.",
},
{
  id: "healthymeal",
  title: "HealthyMeal",
  category: "Mobile Development",
  tags: [
    "Kotlin",
    "Firebase",
    "Android Studio",
    "Firestore",
    "Jetpack Compose",
  ],
  image: "/projects/healthymeal.gif",

  demoVideos: [
    "https://drive.google.com/file/d/1Ga7uO9UqdUYgiXagU2FM3Evi5HvHymTK/preview",
    "https://drive.google.com/file/d/1xdrYsY8la06hG-j0oLH2G-T8qc3EpnjI/preview",
    "https://drive.google.com/file/d/11rG95FfvfYRQIrAUJ0an2PytdoU2dmj2/preview",
    "https://drive.google.com/file/d/1SqiXUvHt4D6KTo3bis9KXw2dEfcs7HzT/preview",
    "https://drive.google.com/file/d/1XRHkTR3119yD2KZ39S_P0xNth_0XeXGR/preview",
  ],

  liveLink: "",

  extraLinks: [
    {
      label: "🎞 Presentation Video",
      url: "https://canva.link/wh3zkzch4b23mmp",
    },
    {
      label: "📊 Presentation Slides",
      url: "https://canva.link/kmgfznudtd4eiy4",
    },
  ],

  context:
    "Final Year Project — a Kotlin-based food ordering Android app (SDG 3) designed for elderly Malaysians, featuring voice commands and multilingual support.",

  problem:
    "Elderly users struggle with complex ordering interfaces — small fonts, confusing navigation, and no voice accessibility.",

  mission:
    "Deliver an accessible, voice-enabled food ordering platform (Buyer / Vendor / Admin roles) with location-based restaurant filtering.",

  approach:
    "Firebase Auth & Firestore for real-time sync. Room Database for offline persistence. Hybrid Storage Architecture for cross-device scalability. Large UI components and Android SpeechRecognizer for accessibility.",
},
  {
    id: "western-restaurant",
    title: "Western Restaurant",
    category: "Web Development",
    tags: ["HTML", "CSS", "js", "UI/UX", "PHP", "bootstrap", "htaccess"],
    image: "/projects/western-restaurant.gif",
    demoVideos: [],
    liveLink: "",
    context:
      "A themed food-ordering Web system for a fictional western-cuisine restaurant.",
    problem:
      "Showed how a small restaurant can shift from manual order-taking to a digital platform at minimal cost.",
    mission:
      "Build a visually appealing web page where customers browse menus, place orders, and view order history.",
    approach:
      "UKM Server as Database for instant menu updates. Warm colour palette and custom icons reinforce the western aesthetic.",
  },
  {
    id: "ukmride-figma",
    title: "UKMRide — Figma Design",
    category: "UI/UX Design",
    tags: ["Figma", "Prototyping", "Mobile UI", "User Research"],
    image: "/projects/ukmride.gif",
    demoVideos: [],
    liveLink: "",
    context:
      "A high-fidelity Figma prototype for a campus ride-sharing mobile app for UKM students.",
    problem:
      "UKM's large campus creates transportation headaches. Students lacked a dedicated carpooling solution.",
    mission:
      "Design a complete UI/UX prototype covering booking, driver matching, payment, and safety flows.",
    approach:
      "User interviews informed pain-point discovery. Gestalt principles and UKM brand colours shaped the visual language.",
  },
  {
    id: "hazbakery",
    title: "HazBakery",
    category: "App Development",
    tags: ["JavaScript", "Responsive Design"],
    image: "/projects/hazbakery.gif",
    demoVideos: [],
    liveLink: "",
    context:
      "A front-end e-commerce site for a personal home-bakery brand with WhatsApp order integration.",
    problem:
      "Home bakers rely on messy Instagram DMs — a proper catalogue page streamlines customer enquiries.",
    mission:
      "Create an attractive, responsive product showcase that reflects a warm, homemade brand aesthetic.",
    approach:
      "Pure HTML/CSS/JS keeps the site lightweight. Pastel palette matches the brand. WhatsApp deeplink removes order friction.",
  },
  {
    id: "wedding-invitation",
    title: "Wedding Invitation App",
    category: "Mobile Development",
    tags: ["Android Studio", "Kotlin", "Firebase", "Animation"],
    image: "/projects/wedding.gif",
    demoVideos: [
      "https://youtu.be/16p3P0FqHUI",
      "https://youtu.be/BH8Cq0by2qs",
      "https://youtu.be/uQaDTiEP3s4",
      "https://youtu.be/UV4GGN6pNSY",
    ],
    liveLink: "",
    context:
      "A digital wedding invitation Android app with RSVP forms and photo galleries.",
    problem:
      "Physical invitations are costly and wasteful. A digital version can be personalised and shared instantly.",
    mission:
      "Build a beautiful, animated invitation app with real-time RSVP tracking and photo sharing.",
    approach:
      "Lottie animations create an elegant opening experience. Firebase stores RSVP data live. UI adapts to the couple's colour scheme.",
  },
  {
    id: "java-quiz-game",
    title: "Java Client-Server Quiz Game",
    category: "Networking",
    tags: ["Java", "TCP/IP", "Socket Programming", "Multithreading"],
    image: "/projects/quiz-game.gif",
    demoVideos: [],
    liveLink: "https://drive.google.com/drive/folders/11JRbtXCxxGkgL0mdCws8fHbgQ1HHq4LH",
    context:
      "A multiplayer quiz game using Java TCP client-server architecture for a network programming assignment.",
    problem:
      "Socket programming concepts are abstract without hands-on building — a real game makes the theory concrete.",
    mission:
      "Implement a multi-client quiz server handling concurrent connections, question distribution, and score tracking.",
    approach:
      "Java ServerSocket with thread-per-client concurrency. Custom application-layer protocol for question/answer message framing.",
  },
  {
    id: "smtp-pop3",
    title: "SMTP/POP3 Email Demo",
    category: "Networking",
    tags: ["Python", "SMTP", "POP3", "Email Protocols"],
    image: "/projects/smtp.gif",
    demoVideos: [],
    liveLink: "https://drive.google.com/drive/folders/11JRbtXCxxGkgL0mdCws8fHbgQ1HHq4LH",
    context:
      "A demo of SMTP and POP3 email protocols implemented from scratch with Python sockets.",
    problem:
      "Email protocols are black boxes to most developers — understanding them at byte level is vital for cybersecurity.",
    mission:
      "Implement SMTP sending and POP3 receiving without high-level libraries to understand protocol internals.",
    approach:
      "Raw Python sockets handle TCP. State machines manage SMTP conversation flow. Wireshark captures validated the implementation.",
  },
];

// ─── CERTIFICATIONS ──────────────────────────────────────────
// Place certificate files in /public/certificates/<filename>
export const CERTIFICATIONS = [
  {
    id: "dse",
    title: "DevSecOps Essentials (D|SE)",
    issuer: "EC-Council",
    date: "13 May 2026",
    certNumber: "498016",
    file: "/certificates/ec-council-dse.jpg",
    color: "#e63946",
  },
  {
    id: "cisco-intro",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    date: "18 May 2026",
    certNumber: "",
    file: "/certificates/cisco-intro-cybersecurity.pdf",
    color: "#1d6fa5",
  },
  {
    id: "cisco-ctm",
    title: "Cyber Threat Management",
    issuer: "Cisco Networking Academy",
    date: "8 May 2026",
    certNumber: "",
    file: "/certificates/cisco-ctm.pdf",
    color: "#1d6fa5",
  },
  {
    id: "rh124",
    title: "Red Hat System Administration I (RH124)",
    issuer: "Red Hat Academy",
    date: "13 April 2026",
    certNumber: "",
    file: "/certificates/rh124.pdf",
    color: "#ee0000",
  },
  {
    id: "rh134",
    title: "Red Hat System Administration II (RH134)",
    issuer: "Red Hat Academy",
    date: "19 May 2026",
    certNumber: "",
    file: "/certificates/rh134.pdf",
    color: "#ee0000",
  },
  {
    id: "topcoders",
    title: "Python Programming Fundamentals",
    issuer: "Top Coders Malaysia / DSA",
    date: "2025",
    certNumber: "",
    file: "/certificates/topcoders-python.pdf",
    color: "#4a90d9",
  },
  {
    id: "kem-komputeran",
    title: "EXCO Program — Kem Komputeran UKM",
    issuer: "FTSM, UKM",
    date: "18 December 2023",
    certNumber: "",
    file: "/certificates/kem-komputeran.pdf",
    color: "#6c3d91",
  },
  {
  id: "powerbi",
  title: "Power BI",
  issuer: "Microsoft",
  date: "2025",
  certNumber: "",
  file: "/certificates/powerbi.pdf",
  color: "#f2c811",
},
];

// ─── AWARDS & HONORS ─────────────────────────────────────────

export const AWARDS = [
  {
    id: "dean-sem1-2324",
    title: "Dean's Award",
    semester: "Semester 1, 2023/2024",
    issuer: "Universiti Kebangsaan Malaysia (UKM)",
    file: "/certificates/Dekan_Sem1_20232024.pdf",
  },
  {
    id: "dean-sem2-2324",
    title: "Dean's Award",
    semester: "Semester 2, 2023/2024",
    issuer: "Universiti Kebangsaan Malaysia (UKM)",
    file: "/certificates/Dekan_Sem2_20232024.pdf",
  },
  {
    id: "dean-sem1-2425",
    title: "Dean's Award",
    semester: "Semester 1, 2024/2025",
    issuer: "Universiti Kebangsaan Malaysia (UKM)",
    file: "/certificates/Dekan_Sem1_20242025.pdf",
  },
];