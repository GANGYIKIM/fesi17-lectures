"use client";

import { useEffect, useState } from "react";

const words = ["머그컵", "침실 조명", "작은 화분", "둥근 의자"];

export default function WordsPage() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    // 2초마다 다음 단어로. 끝까지 가면 처음으로
    const id = setInterval(
      () => setIndex((prev) => (prev + 1) % words.length),
      2000,
    );
    return () => clearInterval(id);
  }, []);

  return (
    <main className="p-10 text-2xl font-bold">
      <p>
        오늘의 추천:{" "}
        <span className="inline-block text-brand">{words[index]}</span>
      </p>
    </main>
  );
}
