"use client";

import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect } from "react";

const stats = [
  { label: "누적 수강생", goal: 1200 },
  { label: "만든 강의", goal: 48 },
  { label: "남긴 후기", goal: 3560 },
];

export default function StatsPage() {
  return (
    <main className="mx-auto w-full max-w-md p-10">
      <h1 className="text-2xl font-bold">아래로 내려 보세요</h1>
      <div className="mt-[100vh] space-y-40 pb-60">
        {stats.map((stat) => (
          <div key={stat.label}>
            <p>{stat.label}</p>
            <CountUp goal={stat.goal} />
          </div>
        ))}
      </div>
    </main>
  );
}

function CountUp({ goal }: { goal: number }) {
  const count = useMotionValue(0);
  const text = useTransform(count, (value) =>
    Math.round(value).toLocaleString(),
  );

  useEffect(() => {
    const controls = animate(count, goal, { duration: 2, ease: "easeOut" });
    return () => controls.stop();
  }, [count, goal]);

  return (
    <motion.p className="text-6xl font-bold tabular-nums">{text}</motion.p>
  );
}
