import products from "@/data/products";
import ProductDetails from "@/components/products/ProductDetails";
import ProductCard from "@/components/products/ProductCard";
import { notFound } from "next/navigation";
export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}
export async function generateMetadata({ params }) {
  const { id } = await params;
  const p = products.find((p) => p.id === id);
  return { title: p?.name, description: p?.description };
}
export default async function Page({ params }) {
  const { id } = await params;
  const p = products.find((p) => p.id === id);
  if (!p) notFound();
  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <ProductDetails p={p} />
      <h2 className="my-8 font-serif text-3xl">Related designs</h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {products
          .filter((x) => x.category === p.category && x.id !== id)
          .map((x) => (
            <ProductCard key={x.id} p={x} />
          ))}
      </div>
    </div>
  );
}
