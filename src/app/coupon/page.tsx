"use client";

import { useState } from "react";
import { Button } from "@/components/button";

export default function CouponPage() {
  const [isWrong, setIsWrong] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // 어떤 번호를 적어도 틀렸다고 봄
    setIsWrong(true);
  }

  return (
    <main className="mx-auto w-full max-w-sm p-10">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          aria-label="쿠폰 번호"
          placeholder="쿠폰 번호"
          className="min-w-0 flex-1 rounded-md border border-border px-3 py-2"
        />
        <Button type="submit">적용</Button>
      </form>
    </main>
  );
}
