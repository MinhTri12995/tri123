"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { GradingResult } from "@/lib/grading";

const modes = [
  { value: "IELTS_TASK_1", label: "IELTS Writing Task 1" },
  { value: "IELTS_TASK_2", label: "IELTS Writing Task 2" },
  { value: "GENERIC", label: "Generic Essay" }
];

const categories = {
  grammar: "bg-rose-100 text-rose-800",
  vocab: "bg-amber-100 text-amber-800",
  coherence: "bg-sky-100 text-sky-800"
};

export default function WritingCheckerPage() {
  const [mode, setMode] = useState(modes[0].value);
  const [prompt, setPrompt] = useState("");
  const [essay, setEssay] = useState("");
  const [showEnglish, setShowEnglish] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GradingResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const highlights = useMemo(() => {
    if (!result) return [];
    return result.highlights.map((highlight) => ({
      ...highlight,
      text: essay.slice(highlight.start, highlight.end)
    }));
  }, [result, essay]);

  const submitEssay = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/grading", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          mode,
          prompt,
          essay,
          language: showEnglish ? "en" : "vi"
        })
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error ?? "Có lỗi xảy ra");
      }

      const data = (await response.json()) as GradingResult;
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Không thể chấm bài.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="px-6 py-12">
      <div className="mx-auto max-w-6xl space-y-8">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Writing Checker</h1>
          <p className="mt-2 text-slate-600">
            Nhập đề bài và bài viết để nhận đánh giá chi tiết.
          </p>
        </div>

        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold text-slate-900">Thông tin bài viết</h2>
            <p className="text-sm text-slate-500">
              Chọn loại bài và nhập nội dung.
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-2 text-sm font-medium text-slate-700">
                Loại bài
                <select
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-brand-400 focus:outline-none"
                  value={mode}
                  onChange={(event) => setMode(event.target.value)}
                >
                  {modes.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex items-center gap-3 text-sm text-slate-600">
                <input
                  type="checkbox"
                  className="h-4 w-4"
                  checked={showEnglish}
                  onChange={(event) => setShowEnglish(event.target.checked)}
                />
                Hiển thị feedback tiếng Anh
              </label>
            </div>

            <label className="space-y-2 text-sm font-medium text-slate-700">
              Đề bài
              <textarea
                className="h-24 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-brand-400 focus:outline-none"
                value={prompt}
                onChange={(event) => setPrompt(event.target.value)}
                placeholder="Nhập đề bài..."
              />
            </label>

            <label className="space-y-2 text-sm font-medium text-slate-700">
              Bài viết
              <textarea
                className="h-64 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-brand-400 focus:outline-none"
                value={essay}
                onChange={(event) => setEssay(event.target.value)}
                placeholder="Nhập bài viết của bạn..."
              />
            </label>

            {error && (
              <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {error}
              </p>
            )}

            <Button size="lg" onClick={submitEssay} disabled={loading}>
              {loading ? "Đang chấm bài..." : "Chấm bài"}
            </Button>
          </CardContent>
        </Card>

        {result && (
          <section className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-semibold text-slate-900">Kết quả tổng quan</h2>
                  <p className="text-sm text-slate-500">{result.disclaimer}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="rounded-2xl bg-brand-50 p-4">
                    <p className="text-sm text-brand-600">Overall score</p>
                    <p className="text-3xl font-semibold text-brand-700">
                      {result.mode === "IELTS" ? result.ieltsScore : result.overallScore}
                      {result.mode === "IELTS" ? " IELTS" : "/100"}
                    </p>
                  </div>
                  <div className="space-y-2 text-sm text-slate-600">
                    <div className="flex items-center justify-between">
                      <span>Task Response</span>
                      <span className="font-semibold">{result.rubric.taskResponse}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Coherence & Cohesion</span>
                      <span className="font-semibold">
                        {result.rubric.coherenceCohesion}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Lexical Resource</span>
                      <span className="font-semibold">{result.rubric.lexicalResource}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Grammar</span>
                      <span className="font-semibold">
                        {result.rubric.grammarRangeAccuracy}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <h2 className="text-xl font-semibold text-slate-900">Highlights</h2>
                  <p className="text-sm text-slate-500">
                    Đoạn văn được đánh dấu theo từng nhóm lỗi.
                  </p>
                </CardHeader>
                <CardContent className="space-y-3">
                  {highlights.length === 0 && (
                    <p className="text-sm text-slate-500">Chưa có highlight.</p>
                  )}
                  {highlights.map((item, index) => (
                    <div
                      key={`${item.start}-${index}`}
                      className="rounded-2xl border border-slate-100 p-4"
                    >
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${categories[item.category]}`}
                      >
                        {item.category}
                      </span>
                      <p className="mt-2 text-sm text-slate-700">“{item.text}”</p>
                      <p className="mt-1 text-xs text-slate-500">{item.note}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-semibold text-slate-900">Gợi ý cải thiện</h2>
                </CardHeader>
                <CardContent className="space-y-2">
                  {result.suggestions.map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-slate-100 px-4 py-3 text-sm text-slate-700"
                    >
                      {item}
                    </div>
                  ))}
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-semibold text-slate-900">Đoạn mẫu cải thiện</h2>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-slate-700">
                  {result.improvedSample.map((item, index) => (
                    <p key={`${item}-${index}`} className="rounded-2xl bg-slate-50 p-4">
                      {item}
                    </p>
                  ))}
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <h2 className="text-xl font-semibold text-slate-900">Trích dẫn rubric</h2>
              </CardHeader>
              <CardContent className="space-y-3">
                {result.citations.map((item, index) => (
                  <div key={`${item.criterion}-${index}`}>
                    <p className="text-sm font-semibold text-slate-700">
                      {item.criterion}
                    </p>
                    <p className="text-sm text-slate-600">“{item.quote}”</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </section>
        )}
      </div>
    </main>
  );
}
