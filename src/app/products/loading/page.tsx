import { products } from "@/data/products";

function ProductSkeleton() {
  return (
    <li className="overflow-hidden rounded-xl border border-border">
      {/* 사진, 이름, 가격이 들어올 자리 */}
    </li>
  );
}

export default function ProductLoadingPage() {
  return (
    <main className="mx-auto w-full max-w-5xl p-6">
      <h1 className="text-2xl font-bold">인기 상품</h1>
      <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductSkeleton key={product.id} />
        ))}
      </ul>
    </main>
  );
}
