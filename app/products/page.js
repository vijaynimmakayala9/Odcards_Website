import ProductListing from "@/components/products/ProductListing";
export const metadata = { title: "Shop" };
export default async function Page({ searchParams }) {
  const q = await searchParams;
  return <ProductListing initialQuery={q.q || ""} newOnly={q.new === "1"} />;
}
