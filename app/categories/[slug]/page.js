import ProductListing from "@/components/products/ProductListing";
import categories from "@/data/categories";
import { notFound } from "next/navigation";
export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  return {
    title: categories.find((c) => c.slug === slug)?.name || "Collection",
  };
}
export default async function Page({ params }) {
  const { slug } = await params;
  if (!categories.some((c) => c.slug === slug)) notFound();
  return <ProductListing category={slug} />;
}
