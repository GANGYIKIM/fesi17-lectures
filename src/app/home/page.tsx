import ProductCard from "@/components/molecules/product-card";
import MainTemplate from "@/components/templates/main-template";
import { products } from "@/data/products";

// 반복 사용되는 값들을 분리하기 (예상으로)
// 지금 페이지에서는
// atoms/Button, atoms/Input
// 원하시면 다른 기준으로 더 분리해도 좋습니다.
export default function HomePage() {
  return (
    <MainTemplate>
      <h1 className="text-2xl font-bold">인기 상품</h1>
      <ul className="mt-6 grid grid-cols-3 gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </ul>
    </MainTemplate>
  );
}
