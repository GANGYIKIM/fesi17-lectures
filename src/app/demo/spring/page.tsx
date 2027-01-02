"use client";

import { motion } from "motion/react";
import { useState } from "react";
import Button from "@/components/button";
import { cn } from "@/lib/cn";

export default function SpringPage() {
  const [isMoved, setIsMoved] = useState(false);

  // 0.6초 뒤에 저절로 되돌리기
  function moveAndReturn() {
    setIsMoved(true);
    setTimeout(() => setIsMoved(false), 600);
  }

  return (
    <main className="space-y-6 p-10">
      <div className="flex gap-2">
        <Button onClick={() => setIsMoved(!isMoved)}>움직이기</Button>
        <Button onClick={moveAndReturn}>가다가 되돌리기</Button>
      </div>
      <div>
        <p className="mb-2">CSS</p>
        <div
          className={cn(
            "size-12 rounded-full bg-amber-400 transition-transform duration-1500 ease-in-out",
            isMoved && "translate-x-120",
          )}
        />
      </div>
      <div>
        <p className="mb-2">Motion</p>
        <motion.div
          animate={{ x: isMoved ? 480 : 0 }}
          transition={{ type: "spring", visualDuration: 1.5, bounce: 0.3 }}
          className="size-12 rounded-full bg-brand"
        />
      </div>
    </main>
  );
}
