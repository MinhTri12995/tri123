import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const highlights = [
  {
    title: "Phản hồi viết chi tiết",
    description: "Chấm điểm theo rubric rõ ràng, có trích dẫn từ bài viết của bạn."
  },
  {
    title: "Thi thử có thời gian",
    description: "Bộ câu hỏi đa dạng, kết quả ngay sau khi nộp bài."
  },
  {
    title: "Luyện nói dạng chat",
    description: "Tutor ảo thân thiện giúp bạn luyện phản xạ tiếng Anh hằng ngày."
  }
];

const steps = [
  {
    title: "Chọn chế độ",
    description: "IELTS Task 1/2 hoặc bài luận tự do."
  },
  {
    title: "Gửi bài",
    description: "Hệ thống phân tích và chấm điểm theo tiêu chí."
  },
  {
    title: "Cải thiện",
    description: "Nhận góp ý + đoạn mẫu để nâng band nhanh."
  }
];

export default function HomePage() {
  return (
    <main className="flex flex-col">
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-brand-100 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">
                LexiMate - luyện tiếng Anh thông minh
              </p>
              <h1 className="text-4xl font-semibold leading-tight text-slate-900 md:text-5xl">
                Luyện viết, thi thử, và nhận phản hồi chuẩn hóa trong vài phút.
              </h1>
              <p className="text-lg text-slate-600">
                Một hành trình học tập trọn vẹn: luyện viết có rubric, thi thử theo thời gian,
                và chat practice với gia sư ảo.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg">
                  <Link href="/writing-checker">Try Writing Checker</Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <Link href="/mock-tests">Mock Tests</Link>
                </Button>
                <Button asChild variant="ghost" size="lg">
                  <Link href="/chat-practice">Chat Practice</Link>
                </Button>
              </div>
              <div className="flex items-center gap-6 text-sm text-slate-500">
                <span>✅ Chấm điểm minh bạch</span>
                <span>✅ Tư vấn cải thiện</span>
                <span>✅ Cá nhân hóa mục tiêu</span>
              </div>
            </div>
            <Card className="bg-white/80 backdrop-blur">
              <CardHeader>
                <h2 className="text-xl font-semibold text-slate-900">
                  Bản xem trước phản hồi
                </h2>
                <p className="text-sm text-slate-500">
                  Điểm tổng, rubric và highlight lỗi trực tiếp trên bài viết.
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-2xl bg-brand-50 p-4">
                  <p className="text-sm text-brand-700">Overall</p>
                  <p className="text-3xl font-semibold text-brand-700">7.5 IELTS</p>
                </div>
                <div className="grid gap-3 text-sm text-slate-600">
                  <div className="flex items-center justify-between">
                    <span>Task Response</span>
                    <span className="font-semibold">7.0</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Coherence & Cohesion</span>
                    <span className="font-semibold">7.5</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Lexical Resource</span>
                    <span className="font-semibold">8.0</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Grammar</span>
                    <span className="font-semibold">7.0</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {highlights.map((item) => (
            <Card key={item.title} className="h-full">
              <CardContent className="space-y-3">
                <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-600">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-16">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="text-3xl font-semibold text-slate-900">
              Hành trình học tập dễ theo dõi
            </h2>
            <p className="mt-3 text-slate-600">
              Từ luyện viết đến thi thử, mọi dữ liệu của bạn đều được tổng hợp trong
              dashboard để bạn biết mình đang tiến bộ ở đâu.
            </p>
          </div>
          <div className="grid gap-4">
            {steps.map((step, index) => (
              <Card key={step.title}>
                <CardContent className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-900">{step.title}</h3>
                    <p className="text-sm text-slate-600">{step.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl rounded-3xl bg-brand-700 px-8 py-12 text-white">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-semibold">Bắt đầu luyện viết hôm nay</h2>
              <p className="mt-2 text-brand-100">
                Nhận 2 lượt chấm miễn phí mỗi tuần. Thử ngay để thấy khác biệt.
              </p>
            </div>
            <Button asChild size="lg" variant="secondary">
              <Link href="/writing-checker">Try Writing Checker</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
