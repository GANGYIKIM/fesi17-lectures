import MainTemplate from "@/components/templates/main-template";
import { products } from "@/data/products";

export default function HomePage() {
  return (
    <MainTemplate>
      <h1 className="text-2xl font-bold">인기 상품</h1>
      <ul className="mt-6 grid grid-cols-3 gap-4">
        {products.map((product) => (
          <li
            key={product.id}
            className="overflow-hidden rounded-xl border border-border"
          >
            <img
              src={product.image}
              alt={product.name}
              className="aspect-video w-full object-cover"
            />
            <div className="flex items-center justify-between p-4">
              <div>
                <p>{product.name}</p>
                <p className="font-bold">{product.price.toLocaleString()}원</p>
              </div>
              <button
                type="button"
                className="rounded-md border border-border px-4 py-2 hover:bg-muted"
              >
                담기
              </button>
            </div>
          </li>
        ))}
      </ul>
    </MainTemplate>
  );
}
