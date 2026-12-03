// Curated LinkedIn feed — built from real post URLs supplied by the owner.
// LinkedIn has no free/reliable public API, so we render curated cards that
// deep-link to the actual posts. Titles/tags derived from the post slugs.

export type LinkedInPost = {
  title: { en: string; bn: string };
  tags: string[];
  category: "project" | "achievement" | "ml" | "event" | "internship" | "coding";
  url: string;
};

export const linkedinPosts: LinkedInPost[] = [
  {
    title: { en: "ParkFinity built with Flutter + Supabase", bn: "Flutter + Supabase দিয়ে তৈরি ParkFinity" },
    tags: ["Flutter", "Supabase", "SmartParking"],
    category: "project",
    url: "https://www.linkedin.com/posts/mdshamsuddoha902b8_flutter-supabase-smartparking-activity-7501720139919306752-9ER4",
  },
  {
    title: { en: "Mobile app development with Flutter & Supabase", bn: "Flutter ও Supabase দিয়ে মোবাইল অ্যাপ ডেভেলপমেন্ট" },
    tags: ["Flutter", "Supabase", "MobileApp"],
    category: "project",
    url: "https://www.linkedin.com/posts/mdshamsuddoha902b8_flutter-supabase-mobileappdevelopment-activity-7501677756984918016-LijU",
  },
  {
    title: { en: "ParkFinity — Smart Parking & Software Engineering", bn: "ParkFinity — স্মার্ট পার্কিং ও সফটওয়্যার ইঞ্জিনিয়ারিং" },
    tags: ["ParkFinity", "SmartParking", "SoftwareEngineering"],
    category: "project",
    url: "https://www.linkedin.com/posts/mdshamsuddoha902b8_parkfinity-smartparking-softwareengineering-activity-7480261494589517826-qm5z",
  },
  {
    title: { en: "Data Science & Machine Learning in Python", bn: "পাইথনে ডেটা সায়েন্স ও মেশিন লার্নিং" },
    tags: ["DataScience", "MachineLearning", "Python"],
    category: "ml",
    url: "https://www.linkedin.com/posts/mdshamsuddoha902b8_datascience-machinelearning-python-activity-7479171652644204544-Ivqe",
  },
  {
    title: { en: "Flutter + Firebase mobile app", bn: "Flutter + Firebase মোবাইল অ্যাপ" },
    tags: ["Flutter", "Firebase", "MobileApp"],
    category: "project",
    url: "https://www.linkedin.com/posts/mdshamsuddoha902b8_flutter-firebase-mobileappdevelopment-activity-7462224242143612929-zKdO",
  },
  {
    title: { en: "Flutter & Firebase mobile development", bn: "Flutter ও Firebase মোবাইল ডেভেলপমেন্ট" },
    tags: ["Flutter", "Firebase", "MobileDev"],
    category: "project",
    url: "https://www.linkedin.com/posts/mdshamsuddoha902b8_flutter-firebase-mobiledevelopment-activity-7451324530771525632-Iilj",
  },
  {
    title: { en: "StayEasy — SRS & Software Engineering", bn: "StayEasy — SRS ও সফটওয়্যার ইঞ্জিনিয়ারিং" },
    tags: ["StayEasy", "SRS", "SoftwareEngineering"],
    category: "project",
    url: "https://www.linkedin.com/posts/mdshamsuddoha902b8_stayeasy-srs-softwareengineering-activity-7448093235543142400-HTmC",
  },
  {
    title: { en: "Fire Detection System — AI auto-snapshot", bn: "ফায়ার ডিটেকশন সিস্টেম — এআই অটো-স্ন্যাপশট" },
    tags: ["AI", "ComputerVision", "OpenCV"],
    category: "project",
    url: "https://www.linkedin.com/posts/mdshamsuddoha902b8_fire-detection-system-ai-auto-snapshot-activity-7446247255801749504-B4vo",
  },
  {
    title: { en: "Sky Cast — Weather app in Flutter", bn: "Sky Cast — Flutter-এ আবহাওয়া অ্যাপ" },
    tags: ["Flutter", "WeatherApp", "MobileApp"],
    category: "project",
    url: "https://www.linkedin.com/posts/mdshamsuddoha902b8_flutter-mobileappdevelopment-weatherapp-activity-7443723086669135872-w9O1",
  },
  {
    title: { en: "PHP + MySQL CRUD application", bn: "PHP + MySQL CRUD অ্যাপ্লিকেশন" },
    tags: ["PHP", "MySQL", "CRUD"],
    category: "project",
    url: "https://www.linkedin.com/posts/mdshamsuddoha902b8_php-mysql-crud-activity-7437913081491476480-qqxt",
  },
  {
    title: { en: "Java Data Structures & Algorithms", bn: "Java ডেটা স্ট্রাকচার ও অ্যালগরিদম" },
    tags: ["Java", "DataStructures", "Algorithms"],
    category: "coding",
    url: "https://www.linkedin.com/posts/mdshamsuddoha902b8_java-datastructures-algorithms-activity-7434624928143974400-mOu5",
  },
  {
    title: { en: "Robotronics Fest 2025 — Robotics & Innovation", bn: "Robotronics Fest 2025 — রোবোটিক্স ও উদ্ভাবন" },
    tags: ["Robotics", "Innovation", "RobotronicsFest2025"],
    category: "event",
    url: "https://www.linkedin.com/posts/mdshamsuddoha902b8_robotronicsfest2025-robotics-innovation-activity-7430863501524447232-XF8G",
  },
  {
    title: { en: "Hackathon — BUP Tech Carnival 2025", bn: "হ্যাকাথন — BUP Tech Carnival 2025" },
    tags: ["Hackathon", "BUP", "TechCarnival2025"],
    category: "event",
    url: "https://www.linkedin.com/posts/mdshamsuddoha902b8_hackathon-bup-techcarnival2025-activity-7430542753396305920-8swX",
  },
  {
    title: { en: "Project Exhibition — ECE Day 2025", bn: "প্রজেক্ট প্রদর্শনী — ECE Day 2025" },
    tags: ["ProjectExhibition", "ECEDay2025", "SoftwareEngineering"],
    category: "achievement",
    url: "https://www.linkedin.com/posts/mdshamsuddoha902b8_projectexhibition-eceday2025-softwareengineering-activity-7430191767926296576-w9it",
  },
  {
    title: { en: "ISIF — Innovation & Science Fair (Bronze)", bn: "ISIF — উদ্ভাবন ও বিজ্ঞান মেলা (ব্রোঞ্জ)" },
    tags: ["ISIF", "Innovation", "ScienceFair"],
    category: "achievement",
    url: "https://www.linkedin.com/posts/mdshamsuddoha902b8_isif-innovation-sciencefair-activity-7389707894805585920-Fv1w",
  },
  {
    title: { en: "NASA Space Apps Challenge — Project Gargantua", bn: "NASA Space Apps Challenge — Project Gargantua" },
    tags: ["NASASpaceApps", "SpaceAppsChallenge", "ProjectGargantua"],
    category: "event",
    url: "https://www.linkedin.com/posts/mdshamsuddoha902b8_nasaspaceapps-spaceappschallenge-projectgargantua-activity-7368356666083311616-lgy-",
  },
  {
    title: { en: "DevLoop — NSTU Hackathon", bn: "DevLoop — NSTU হ্যাকাথন" },
    tags: ["DevLoop", "NSTU", "Hackathon"],
    category: "event",
    url: "https://www.linkedin.com/posts/mdshamsuddoha902b8_devloop-nstu-hackathon-activity-7363310288193912832-I5zc",
  },
  {
    title: { en: "DevLoop — AUST Rover Challenge (Champion)", bn: "DevLoop — AUST Rover Challenge (চ্যাম্পিয়ন)" },
    tags: ["DevLoop", "AUST", "RoverChallenge"],
    category: "achievement",
    url: "https://www.linkedin.com/posts/mdshamsuddoha902b8_devloop-aust-roverchallenge-activity-7362360636099477505-cRbk",
  },
  {
    title: { en: "CodeAlpha Internship — Java Programming", bn: "CodeAlpha ইন্টার্নশিপ — Java প্রোগ্রামিং" },
    tags: ["CodeAlpha", "Internship", "JavaProgramming"],
    category: "internship",
    url: "https://www.linkedin.com/posts/mdshamsuddoha902b8_codealpha-internship-javaprogramming-activity-7297593814695755776-3b4s",
  },
  {
    title: { en: "Internship Opportunity — Brainwave Matrix Solutions", bn: "ইন্টার্নশিপ সুযোগ — Brainwave Matrix Solutions" },
    tags: ["Internship", "BrainwaveMatrixSolutions"],
    category: "internship",
    url: "https://www.linkedin.com/posts/mdshamsuddoha902b8_internship-opportunity-brainwavematrixsolutions-activity-7296983260927008768-dPZv",
  },
  {
    title: { en: "Coding — C++ & Problem Solving", bn: "কোডিং — C++ ও প্রবলেম সলভিং" },
    tags: ["Coding", "Cpp", "ProblemSolving"],
    category: "coding",
    url: "https://www.linkedin.com/posts/mdshamsuddoha902b8_coding-cpp-problemsolving-activity-7296032880609083393-RuYE",
  },
];
