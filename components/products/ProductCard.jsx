"use client";
import Link from "next/link";
import { Heart, Eye, Star } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/context/Store";
import { money, btn } from "@/lib/utils";
import ProductDetails from "./ProductDetails";
export default function ProductCard({ p }) {
  const s = useStore(),
    [quick, Q] = useState(false);
  return (
    <article className="group overflow-hidden rounded-xl border border-[#E5E7EB] bg-white">
      <div className="relative overflow-hidden">
        <Link href={"/products/" + p.id}>
          <img
            loading="lazy"
            src={p.images[0]}
            alt={p.name}
            className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>
        <span className="absolute left-3 top-3 rounded bg-white px-2 py-1 text-xs">
          {p.discount}% off
        </span>
        <button
          aria-label="Wishlist"
          onClick={() => s.wish(p)}
          className="absolute right-3 top-3 rounded-full bg-white p-2"
        >
          <Heart
            size={18}
            fill={s.wishlist.includes(p.id) ? "#C7A66A" : "none"}
          />
        </button>
        <button
          aria-label="Quick view"
          onClick={() => Q(true)}
          className="absolute bottom-3 right-3 rounded-full bg-white p-2"
        >
          <Eye size={18} />
        </button>
      </div>
      <div className="space-y-3 p-4">
        <Link href={"/products/" + p.id} className="font-serif text-lg">
          {p.name}
        </Link>
        <p className="flex items-center gap-1 text-xs">
          <Star size={14} fill="#C7A66A" />
          {p.rating} ({p.reviewCount})
        </p>
        <p className="font-semibold">
          {money(p.price)}{" "}
          <del className="text-xs font-normal text-slate-500">
            {money(p.originalPrice)}
          </del>
        </p>
        <button className={btn + " w-full text-sm"} onClick={() => s.add(p)}>
          Add to bag
        </button>
      </div>
      {quick && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4"
        >
          <div className="max-h-[90vh] w-full max-w-4xl overflow-auto rounded-xl bg-white p-5">
            <button onClick={() => Q(false)} className="float-right p-2">
              Close ×
            </button>
            <ProductDetails p={p} />
          </div>
        </div>
      )}
    </article>
  );
}
