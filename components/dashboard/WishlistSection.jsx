"use client";
import { useStore } from "@/context/Store";
import products from "@/data/products";
import ProductCard from "@/components/products/ProductCard";
export default function WishlistSection() {
  const s = useStore();
  return (
    <>
      <h1 className="mb-5 font-serif text-3xl">Wishlist</h1>
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-3">
        {products
          .filter((p) => s.wishlist.includes(p.id))
          .map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
      </div>
      {!s.wishlist.length && <p>No saved designs yet.</p>}
    </>
  );
}
