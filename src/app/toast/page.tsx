"use client";

import { useState } from "react";
import { Button } from "@/components/button";

export default function ToastPage() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <main className="p-10">
      <Button onClick={() => setIsOpen(true)}>저장하기</Button>
      {isOpen && (
        <div className="fixed bottom-6 left-6 flex gap-6 rounded-xl bg-primary px-5 py-4 text-primary-foreground shadow-lg transition duration-300 starting:translate-y-4 starting:opacity-0">
          <p>저장했습니다</p>
          <button type="button" onClick={() => setIsOpen(false)}>
            닫기
          </button>
        </div>
      )}
    </main>
  );
}
