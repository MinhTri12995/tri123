import { z } from "zod";

export const highlightSchema = z.object({
  start: z.number().int().nonnegative(),
  end: z.number().int().positive(),
  category: z.enum(["grammar", "vocab", "coherence"]),
  note: z.string().min(1)
});

export const rubricSchema = z.object({
  taskResponse: z.number().min(0).max(9),
  coherenceCohesion: z.number().min(0).max(9),
  lexicalResource: z.number().min(0).max(9),
  grammarRangeAccuracy: z.number().min(0).max(9)
});

export const gradingSchema = z.object({
  mode: z.enum(["IELTS", "GENERIC"]),
  overallScore: z.number().min(0).max(100),
  ieltsScore: z.number().min(0).max(9).nullable(),
  rubric: rubricSchema,
  citations: z.array(
    z.object({
      criterion: z.string(),
      quote: z.string()
    })
  ),
  highlights: z.array(highlightSchema),
  suggestions: z.array(z.string()),
  improvedSample: z.array(z.string()),
  disclaimer: z.string()
});

export type GradingResult = z.infer<typeof gradingSchema>;

export function parseGradingResult(payload: unknown): GradingResult {
  return gradingSchema.parse(payload);
}
