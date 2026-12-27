"use client";

import { useState } from "react";
import { Button } from "@/components/button";
import { cn } from "@/lib/cn";

type Status = "idle" | "running" | "done";

const messages: Record<Status, string> = {
  idle: "대기 중",
  running: "내려받는 중",
  done: "내려받기 완료",
};

// 끝난 때를 아는 연습. 실제로 파일을 받지는 않음
export default function DownloadPage() {
  const [status, setStatus] = useState<Status>("idle");

  return (
    <main className="mx-auto w-full max-w-md space-y-4 p-10">
      <Button onClick={() => setStatus("running")}>내려받기</Button>
      <div className="h-4 overflow-hidden rounded-full bg-muted">
        <div
          className={cn(
            "h-full origin-left scale-x-0 bg-gray-300",
            status !== "idle" && "scale-x-100 bg-brand",
          )}
        />
      </div>
      <p>{messages[status]}</p>
    </main>
  );
}
