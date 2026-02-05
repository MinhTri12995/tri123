import { NextResponse } from "next/server";
import OpenAI from "openai";
import { z } from "zod";
import { parseGradingResult } from "@/lib/grading";

const requestSchema = z.object({
  mode: z.enum(["IELTS_TASK_1", "IELTS_TASK_2", "GENERIC"]),
  prompt: z.string().min(10),
  essay: z.string().min(40),
  language: z.enum(["vi", "en"])
});

const rateLimitStore = new Map<string, { count: number; ts: number }>();
const RATE_LIMIT = 6;
const WINDOW_MS = 60_000;

function rateLimit(key: string) {
  const now = Date.now();
  const entry = rateLimitStore.get(key);
  if (!entry || now - entry.ts > WINDOW_MS) {
    rateLimitStore.set(key, { count: 1, ts: now });
    return true;
  }
  if (entry.count >= RATE_LIMIT) {
    return false;
  }
  entry.count += 1;
  rateLimitStore.set(key, entry);
  return true;
}

function buildSystemPrompt(language: "vi" | "en") {
  const tone = language === "vi" ? "Vietnamese" : "English";
  return `You are a supportive writing tutor. Provide JSON only.
Never claim to be an official examiner.
Use ${tone} for explanations.
Output must follow the schema strictly.`;
}

function buildUserPrompt({ mode, prompt, essay }: z.infer<typeof requestSchema>) {
  return `Mode: ${mode}
Prompt: ${prompt}
Essay: ${essay}

Return JSON with:
- mode: IELTS or GENERIC
- overallScore (0-100)
- ieltsScore (0-9 or null)
- rubric: taskResponse, coherenceCohesion, lexicalResource, grammarRangeAccuracy (0-9)
- citations: list of {criterion, quote}
- highlights: list of {start, end, category: grammar|vocab|coherence, note}
- suggestions: string[]
- improvedSample: string[]
- disclaimer in Vietnamese: "Đây là phản hồi hỗ trợ, không phải đánh giá chính thức."`;
}

function buildFallback(mode: "IELTS_TASK_1" | "IELTS_TASK_2" | "GENERIC") {
  return {
    mode: mode === "GENERIC" ? "GENERIC" : "IELTS",
    overallScore: mode === "GENERIC" ? 72 : 76,
    ieltsScore: mode === "GENERIC" ? null : 7.0,
    rubric: {
      taskResponse: 7,
      coherenceCohesion: 7,
      lexicalResource: 7,
      grammarRangeAccuracy: 6.5
    },
    citations: [
      { criterion: "Task Response", quote: "You address the main points but need clearer evidence." }
    ],
    highlights: [
      { start: 0, end: 12, category: "grammar", note: "Check subject-verb agreement." }
    ],
    suggestions: [
      "Tăng tính rõ ràng cho luận điểm chính ở đoạn mở bài.",
      "Bổ sung ví dụ cụ thể để hỗ trợ ý kiến."
    ],
    improvedSample: [
      "This essay clearly outlines the main argument and supports it with practical examples."
    ],
    disclaimer: "Đây là phản hồi hỗ trợ, không phải đánh giá chính thức."
  };
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "anonymous";
  if (!rateLimit(ip)) {
    return NextResponse.json(
      { error: "Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau." },
      { status: 429 }
    );
  }

  const body = await request.json();
  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Dữ liệu không hợp lệ." }, { status: 400 });
  }

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json(buildFallback(parsed.data.mode));
  }

  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const response = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
    temperature: 0,
    messages: [
      { role: "system", content: buildSystemPrompt(parsed.data.language) },
      { role: "user", content: buildUserPrompt(parsed.data) }
    ]
  });

  const content = response.choices[0]?.message?.content ?? "";
  try {
    const json = JSON.parse(content);
    const result = parseGradingResult(json);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Không thể phân tích phản hồi AI." },
      { status: 500 }
    );
  }
}
