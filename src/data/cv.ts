// Central CV data — single source of truth. Bilingual where it matters.
// English + Bangla (bn) strings live together so the i18n layer can pick.

export type Locale = "en" | "bn";
export type L = Record<Locale, string>;

export const profile = {
  name: { en: "Md. Shamsuddoha", bn: "মোঃ শামসুদ্দোহা" },
  initials: "MS",
  roles: {
    en: ["Full Stack Developer", "Flutter App Developer", "Web Developer", "AI/ML Explorer"],
    bn: ["ফুল স্ট্যাক ডেভেলপার", "ফ্লাটার অ্যাপ ডেভেলপার", "ওয়েব ডেভেলপার", "এআই/এমএল অন্বেষক"],
  },
  location: { en: "Noakhali, Bangladesh", bn: "নোয়াখালী, বাংলাদেশ" },
  phone: "+880 1845-503086",
  email: "shamsuddoha9975@gmail.com",
  linkedin: "https://www.linkedin.com/in/mdshamsuddoha902b8",
  github: "https://github.com/shamsuddoha123",
  githubUser: "shamsuddoha123",
  resume: "/Md_Shamsuddoha-CV.pdf",
  photo: "/photo_headshot.jpg",
  summary: {
    en: "Full Stack and Flutter Developer with hands-on experience shipping cross-platform mobile apps and responsive web platforms end to end. Skilled in TypeScript, Python, Dart, Next.js, NestJS, and Flutter, with practical work in applied AI/ML and computer vision, secure digital payments, and real-time Firebase-backed systems. Award-winning national and international competitor who values clean architecture and interfaces users genuinely enjoy.",
    bn: "ফুল স্ট্যাক ও ফ্লাটার ডেভেলপার, ক্রস-প্ল্যাটফর্ম মোবাইল অ্যাপ ও রেসপন্সিভ ওয়েব প্ল্যাটফর্ম এন্ড-টু-এন্ড তৈরিতে হাতে-কলমে অভিজ্ঞ। টাইপস্ক্রিপ্ট, পাইথন, ডার্ট, Next.js, NestJS ও ফ্লাটারে দক্ষ; প্রয়োগিক এআই/এমএল ও কম্পিউটার ভিশন, নিরাপদ ডিজিটাল পেমেন্ট এবং রিয়েল-টাইম Firebase সিস্টেমে বাস্তব অভিজ্ঞতা। জাতীয় ও আন্তর্জাতিক পুরস্কারপ্রাপ্ত প্রতিযোগী, যিনি পরিচ্ছন্ন আর্কিটেকচার ও ব্যবহারকারীবান্ধব ইন্টারফেসে বিশ্বাসী।",
  },
};

export type StatItem = {
  value: number;
  suffix: string;
  decimals?: number;
  label: L;
};

export const stats: StatItem[] = [
  { value: 9, suffix: "+", label: { en: "Projects Shipped", bn: "প্রজেক্ট সম্পন্ন" } },
  { value: 6, suffix: "", label: { en: "Awards Won", bn: "পুরস্কার জয়" } },
  { value: 3.84, suffix: "", decimals: 2, label: { en: "Current CGPA", bn: "বর্তমান সিজিপিএ" } },
  { value: 15, suffix: "+", label: { en: "Core Technologies", bn: "মূল প্রযুক্তি" } },
];

export type SkillGroup = { title: L; icon: string; items: string[] };
export const skills: SkillGroup[] = [
  {
    title: { en: "Languages", bn: "ভাষা" },
    icon: "Code2",
    items: ["TypeScript", "JavaScript", "Python", "Dart", "Java", "C", "C++", "PHP", "SQL", "HTML5", "CSS3"],
  },
  {
    title: { en: "Frameworks & Mobile", bn: "ফ্রেমওয়ার্ক ও মোবাইল" },
    icon: "Layers",
    items: ["Flutter", "Next.js", "React.js", "NestJS", "Node.js", "Express.js", "Tailwind CSS", "Bootstrap", "Java Swing"],
  },
  {
    title: { en: "AI / ML & Vision", bn: "এআই / এমএল ও ভিশন" },
    icon: "BrainCircuit",
    items: ["TensorFlow", "scikit-learn", "OpenCV", "YOLO", "CBAM", "P2 Head", "Pandas", "NumPy", "Seaborn"],
  },
  {
    title: { en: "Databases & DevOps", bn: "ডাটাবেস ও ডেভঅপস" },
    icon: "Database",
    items: ["PostgreSQL", "MongoDB", "Firebase", "Supabase", "Prisma ORM", "Docker", "Git", "GitHub Actions", "AWS"],
  },
  {
    title: { en: "Integrations & Tools", bn: "ইন্টিগ্রেশন ও টুলস" },
    icon: "Wrench",
    items: ["SSLCommerz", "Stripe", "bKash", "Nagad", "Google Maps API", "Cloudinary", "OpenWeather API", "Biometric Auth", "Figma"],
  },
];

export type Project = {
  id: string;
  name: string;
  year: string;
  tagline: L;
  stack: string[];
  points: L[];
  category: L;
  link?: string;
};

export const projects: Project[] = [
  {
    id: "parkfinity",
    name: "ParkFinity",
    year: "2025",
    category: { en: "Mobile + Web", bn: "মোবাইল + ওয়েব" },
    tagline: { en: "Smart Parking Marketplace", bn: "স্মার্ট পার্কিং মার্কেটপ্লেস" },
    stack: ["Flutter", "Node.js", "Express.js", "PostgreSQL", "Firebase", "Google Maps API", "AWS"],
    link: "https://github.com/shamsuddoha123/ParkFinity-Final",
    points: [
      { en: "Two-sided marketplace connecting riders with verified parking-space owners, monetising idle private spaces.", bn: "রাইডার ও যাচাইকৃত পার্কিং-স্পেস মালিকদের সংযোগকারী দ্বিমুখী মার্কেটপ্লেস, অব্যবহৃত ব্যক্তিগত জায়গা আয়ের উৎসে রূপান্তর।" },
      { en: "Real-time nearby-parking search on Google Maps, QR check-in/out, and payments via SSLCommerz, bKash, Nagad, cards & wallet.", bn: "Google Maps-এ রিয়েল-টাইম কাছাকাছি পার্কিং সার্চ, QR চেক-ইন/আউট এবং SSLCommerz, bKash, Nagad, কার্ড ও ওয়ালেট পেমেন্ট।" },
      { en: "Owner dashboard for pricing, availability & earnings plus an admin panel with verification, disputes, analytics and reviews.", bn: "প্রাইসিং, প্রাপ্যতা ও আয়ের ওনার ড্যাশবোর্ড এবং ভেরিফিকেশন, বিরোধ, অ্যানালিটিক্স ও রিভিউসহ অ্যাডমিন প্যানেল।" },
    ],
  },
  {
    id: "wave",
    name: "WAVE",
    year: "2025",
    category: { en: "AI · 3D · NASA", bn: "এআই · থ্রিডি · নাসা" },
    tagline: { en: "World Analysis & Visualization Engine", bn: "ওয়ার্ল্ড অ্যানালাইসিস ও ভিজুয়ালাইজেশন ইঞ্জিন" },
    stack: ["AI/ML", "3D Web", "NASA Terra Data", "Three.js"],
    points: [
      { en: "Built for NASA Space Apps Challenge Bangladesh: an AI-powered interactive 3D Earth that democratises NASA Terra satellite data.", bn: "NASA Space Apps Challenge বাংলাদেশের জন্য নির্মিত: এআই-চালিত ইন্টারঅ্যাক্টিভ 3D আর্থ যা NASA Terra স্যাটেলাইট ডেটা সবার জন্য সহজ করে।" },
      { en: "Turned complex environmental datasets into readable visualizations with real-time monitoring and predictive modelling.", bn: "জটিল পরিবেশগত ডেটাসেটকে রিয়েল-টাইম মনিটরিং ও প্রেডিক্টিভ মডেলিংসহ সহজবোধ্য ভিজুয়ালে রূপান্তর।" },
    ],
  },
  {
    id: "exchangebd",
    name: "ExchangeBD",
    year: "2025",
    category: { en: "Mobile", bn: "মোবাইল" },
    tagline: { en: "Hybrid Buy, Sell & Exchange Marketplace", bn: "হাইব্রিড কেনা-বেচা ও এক্সচেঞ্জ মার্কেটপ্লেস" },
    stack: ["Flutter", "Riverpod 3.x", "Firebase", "Cloudinary", "SSLCommerz"],
    link: "https://github.com/shamsuddoha123/Ecommerce_App",
    points: [
      { en: "Hybrid trading model: list items for sale or propose direct item-for-item exchanges — a circular-economy experience.", bn: "হাইব্রিড ট্রেডিং মডেল: বিক্রির জন্য তালিকা অথবা সরাসরি পণ্য-বিনিময় প্রস্তাব — সার্কুলার ইকোনমি অভিজ্ঞতা।" },
      { en: "Real-time chat with presence, typing indicators, media sharing & read receipts, backed by FCM push notifications.", bn: "প্রেজেন্স, টাইপিং ইন্ডিকেটর, মিডিয়া শেয়ারিং ও রিড রিসিটসহ রিয়েল-টাইম চ্যাট, FCM পুশ নোটিফিকেশন সমর্থিত।" },
      { en: "SSLCommerz payments, wallet, and fingerprint/Face ID login; strict Core/Data/Domain/Presentation layering.", bn: "SSLCommerz পেমেন্ট, ওয়ালেট ও ফিঙ্গারপ্রিন্ট/Face ID লগইন; কঠোর Core/Data/Domain/Presentation স্তরবিন্যাস।" },
    ],
  },
  {
    id: "khaikhai",
    name: "KhaiKhai",
    year: "2025",
    category: { en: "Mobile", bn: "মোবাইল" },
    tagline: { en: "Full-Stack Food Delivery Ecosystem", bn: "ফুল-স্ট্যাক ফুড ডেলিভারি ইকোসিস্টেম" },
    stack: ["Flutter", "Firebase", "Stripe", "local_auth", "Provider"],
    link: "https://github.com/shamsuddoha123/KhaiKhai_Food_Delivery_App",
    points: [
      { en: "Customer app + dedicated admin panel: inventory CRUD with cloud images, order-fulfilment dashboard and secured admin layer.", bn: "কাস্টমার অ্যাপ + ডেডিকেটেড অ্যাডমিন প্যানেল: ক্লাউড ইমেজসহ ইনভেন্টরি CRUD, অর্ডার-ফুলফিলমেন্ট ড্যাশবোর্ড ও সুরক্ষিত অ্যাডমিন স্তর।" },
      { en: "Categorised discovery, Stripe checkout, in-app wallet with history, live tracking/cancellation and biometric + Google sign-in.", bn: "ক্যাটাগরি-ভিত্তিক আবিষ্কার, Stripe চেকআউট, হিস্টোরিসহ ইন-অ্যাপ ওয়ালেট, লাইভ ট্র্যাকিং/ক্যান্সেলেশন ও বায়োমেট্রিক + Google সাইন-ইন।" },
    ],
  },
  {
    id: "socialml",
    name: "Social Media & Academics",
    year: "2025",
    category: { en: "Machine Learning", bn: "মেশিন লার্নিং" },
    tagline: { en: "ML Study on Academic Performance", bn: "একাডেমিক পারফরম্যান্সে এমএল গবেষণা" },
    stack: ["Python", "scikit-learn", "Pandas", "NumPy", "Matplotlib"],
    link: "https://github.com/shamsuddoha123/Data-Science",
    points: [
      { en: "Survey of 92 students: engineered 36 predictive features and a fully reproducible fixed-seed ML pipeline.", bn: "৯২ শিক্ষার্থীর জরিপ: ৩৬টি প্রেডিক্টিভ ফিচার ও সম্পূর্ণ পুনরুৎপাদনযোগ্য ফিক্সড-সিড এমএল পাইপলাইন তৈরি।" },
      { en: "Compared 7 classifiers — Gradient Boosting led (F1 0.559 / 56.5% accuracy) with cross-validated stability.", bn: "৭টি ক্লাসিফায়ার তুলনা — Gradient Boosting শীর্ষে (F1 0.559 / 56.5% নির্ভুলতা), ক্রস-ভ্যালিডেশনে স্থিতিশীল।" },
    ],
  },
  {
    id: "algoviz",
    name: "Algorithm Visualizer",
    year: "2024",
    category: { en: "Desktop · DSA", bn: "ডেস্কটপ · ডিএসএ" },
    tagline: { en: "Interactive DSA Learning Tool", bn: "ইন্টারঅ্যাক্টিভ ডিএসএ শেখার টুল" },
    stack: ["Java", "Java Swing", "Event-Driven"],
    link: "https://github.com/shamsuddoha123/Algorithm-Visualizer",
    points: [
      { en: "Animates algorithms step by step in real time instead of static textbook pseudocode.", bn: "স্ট্যাটিক টেক্সটবুক সিউডোকোডের বদলে রিয়েল-টাইমে ধাপে ধাপে অ্যালগরিদম অ্যানিমেট করে।" },
      { en: "Six sorts + Sieve of Eratosthenes, with pause/resume, speed control, custom input and a complexity analyzer.", bn: "ছয়টি সর্ট + Sieve of Eratosthenes, পজ/রিজিউম, স্পিড কন্ট্রোল, কাস্টম ইনপুট ও কমপ্লেক্সিটি অ্যানালাইজারসহ।" },
    ],
  },
  {
    id: "firedetect",
    name: "Fire Detection System",
    year: "2024",
    category: { en: "Computer Vision", bn: "কম্পিউটার ভিশন" },
    tagline: { en: "Real-Time CV Surveillance", bn: "রিয়েল-টাইম সিভি সার্ভেইল্যান্স" },
    stack: ["Python", "OpenCV", "NumPy", "HSV Segmentation"],
    link: "https://github.com/shamsuddoha123/Fire-Detection-System",
    points: [
      { en: "Real-time webcam fire detection via HSV segmentation and contour analysis with bounding boxes and alert overlay.", bn: "HSV সেগমেন্টেশন ও কনট্যুর অ্যানালাইসিসে রিয়েল-টাইম ওয়েবক্যাম ফায়ার ডিটেকশন, বাউন্ডিং বক্স ও অ্যালার্ট ওভারলেসহ।" },
      { en: "Automatic snapshot capture on detection with a cooldown guard — simulating smart fire-safety surveillance.", bn: "ডিটেকশনে অটো স্ন্যাপশট ক্যাপচার ও কুলডাউন গার্ড — স্মার্ট ফায়ার-সেফটি সার্ভেইল্যান্স সিমুলেশন।" },
    ],
  },
  {
    id: "stayeasy",
    name: "StayEasy",
    year: "2025",
    category: { en: "Requirements Eng.", bn: "রিকোয়ারমেন্ট ইঞ্জি." },
    tagline: { en: "Mess, Maid & Rent Management", bn: "মেস, মেইড ও ভাড়া ব্যবস্থাপনা" },
    stack: ["SRS", "DFD", "UML", "Stakeholder Analysis", "Prototype"],
    link: "https://github.com/shamsuddoha123/StayEasy",
    points: [
      { en: "Ran stakeholder meetings to elicit real problems, then defined business, user and functional requirements.", bn: "স্টেকহোল্ডার মিটিংয়ে বাস্তব সমস্যা সংগ্রহ করে ব্যবসায়িক, ব্যবহারকারী ও কার্যকরী রিকোয়ারমেন্ট নির্ধারণ।" },
      { en: "Produced full SRS with DFDs, use case, activity, sequence & swimlane diagrams plus a validated UI demo.", bn: "DFD, ইউজ কেস, অ্যাক্টিভিটি, সিকোয়েন্স ও সুইমলেন ডায়াগ্রাম এবং যাচাইকৃত UI ডেমোসহ সম্পূর্ণ SRS তৈরি।" },
    ],
  },
  {
    id: "skycast",
    name: "Sky Cast",
    year: "2024",
    category: { en: "Mobile", bn: "মোবাইল" },
    tagline: { en: "Weather Forecast App", bn: "আবহাওয়া পূর্বাভাস অ্যাপ" },
    stack: ["Flutter", "Riverpod", "OpenWeather API", "Geolocator"],
    link: "https://github.com/shamsuddoha123/Weather-App",
    points: [
      { en: "Auto-detects location; shows temperature, humidity, pressure, wind with 24-hour & 5-day forecasts and city search.", bn: "লোকেশন অটো-শনাক্ত; তাপমাত্রা, আর্দ্রতা, চাপ, বাতাসসহ ২৪-ঘণ্টা ও ৫-দিনের পূর্বাভাস এবং শহর সার্চ।" },
      { en: "Polished UX: shimmer loading, cached images, micro-animations and a persisted light/dark theme.", bn: "পরিশীলিত UX: শিমার লোডিং, ক্যাশড ইমেজ, মাইক্রো-অ্যানিমেশন ও সংরক্ষিত লাইট/ডার্ক থিম।" },
    ],
  },
];

// Permanently curated flagship GitHub repositories — never overwritten by newer/minor repos.
export type PinnedRepo = {
  repo: string;
  title: string;
  badge: L;
  description: L;
  language: string;
  tags: string[];
  url: string;
  defaultForks?: number;
  defaultStars?: number;
};

export const pinnedRepos: PinnedRepo[] = [
  {
    repo: "ParkFinity-Final",
    title: "ParkFinity — Smart Parking Platform",
    badge: { en: "Flagship · Full-Stack", bn: "ফ্ল্যাগশিপ · ফুল-স্ট্যাক" },
    description: {
      en: "Two-sided smart parking marketplace with real-time Google Maps discovery, QR check-in/out, SSLCommerz/bKash/Nagad payments, and owner & admin dashboards.",
      bn: "Google Maps-এ রিয়েল-টাইম পার্কিং সার্চ, QR চেক-ইন/আউট, SSLCommerz/bKash/Nagad পেমেন্ট ও ওনার/অ্যাডমিন ড্যাশবোর্ডসহ স্মার্ট পার্কিং মার্কেটপ্লেস।",
    },
    language: "Dart",
    tags: ["Flutter", "Node.js", "PostgreSQL", "Maps API"],
    url: "https://github.com/shamsuddoha123/ParkFinity-Final",
    defaultForks: 2,
    defaultStars: 0,
  },
  {
    repo: "KhaiKhai_Food_Delivery_App",
    title: "KhaiKhai Food Delivery",
    badge: { en: "Mobile Ecosystem", bn: "মোবাইল ইকোসিস্টেম" },
    description: {
      en: "Complete food delivery mobile suite with customer app, admin inventory CRUD, Stripe checkout, in-app wallet, live order tracking & biometric authentication.",
      bn: "কাস্টমার অ্যাপ, অ্যাডমিন ড্যাশবোর্ড, Stripe চেকআউট, ইন-অ্যাপ ওয়ালেট, লাইভ অর্ডার ট্র্যাকিং ও বায়োমেট্রিক লগইনসহ সম্পূর্ণ ফুড ডেলিভারি অ্যাপ।",
    },
    language: "Dart",
    tags: ["Flutter", "Firebase", "Stripe", "Biometrics"],
    url: "https://github.com/shamsuddoha123/KhaiKhai_Food_Delivery_App",
  },
  {
    repo: "Ecommerce_App",
    title: "TradeMartBD / ExchangeBD",
    badge: { en: "Clean Architecture", bn: "ক্লিন আর্কিটেকচার" },
    description: {
      en: "Hybrid buy, sell & direct item-for-item exchange marketplace built in Flutter with Firebase Cloud Functions, real-time chat & strict layered architecture.",
      bn: "Flutter ও Firebase Cloud Functions-এ তৈরি হাইব্রিড কেনা-বেচা ও পণ্য-বিনিময় মার্কেটপ্লেস, রিয়েল-টাইম চ্যাট ও ক্লিন আর্কিটেকচারসহ।",
    },
    language: "Dart",
    tags: ["Flutter", "Firebase", "Riverpod", "Marketplace"],
    url: "https://github.com/shamsuddoha123/Ecommerce_App",
  },
  {
    repo: "Algorithm-Visualizer",
    title: "Algorithm Visualizer",
    badge: { en: "Desktop · DSA", bn: "ডেস্কটপ · ডিএসএ" },
    description: {
      en: "Interactive Java Swing learning tool animating 6 sorting algorithms and Sieve of Eratosthenes step by step with speed control, pause/resume & complexity analysis.",
      bn: "৬টি সর্টিং অ্যালগরিদম ও Sieve of Eratosthenes ধাপে ধাপে অ্যানিমেট করা ইন্টারঅ্যাক্টিভ Java Swing টুল, স্পিড কন্ট্রোল ও কমপ্লেক্সিটি অ্যানালাইজারসহ।",
    },
    language: "Java",
    tags: ["Java", "Java Swing", "DSA", "Visualization"],
    url: "https://github.com/shamsuddoha123/Algorithm-Visualizer",
  },
  {
    repo: "Fire-Detection-System",
    title: "Fire Detection System",
    badge: { en: "Computer Vision", bn: "কম্পিউটার ভিশন" },
    description: {
      en: "Real-time webcam fire surveillance pipeline using HSV color segmentation, contour filtering, alert overlays & cooldown-guarded automatic snapshot capture.",
      bn: "HSV সেগমেন্টেশন, কনট্যুর অ্যানালাইসিস ও অটো-স্ন্যাপশট ক্যাপচারসহ রিয়েল-টাইম ওয়েবক্যাম ফায়ার ডিটেকশন সার্ভেইল্যান্স সিস্টেম।",
    },
    language: "Python",
    tags: ["Python", "OpenCV", "NumPy", "CV"],
    url: "https://github.com/shamsuddoha123/Fire-Detection-System",
  },
  {
    repo: "Data-Science",
    title: "Academic Performance ML Study",
    badge: { en: "ML Research", bn: "এমএল গবেষণা" },
    description: {
      en: "Reproducible machine learning pipeline engineering 36 predictive features and benchmarking 7 classifiers to analyze social media's effect on academic results.",
      bn: "৩৬টি প্রেডিক্টিভ ফিচার ও ৭টি ক্লাসিফায়ার তুলনা করে শিক্ষার্থীদের একাডেমিক ফলাফলে সোশ্যাল মিডিয়ার প্রভাব বিশ্লেষণের পুনরুৎপাদনযোগ্য এমএল পাইপলাইন।",
    },
    language: "Python",
    tags: ["Python", "scikit-learn", "Pandas", "Jupyter"],
    url: "https://github.com/shamsuddoha123/Data-Science",
  },
];

export type Honor = { title: L; place: L; year: string; kind: "gold" | "silver" | "bronze" | "participant" };
export const honors: Honor[] = [
  { title: { en: "Champion — AUST Rover Challenge (ARC 2.0)", bn: "চ্যাম্পিয়ন — AUST Rover Challenge (ARC 2.0)" }, place: { en: "National Robotics Competition", bn: "জাতীয় রোবোটিক্স প্রতিযোগিতা" }, year: "2025", kind: "gold" },
  { title: { en: "Runner-Up — IUT Automech 2025", bn: "রানার-আপ — IUT Automech 2025" }, place: { en: "International Robotics Hackathon", bn: "আন্তর্জাতিক রোবোটিক্স হ্যাকাথন" }, year: "2025", kind: "silver" },
  { title: { en: "Runner-Up — Project Exhibition, 6th ECE Day", bn: "রানার-আপ — প্রজেক্ট প্রদর্শনী, ৬ষ্ঠ ECE Day" }, place: { en: "IST", bn: "IST" }, year: "2025", kind: "silver" },
  { title: { en: "Bronze Medal — Int'l Science & Innovation Fair", bn: "ব্রোঞ্জ মেডেল — আন্তর্জাতিক বিজ্ঞান ও উদ্ভাবন মেলা" }, place: { en: "ISIF / IYSA", bn: "ISIF / IYSA" }, year: "2025", kind: "bronze" },
  { title: { en: "Participant — BUP CSE Tech Carnival", bn: "অংশগ্রহণকারী — BUP CSE Tech Carnival" }, place: { en: "BUP", bn: "BUP" }, year: "2025", kind: "participant" },
  { title: { en: "Participant — NASA Space Apps Challenge", bn: "অংশগ্রহণকারী — NASA Space Apps Challenge" }, place: { en: "Team Project Gargantua", bn: "টিম প্রজেক্ট Gargantua" }, year: "2025", kind: "participant" },
];

export const education = {
  degree: { en: "B.Sc. (Honours) in Software Engineering", bn: "বি.এসসি. (সম্মান) সফটওয়্যার ইঞ্জিনিয়ারিং" },
  school: { en: "Institute of Information Technology (IIT), NSTU", bn: "ইনস্টিটিউট অব ইনফরমেশন টেকনোলজি (IIT), NSTU" },
  place: { en: "Noakhali, Bangladesh", bn: "নোয়াখালী, বাংলাদেশ" },
  period: { en: "2023 – Present", bn: "২০২৩ – বর্তমান" },
  cgpa: 3.84,
  cgpaScale: 4.0,
  coursework: [
    "Data Structures", "Algorithm Analysis", "DBMS", "OOP", "Operating Systems", "Computer Networks",
    "Distributed Systems", "Artificial Intelligence", "Machine Learning", "Software Design & Architecture",
    "Design Patterns", "Software Testing & QA", "Software Security", "Web Technology", "Theory of Computation",
    "Discrete Mathematics",
  ],
};

export const languagesSpoken = [
  { name: { en: "Bengali", bn: "বাংলা" }, level: { en: "Native", bn: "মাতৃভাষা" }, pct: 100 },
  { name: { en: "English", bn: "ইংরেজি" }, level: { en: "Professional", bn: "পেশাদার" }, pct: 85 },
];
