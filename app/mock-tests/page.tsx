import { Card, CardContent, CardHeader } from "@/components/ui/card";

interface Question {
  id: string;
  mode: string;
  question: string;
  difficulty: string;
  tags: string[];
}

async function getQuestions(): Promise<Question[]> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const response = await fetch(`${baseUrl}/api/mock-tests/questions`, {
    next: { revalidate: 3600 }
  });

  if (!response.ok) {
    return [];
  }

  return response.json();
}

export default async function MockTestsPage() {
  const questions = await getQuestions();

  return (
    <main className="px-6 py-12">
      <div className="mx-auto max-w-6xl space-y-8">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Mock Tests</h1>
          <p className="mt-2 text-slate-600">
            Chọn câu hỏi để luyện tập với bộ đề được cập nhật định kỳ.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold text-slate-900">Question Bank</h2>
              <p className="text-sm text-slate-500">{questions.length} câu hỏi</p>
            </CardHeader>
            <CardContent className="space-y-4">
              {questions.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-slate-100 p-4"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-900">{item.mode}</p>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                      {item.difficulty}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-700">{item.question}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-brand-50 px-3 py-1 text-xs text-brand-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
              {questions.length === 0 && (
                <p className="text-sm text-slate-500">
                  Chưa có dữ liệu. Hãy chạy seed để nạp câu hỏi.
                </p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold text-slate-900">Attempt Panel</h2>
              <p className="text-sm text-slate-500">Thi thử có thời gian</p>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-slate-600">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs uppercase text-slate-500">Timer</p>
                <p className="text-2xl font-semibold text-slate-900">45:00</p>
              </div>
              <p>
                Bắt đầu bài thi, nhập câu trả lời, và nộp để xem kết quả + nhận rubric.
              </p>
              <button className="w-full rounded-full bg-brand-600 px-4 py-3 text-sm font-semibold text-white">
                Bắt đầu thi thử
              </button>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
