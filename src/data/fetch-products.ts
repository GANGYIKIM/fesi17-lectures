import { products } from "./products";

export const lastPage = 5;

// 서버에서 여섯 개씩 받아 오는 흉내. 1초 걸림
export async function fetchProducts(page: number) {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return products.map((product) => ({
    ...product,
    id: page * 100 + product.id,
  }));
}
