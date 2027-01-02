"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const steps = ["할 일 적기", "나눠 맡기", "끝내기", "돌아보기"];

export default function LandingPage() {
  return (
    <main>
      <section className="flex h-dvh items-center justify-center">
        <h1 className="text-4xl font-bold">아래로 내려 보세요</h1>
      </section>
      <section className="flex items-start gap-10 px-10 py-40">
        <h2 className="sticky top-40 w-1/3 text-3xl font-bold">
          Flow로 일하는 네 단계
        </h2>
        <div className="grow space-y-60">
          {steps.map((step) => (
            <StepCard key={step}>{step}</StepCard>
          ))}
        </div>
      </section>
      <section className="flex h-dvh items-center justify-center">
        <p className="text-2xl">지금 시작해 보세요</p>
      </section>
    </main>
  );
}

function StepCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  // 카드가 화면 아래에 걸칠 때 0, 화면 위로 다 나갈 때 1
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.4, 0.6, 1],
    [0.2, 1, 1, 0.2],
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 0.4, 0.6, 1],
    [0.8, 1, 1, 0.8],
  );

  return (
    <motion.div
      ref={ref}
      style={{ opacity, scale }}
      className="flex h-64 items-center justify-center rounded-xl bg-brand text-2xl text-white"
    >
      {children}
    </motion.div>
  );
}
