import { NextRequest, NextResponse } from "next/server";
import { buildKnowledge, offlineAnswer } from "@/lib/knowledge";

export const runtime = "nodejs";

const GEMINI_MODEL = "gemini-3.5-flash-lite";
const GEMINI_ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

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

  const key = process.env.GEMINI_API_KEY?.trim();

  // No key → smart offline fallback (still useful).
  if (!key) {
    return NextResponse.json({ reply: offlineAnswer(message, locale), offline: true });
  }

  try {
    const systemPrompt = `You are the friendly AI assistant embedded in Md. Shamsuddoha's portfolio website.
Answer questions about him ONLY, using the knowledge base below. Be concise, warm, and specific (2-5 sentences).
If asked something unrelated to Shamsuddoha, politely steer back to his work.
Reply in ${locale === "bn" ? "Bangla (Bengali script)" : "English"}.
Speak about him in third person ("he", "his").

KNOWLEDGE BASE:
${buildKnowledge()}`;

    const contents = [
      ...(body.history || [])
        .filter((m) => m.text?.trim())
        .slice(-8)
        .map((m) => ({
          role: m.role === "user" ? "user" : "model",
          parts: [{ text: m.text }],
        })),
      { role: "user", parts: [{ text: message.trim() }] },
    ];

    const res = await fetch(GEMINI_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": key,
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: {
          maxOutputTokens: 400,
          temperature: 0.7,
        },
      }),
    });

    if (!res.ok) {
      return NextResponse.json({ reply: offlineAnswer(message, locale), offline: true });
    }

    const data = (await res.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    const reply = data.candidates?.[0]?.content?.parts
      ?.map((p) => p.text || "")
      .join("")
      .trim();

    if (!reply) {
      return NextResponse.json({ reply: offlineAnswer(message, locale), offline: true });
    }

    return NextResponse.json({ reply, model: GEMINI_MODEL });
  } catch {
    // fall back gracefully on quota/network errors
    return NextResponse.json({ reply: offlineAnswer(message, locale), offline: true });
  }
}
