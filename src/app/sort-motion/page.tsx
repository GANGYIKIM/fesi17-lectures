"use client";

import { useState } from "react";
import { Button } from "@/components/button";
import { products } from "@/data/products";

const sorted = [...products].sort((a, b) => a.price - b.price);

export default function SortMotionPage() {
  const [isSorted, setIsSorted] = useState(false);
  const list = isSorted ? sorted : products;

  return (
    <main className="mx-auto w-full max-w-md p-10">
      <Button onClick={() => setIsSorted(!isSorted)}>
        {isSorted ? "원래 순서로" : "가격 낮은 순으로"}
      </Button>
      <ul className="mt-6 space-y-3">
        {list.map((product) => (
          <li
            key={product.id}
            className="flex items-center gap-4 rounded-xl border border-border bg-white p-3"
          >
            <img
              src={product.image}
              alt={product.name}
              className="size-16 rounded-lg object-cover"
            />
            <p className="grow">{product.name}</p>
            <p className="font-bold">{product.price.toLocaleString()}원</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
