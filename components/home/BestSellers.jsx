import Section from "@/components/common/Section";
import ProductCard from "@/components/products/ProductCard";
import products from "@/data/products";
import Link from "next/link";
export default function BestSellers() {
  return (
    <Section title="Loved by our customers">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-6">
        {products
          .filter((p) => p.bestseller)
          .slice(0, 4)
          .map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
      </div>
      <Link href="/products" className="mt-6 inline-block underline">
        View all designs →
      </Link>
    </Section>
  );
}
