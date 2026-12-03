import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { buildKnowledge, offlineAnswer } from "@/lib/knowledge";

export const runtime = "nodejs";

type Body = {
  message: string;
  locale: "en" | "bn";
  history?: { role: "user" | "model"; text: string }[];
};

export async function POST(req: NextRequest) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ reply: "Invalid request." }, { status: 400 });
  }

  const { message, locale = "en" } = body;
  if (!message?.trim()) return NextResponse.json({ reply: "Ask me something!" });

  const key = process.env.GEMINI_API_KEY;

  // No key → smart offline fallback (still useful).
  if (!key) {
    return NextResponse.json({ reply: offlineAnswer(message, locale), offline: true });
  }

  try {
    const genAI = new GoogleGenerativeAI(key);
    const model = genAI.getGenerativeModel({
      model: "gemini-flash-latest",
      systemInstruction: `You are the friendly AI assistant embedded in Md. Shamsuddoha's portfolio website.
Answer questions about him ONLY, using the knowledge base below. Be concise, warm, and specific (2-5 sentences).
If asked something unrelated to Shamsuddoha, politely steer back to his work.
Reply in ${locale === "bn" ? "Bangla (bengali script)" : "English"}.
Speak about him in third person ("he", "his").

KNOWLEDGE BASE:
${buildKnowledge()}`,
    });

    const history = (body.history || [])
      .filter((m) => m.text?.trim())
      .map((m) => ({ role: m.role, parts: [{ text: m.text }] }));

    const chat = model.startChat({
      history,
      generationConfig: { maxOutputTokens: 400, temperature: 0.7 },
    });

    const result = await chat.sendMessage(message);
    const reply = result.response.text().trim();
    return NextResponse.json({ reply: reply || offlineAnswer(message, locale) });
  } catch (e) {
    // fall back gracefully on quota/network errors
    return NextResponse.json({ reply: offlineAnswer(message, locale), offline: true });
  }
}
