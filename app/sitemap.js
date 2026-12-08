import products from "@/data/products";
import categories from "@/data/categories";
export default function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL;
  if (!base) return [];
  return [
    "",
    "/about",
    "/contact",
    "/faq",
    "/reviews",
    "/policies",
    "/products",
    "/categories",
    ...products.map((p) => "/products/" + p.id),
    ...categories.map((c) => "/categories/" + c.slug),
  ].map((path) => ({ url: base.replace(/\/$/, "") + path }));
}
