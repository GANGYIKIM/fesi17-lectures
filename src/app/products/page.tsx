"use client";

import { useState } from "react";
import { Button } from "@/components/button";
import { products } from "@/data/products";

const categories = ["전체", ...new Set(products.map((p) => p.category))];

export default function ProductsPage() {
  const [category, setCategory] = useState("전체");
  const list = products.filter(
    (product) => category === "전체" || product.category === category,
  );

  return (
    <main className="mx-auto w-full max-w-5xl p-6">
      <h1 className="text-2xl font-bold">인기 상품</h1>
      <div className="mt-6 flex flex-wrap gap-2">
        {categories.map((name) => (
          <Button
            key={name}
            variant={name === category ? "primary" : "outline"}
            aria-pressed={name === category}
            onClick={() => setCategory(name)}
          >
            {name}
          </Button>
        ))}
      </div>
      <ul className="relative mt-6 grid grid-cols-2 gap-6 md:grid-cols-3">
        {list.map((product) => (
          <li
            key={product.id}
            className="overflow-hidden rounded-xl border border-border bg-white"
          >
            <img
              src={product.image}
              alt={product.name}
              className="aspect-square w-full object-cover"
            />
            <div className="p-4">
              <p>{product.name}</p>
              <p className="font-bold">{product.price.toLocaleString()}원</p>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
