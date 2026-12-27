import Link from "next/link";
import { products } from "@/data/products";

export default function GalleryPage() {
  return (
    <main className="mx-auto grid w-full max-w-md grid-cols-3 gap-4 p-10">
      {products.map((product) => (
        <Link key={product.id} href={`/gallery/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="aspect-square w-full rounded-xl object-cover"
          />
        </Link>
      ))}
    </main>
  );
}
