"use client";

import { useState } from "react";
import { Button } from "@/components/button";
import { fetchProducts, lastPage } from "@/data/fetch-products";
import { products } from "@/data/products";

export default function ProductsPage() {
  const [list, setList] = useState(products);
  const [page, setPage] = useState(1);
  const hasMore = page < lastPage;

  async function loadMore() {
    const next = await fetchProducts(page + 1);
    setList((prev) => [...prev, ...next]);
    setPage(page + 1);
  }

  return (
    <main className="mx-auto w-full max-w-3xl p-6">
      <h1 className="text-2xl font-bold">인기 상품</h1>
      <ul className="mt-6 grid grid-cols-2 gap-6 md:grid-cols-3">
        {list.map((product) => (
          <li
            key={product.id}
            className="overflow-hidden rounded-xl border border-border"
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
      {hasMore && (
        <Button onClick={loadMore} className="mt-6 w-full">
          더 보기
        </Button>
      )}
    </main>
  );
}
