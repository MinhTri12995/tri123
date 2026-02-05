import { NextResponse } from "next/server";
import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";

const getQuestions = unstable_cache(
  async () => {
    const questions = await prisma.mockTestQuestion.findMany({
      orderBy: { createdAt: "desc" }
    });

    return questions;
  },
  ["mock-test-questions"],
  { revalidate: 3600 }
);

export async function GET() {
  try {
    const questions = await getQuestions();
    return NextResponse.json(questions);
  } catch (error) {
    return NextResponse.json([], { status: 200 });
  }
}
