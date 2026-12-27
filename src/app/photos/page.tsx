"use client";

import { useState } from "react";
import { Button } from "@/components/button";
import { products } from "@/data/products";

export default function PhotosPage() {
  const [index, setIndex] = useState(0);
  const product = products[index];

  function move(step: number) {
    // 끝에서 다음을 누르면 처음으로, 처음에서 이전을 누르면 끝으로
    setIndex((index + step + products.length) % products.length);
  }

  return (
    <main className="mx-auto w-full max-w-sm p-10">
      <div className="relative aspect-square overflow-hidden rounded-xl">
        <img
          src={product.image}
          alt={product.name}
          className="absolute inset-0 size-full object-cover"
        />
      </div>
      <div className="mt-4 flex items-center justify-between">
        <Button onClick={() => move(-1)}>이전</Button>
        <p>{product.name}</p>
        <Button onClick={() => move(1)}>다음</Button>
      </div>
    </main>
  );
}
