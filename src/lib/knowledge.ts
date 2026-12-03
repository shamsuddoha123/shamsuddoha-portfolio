// Builds a compact knowledge base string about Shamsuddoha from CV data,
// used both as the Gemini system prompt and by the offline fallback responder.
import { profile, skills, projects, pinnedRepos, honors, education, languagesSpoken } from "@/data/cv";

export function buildKnowledge(): string {
  const en = (n: { en: string; bn: string }) => n.en;
  const skillLines = skills.map((s) => `- ${en(s.title)}: ${s.items.join(", ")}`).join("\n");
  const projLines = projects
    .map((p) => `- ${p.name} (${p.year}) — ${en(p.tagline)} [${en(p.category)}]. Stack: ${p.stack.join(", ")}. ${p.points.map((pt) => en(pt)).join(" ")}`)
    .join("\n");
  const repoLines = pinnedRepos
    .map((r) => `- ${r.repo}: ${en(r.description)} (${r.url})`)
    .join("\n");
  const honorLines = honors.map((h) => `- ${en(h.title)} — ${en(h.place)} (${h.year})`).join("\n");
  const langLines = languagesSpoken.map((l) => `${en(l.name)} (${en(l.level)})`).join(", ");

  return `PROFILE
Name: ${profile.name.en}
Title: Full Stack Developer, Flutter App Developer, Web Developer, AI/ML enthusiast
Location: ${profile.location.en}
Email: ${profile.email} | Phone: ${profile.phone}
LinkedIn: ${profile.linkedin} | GitHub: ${profile.github}
Spoken languages: ${langLines}

SUMMARY
${profile.summary.en}

TECHNICAL SKILLS
${skillLines}

FEATURED PROJECTS
${projLines}

PINNED GITHUB REPOSITORIES
${repoLines}

HONORS & ACHIEVEMENTS
${honorLines}

EDUCATION
${education.degree.en}, ${education.school.en}, ${education.place.en} (${education.period.en}).
CGPA: ${education.cgpa.toFixed(2)} / ${education.cgpaScale.toFixed(2)}.
Coursework: ${education.coursework.join(", ")}.`;
}

// Lightweight keyword responder so the assistant is useful even without an API key.
export function offlineAnswer(question: string, locale: "en" | "bn"): string {
  const q = question.toLowerCase();
  const has = (...k: string[]) => k.some((x) => q.includes(x));

  if (/\b(hi|hey|hello)\b/.test(q) || has("assalam", "salam", "হাই", "হ্যালো")) {
    return locale === "bn"
      ? "হ্যালো! আমি শামসুদ্দোহার এআই অ্যাসিস্ট্যান্ট। তার দক্ষতা, প্রজেক্ট, পুরস্কার, সিজিপিএ বা যোগাযোগ নিয়ে জিজ্ঞাসা করুন।"
      : "Hi! I'm Shamsuddoha's assistant. Ask about his skills, projects, awards, CGPA, or how to contact him.";
  }
  if (has("skill", "tech", "stack", "language", "দক্ষতা", "প্রযুক্তি")) {
    return locale === "bn"
      ? "তার মূল দক্ষতা: ফুল-স্ট্যাক (Next.js, NestJS, Node.js), ফ্লাটার মোবাইল অ্যাপ, এবং AI/ML ও কম্পিউটার ভিশন। ভাষা: TypeScript, Python, Dart, Java, C++। ডাটাবেস: PostgreSQL, MongoDB, Firebase, Supabase।"
      : "His strongest skills: Full-stack (Next.js, NestJS, Node.js), Flutter mobile apps, and AI/ML + computer vision. Languages: TypeScript, Python, Dart, Java, C++. Databases: PostgreSQL, MongoDB, Firebase, Supabase.";
  }
  if (has("parkfinity", "parking")) {
    return locale === "bn"
      ? "ParkFinity একটি স্মার্ট পার্কিং মার্কেটপ্লেস (Flutter + Node.js + PostgreSQL + Firebase + Google Maps)। রিয়েল-টাইম পার্কিং সার্চ, QR চেক-ইন/আউট, এবং SSLCommerz/bKash/Nagad পেমেন্ট আছে।"
      : "ParkFinity is a smart parking marketplace (Flutter + Node.js + PostgreSQL + Firebase + Google Maps) with real-time search, QR check-in/out, and SSLCommerz/bKash/Nagad payments.";
  }
  if (has("wave", "nasa", "space")) {
    return locale === "bn"
      ? "WAVE হলো NASA Space Apps Challenge-এর জন্য তৈরি একটি এআই-চালিত ইন্টারঅ্যাক্টিভ 3D আর্থ প্ল্যাটফর্ম, যা NASA Terra স্যাটেলাইট ডেটা সবার জন্য সহজবোধ্য করে।"
      : "WAVE is an AI-powered interactive 3D Earth platform built for NASA Space Apps Challenge, making NASA Terra satellite data readable for everyone.";
  }
  if (has("project", "built", "made", "app", "প্রজেক্ট", "অ্যাপ")) {
    return locale === "bn"
      ? "প্রধান প্রজেক্ট: ParkFinity (স্মার্ট পার্কিং), WAVE (NASA 3D আর্থ), ExchangeBD (বাই/সেল/এক্সচেঞ্জ), KhaiKhai (ফুড ডেলিভারি), ClubHouse (বিশ্ববিদ্যালয় ক্লাব প্ল্যাটফর্ম), Fire Detection (কম্পিউটার ভিশন), Sky Cast (আবহাওয়া)।"
      : "Key projects: ParkFinity (smart parking), WAVE (NASA 3D Earth), ExchangeBD (buy/sell/exchange), KhaiKhai (food delivery), ClubHouse (university club hub), Fire Detection (computer vision), and Sky Cast (weather).";
  }
  if (has("award", "honor", "achiev", "win", "won", "champion", "পুরস্কার", "অর্জন")) {
    return locale === "bn"
      ? "অর্জন: AUST Rover Challenge (ARC 2.0) চ্যাম্পিয়ন, IUT Automech 2025 রানার-আপ, ISIF ব্রোঞ্জ মেডেল, এবং NASA Space Apps-এ অংশগ্রহণ।"
      : "Achievements: Champion at AUST Rover Challenge (ARC 2.0), Runner-Up at IUT Automech 2025, Bronze at ISIF, and a NASA Space Apps participant.";
  }
  if (has("education", "study", "university", "nstu", "degree", "cgpa", "cg", "gpa", "শিক্ষা", "বিশ্ববিদ্যালয়", "সিজিপিএ")) {
    return locale === "bn"
      ? `তিনি NSTU-এর IIT-তে সফটওয়্যার ইঞ্জিনিয়ারিং-এ বি.এসসি (সম্মান) পড়ছেন (২০২৩–বর্তমান), বর্তমান সিজিপিএ ${education.cgpa.toFixed(2)} / ${education.cgpaScale.toFixed(2)}।`
      : `He is pursuing a B.Sc. (Honours) in Software Engineering at IIT, NSTU (2023–present) with a CGPA of ${education.cgpa.toFixed(2)} / ${education.cgpaScale.toFixed(2)}.`;
  }
  if (has("contact", "email", "gmail", "hire", "reach", "phone", "যোগাযোগ", "ইমেইল")) {
    return locale === "bn"
      ? `যোগাযোগ: ${profile.email} · ${profile.phone}। সরাসরি জিমেইলে মেসেজ পাঠাতে বা Contact ফর্ম ব্যবহার করতে পারেন।`
      : `Contact: ${profile.email} · ${profile.phone}. You can message him via the Contact form or directly on Gmail.`;
  }
  if (has("flutter", "mobile", "ফ্লাটার", "মোবাইল")) {
    return locale === "bn"
      ? "হ্যাঁ — ফ্লাটার তার মূল দক্ষতা। ParkFinity, ExchangeBD, KhaiKhai, Sky Cast সবই ফ্লাটারে তৈরি, Firebase/Supabase ব্যাকএন্ডসহ।"
      : "Yes — Flutter is a core strength. ParkFinity, ExchangeBD, KhaiKhai, and Sky Cast are all built with Flutter, backed by Firebase/Supabase.";
  }
  if (has("ai", "ml", "machine", "vision", "এআই", "মেশিন")) {
    return locale === "bn"
      ? "AI/ML: Python, TensorFlow, scikit-learn, OpenCV, YOLO নিয়ে কাজ করেছেন। প্রজেক্ট: Fire Detection (কম্পিউটার ভিশন), WAVE (NASA), এবং সোশ্যাল মিডিয়া-একাডেমিক পারফরম্যান্স ML গবেষণা।"
      : "AI/ML: works with Python, TensorFlow, scikit-learn, OpenCV, YOLO. Projects include Fire Detection (computer vision), WAVE (NASA), and an ML study on social media vs. academic performance.";
  }
  return locale === "bn"
    ? "ভালো প্রশ্ন! আমি শামসুদ্দোহার দক্ষতা, প্রজেক্ট, পুরস্কার, শিক্ষা (CGPA 3.84) ও যোগাযোগ নিয়ে বলতে পারি।"
    : "Good question! I can tell you about Shamsuddoha's skills, projects, awards, education (CGPA 3.84), and contact info.";
}
