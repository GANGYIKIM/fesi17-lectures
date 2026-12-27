import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";

export function generateStaticParams() {
  return products.map((product) => ({ id: String(product.id) }));
}

export default async function PhotoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products.find((product) => String(product.id) === id);
  if (!product) notFound();

  return (
    <main className="mx-auto w-full max-w-md p-10">
      <img
        src={product.image}
        alt={product.name}
        className="aspect-square w-full rounded-xl object-cover"
      />
      <h1 className="mt-4 text-2xl font-bold">{product.name}</h1>
      <Link
        href="/gallery"
        className="mt-2 inline-block text-brand underline"
      >
        목록으로
      </Link>
    </main>
  );
}
