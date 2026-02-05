import { Card, CardContent, CardHeader } from "@/components/ui/card";

const stats = [
  { label: "Bài viết tuần này", value: "4/6" },
  { label: "Điểm trung bình", value: "7.1 IELTS" },
  { label: "Credits còn lại", value: "12" }
];

const submissions = [
  {
    prompt: "Benefits of remote work",
    date: "20/08/2024",
    score: "7.5 IELTS"
  },
  {
    prompt: "City you want to visit",
    date: "18/08/2024",
    score: "7.0 IELTS"
  },
  {
    prompt: "Online learning",
    date: "12/08/2024",
    score: "6.5 IELTS"
  }
];

export default function DashboardPage() {
  return (
    <main className="px-6 py-12">
      <div className="mx-auto max-w-6xl space-y-8">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Dashboard</h1>
          <p className="mt-2 text-slate-600">
            Theo dõi tiến độ, credits và lịch sử bài viết.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {stats.map((item) => (
            <Card key={item.label}>
              <CardContent className="space-y-2">
                <p className="text-sm text-slate-500">{item.label}</p>
                <p className="text-2xl font-semibold text-slate-900">{item.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold text-slate-900">Bài viết gần đây</h2>
            <p className="text-sm text-slate-500">
              Dữ liệu mới nhất trong 30 ngày.
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {submissions.map((item) => (
                <div
                  key={item.prompt}
                  className="flex flex-col justify-between gap-2 rounded-2xl border border-slate-100 p-4 md:flex-row md:items-center"
                >
                  <div>
                    <p className="font-semibold text-slate-900">{item.prompt}</p>
                    <p className="text-sm text-slate-500">{item.date}</p>
                  </div>
                  <span className="rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700">
                    {item.score}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
