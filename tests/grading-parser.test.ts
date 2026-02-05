import { describe, expect, it } from "vitest";
import { parseGradingResult } from "../lib/grading";

describe("parseGradingResult", () => {
  it("parses a valid payload", () => {
    const result = parseGradingResult({
      mode: "IELTS",
      overallScore: 78,
      ieltsScore: 7.5,
      rubric: {
        taskResponse: 7,
        coherenceCohesion: 7,
        lexicalResource: 8,
        grammarRangeAccuracy: 7
      },
      citations: [{ criterion: "Task Response", quote: "..." }],
      highlights: [
        { start: 0, end: 12, category: "grammar", note: "Subject-verb agreement" }
      ],
      suggestions: ["Add a clearer thesis."],
      improvedSample: ["This essay presents..."],
      disclaimer: "Không phải giám khảo chính thức."
    });

    expect(result.mode).toBe("IELTS");
    expect(result.rubric.lexicalResource).toBe(8);
  });
});
