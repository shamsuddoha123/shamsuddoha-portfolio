// UI string dictionary (chrome/labels). Content data lives in cv.ts.
export type Locale = "en" | "bn";

export const ui = {
  nav: {
    home: { en: "Home", bn: "হোম" },
    about: { en: "About", bn: "পরিচিতি" },
    skills: { en: "Skills", bn: "দক্ষতা" },
    projects: { en: "Projects", bn: "প্রজেক্ট" },
    github: { en: "GitHub", bn: "গিটহাব" },
    linkedin: { en: "LinkedIn", bn: "লিংকডইন" },
    honors: { en: "Honors", bn: "সম্মাননা" },
    education: { en: "Education", bn: "শিক্ষা" },
    contact: { en: "Contact", bn: "যোগাযোগ" },
  },
  boot: {
    booting: { en: "Booting Shamsuddoha OS", bn: "শামসুদ্দোহা ওএস চালু হচ্ছে" },
    skip: { en: "Press any key to skip", bn: "যেকোনো কী চাপুন এড়াতে" },
    lines: {
      en: [
        "initializing studio kernel...",
        "mounting /skills /projects /awards...",
        "loading full-stack & flutter modules... OK",
        "calibrating interactive canvas... OK",
        "starting AI assistant... OK",
        "welcome, visitor.",
      ],
      bn: [
        "স্টুডিও কার্নেল চালু হচ্ছে...",
        "/skills /projects /awards মাউন্ট হচ্ছে...",
        "ফুল-স্ট্যাক ও ফ্লাটার মডিউল লোড হচ্ছে... OK",
        "ইন্টারঅ্যাক্টিভ ক্যানভাস প্রস্তুত হচ্ছে... OK",
        "এআই অ্যাসিস্ট্যান্ট চালু হচ্ছে... OK",
        "স্বাগতম, দর্শক।",
      ],
    },
  },
  hero: {
    greeting: { en: "Hi, I am", bn: "হ্যালো, আমি" },
    cta1: { en: "View Projects", bn: "প্রজেক্ট দেখুন" },
    cta2: { en: "Download CV", bn: "সিভি ডাউনলোড" },
    cta3: { en: "Ask my AI", bn: "আমার এআইকে জিজ্ঞাসা" },
    scroll: { en: "Scroll to explore", bn: "স্ক্রল করে দেখুন" },
  },
  sections: {
    about: { en: "About Me", bn: "আমার সম্পর্কে" },
    skills: { en: "Technical Skills", bn: "কারিগরি দক্ষতা" },
    projects: { en: "Featured Projects", bn: "নির্বাচিত প্রজেক্ট" },
    github: { en: "Pinned GitHub Repositories", bn: "পিন করা গিটহাব রিপোজিটরি" },
    linkedin: { en: "LinkedIn Feed", bn: "লিংকডইন ফিড" },
    honors: { en: "Honors & Achievements", bn: "সম্মাননা ও অর্জন" },
    education: { en: "Education", bn: "শিক্ষা" },
    contact: { en: "Get In Touch", bn: "যোগাযোগ করুন" },
  },
  common: {
    quickFacts: { en: "Quick Facts", bn: "সংক্ষিপ্ত তথ্য" },
    coursework: { en: "Relevant Coursework", bn: "প্রাসঙ্গিক কোর্স" },
    languages: { en: "Languages", bn: "ভাষা" },
    viewRepo: { en: "View Repo", bn: "রিপো দেখুন" },
    viewPost: { en: "View Post", bn: "পোস্ট দেখুন" },
    pinnedSub: {
      en: "Hand-picked flagship repositories that represent my core engineering work",
      bn: "আমার মূল ইঞ্জিনিয়ারিং কাজের প্রতিনিধিত্বকারী নির্বাচিত রিপোজিটরি",
    },
    loading: { en: "Loading...", bn: "লোড হচ্ছে..." },
    repos: { en: "Public Repos", bn: "পাবলিক রিপো" },
    pinned: { en: "Pinned Flagships", bn: "পিন করা রিপো" },
    followers: { en: "Followers", bn: "ফলোয়ার" },
    stars: { en: "Total Stars", bn: "মোট স্টার" },
    all: { en: "All", bn: "সব" },
    sendMsg: { en: "Send Message", bn: "বার্তা পাঠান" },
    sendViaGmail: { en: "Or open in Gmail", bn: "অথবা জিমেইলে পাঠান" },
    yourName: { en: "Your name", bn: "আপনার নাম" },
    yourEmail: { en: "Your email", bn: "আপনার ইমেইল" },
    yourMsg: { en: "Your message", bn: "আপনার বার্তা" },
    sent: { en: "Message delivered! Thank you.", bn: "বার্তা পাঠানো হয়েছে! ধন্যবাদ।" },
    sending: { en: "Sending...", bn: "পাঠানো হচ্ছে..." },
    orReach: { en: "Or reach me directly", bn: "অথবা সরাসরি যোগাযোগ" },
    builtWith: { en: "Crafted with Next.js, Three.js & AI", bn: "Next.js, Three.js ও এআই দিয়ে নির্মিত" },
    fastMode: { en: "Fast Mode", bn: "ফাস্ট মোড" },
    osMode: { en: "OS Mode", bn: "ওএস মোড" },
    showAll: { en: "Show all posts", bn: "সব পোস্ট দেখুন" },
    showLess: { en: "Show fewer", bn: "কম দেখুন" },
    copied: { en: "Copied!", bn: "কপি হয়েছে!" },
  },
  chat: {
    title: { en: "Ask Shamsuddoha", bn: "শামসুদ্দোহাকে জিজ্ঞাসা" },
    subtitle: { en: "AI trained on my CV", bn: "আমার সিভিতে প্রশিক্ষিত এআই" },
    placeholder: { en: "Ask about my skills, projects...", bn: "আমার দক্ষতা, প্রজেক্ট জিজ্ঞাসা করুন..." },
    welcome: {
      en: "Hi! I'm Shamsuddoha's AI assistant. Ask me anything about his skills, projects, awards, or education.",
      bn: "হ্যালো! আমি শামসুদ্দোহার এআই অ্যাসিস্ট্যান্ট। তার দক্ষতা, প্রজেক্ট, পুরস্কার বা শিক্ষা নিয়ে যেকোনো প্রশ্ন করুন।",
    },
    suggest: {
      en: ["What are his strongest skills?", "Tell me about ParkFinity", "What is his CGPA & awards?"],
      bn: ["তার সেরা দক্ষতা কী?", "ParkFinity সম্পর্কে বলুন", "তার সিজিপিএ ও পুরস্কার কী?"],
    },
    error: { en: "AI is offline. Set GEMINI_API_KEY to enable.", bn: "এআই অফলাইন। চালু করতে GEMINI_API_KEY সেট করুন।" },
  },
  palette: {
    placeholder: { en: "Jump to a section or action...", bn: "সেকশন বা অ্যাকশনে যান..." },
    nav: { en: "Navigation", bn: "নেভিগেশন" },
    actions: { en: "Actions", bn: "অ্যাকশন" },
    toggleTheme: { en: "Toggle theme", bn: "থিম পরিবর্তন" },
    toggleLang: { en: "Toggle language", bn: "ভাষা পরিবর্তন" },
    downloadCv: { en: "Download CV", bn: "সিভি ডাউনলোড" },
    openChat: { en: "Open AI chat", bn: "এআই চ্যাট খুলুন" },
  },
} as const;

export function t(node: { en: string; bn: string }, locale: Locale): string {
  return node[locale];
}
