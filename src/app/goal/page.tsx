"use client";

import { useState } from "react";
import { Button } from "@/components/button";

const members = [
  { name: "지우", value: 0.72 },
  { name: "민서", value: 0.35 },
  { name: "하준", value: 1 },
];

export default function GoalPage() {
  const [index, setIndex] = useState(0);
  const member = members[index];

  return (
    <main className="mx-auto w-full max-w-md space-y-6 p-10">
      <div className="flex gap-2">
        {members.map(({ name }, i) => (
          <Button
            key={name}
            variant={i === index ? "primary" : "outline"}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            {name}
          </Button>
        ))}
      </div>
      <GoalBar value={member.value} />
    </main>
  );
}

function GoalBar({ value }: { value: number }) {
  return (
    <div>
      <p className="text-4xl font-bold tabular-nums">
        {Math.round(value * 100)}%
      </p>
      <div className="mt-2 h-4 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full origin-left bg-brand"
          style={{ scale: `${value} 1` }}
        />
      </div>
    </div>
  );
}
