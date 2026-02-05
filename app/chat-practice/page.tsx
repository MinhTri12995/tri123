"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const goals = [
  "Luyện giới thiệu bản thân",
  "Hỏi - đáp về công việc",
  "Mô tả sở thích cá nhân",
  "Luyện phản xạ cho IELTS Speaking Part 1"
];

export default function ChatPracticePage() {
  const [messages, setMessages] = useState([
    {
      role: "tutor",
      content: "Xin chào! Mình là gia sư hỗ trợ. Hôm nay bạn muốn luyện chủ đề nào?"
    }
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages((prev) => [
      ...prev,
      { role: "user", content: input },
      {
        role: "tutor",
        content: "Tuyệt vời! Hãy nói thêm chi tiết để mình giúp bạn luyện phản xạ."
      }
    ]);
    setInput("");
  };

  return (
    <main className="px-6 py-12">
      <div className="mx-auto max-w-6xl space-y-8">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Chat Practice</h1>
          <p className="mt-2 text-slate-600">
            Trò chuyện với gia sư ảo theo mục tiêu của bạn.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <Card>
            <CardHeader>
              <h2 className="text-xl font-semibold text-slate-900">Conversation Goals</h2>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-slate-600">
              {goals.map((goal) => (
                <div key={goal} className="rounded-2xl bg-slate-50 px-4 py-3">
                  {goal}
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="flex h-[560px] flex-col">
            <CardHeader>
              <h2 className="text-xl font-semibold text-slate-900">Supportive Tutor</h2>
              <p className="text-sm text-slate-500">
                Mục tiêu: phản xạ tự nhiên, sửa lỗi nhẹ nhàng.
              </p>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col gap-4">
              <div className="flex-1 space-y-3 overflow-y-auto rounded-2xl bg-slate-50 p-4">
                {messages.map((message, index) => (
                  <div
                    key={`${message.role}-${index}`}
                    className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                      message.role === "tutor"
                        ? "bg-white text-slate-700"
                        : "ml-auto bg-brand-600 text-white"
                    }`}
                  >
                    {message.content}
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <input
                  className="flex-1 rounded-full border border-slate-200 px-4 py-3 text-sm"
                  placeholder="Nhập câu trả lời..."
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                />
                <Button onClick={sendMessage}>Gửi</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
