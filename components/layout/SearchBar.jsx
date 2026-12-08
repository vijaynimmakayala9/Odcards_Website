"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X, ArrowUpRight } from "lucide-react";
import products from "@/data/products";
export default function SearchBar() {
  const [q, Q] = useState(""),
    [active, A] = useState(false);
  const router = useRouter();
  const term = q.trim().toLowerCase();
  const results = term
    ? products
        .filter((p) =>
          `${p.name} ${p.category} ${p.description}`
            .toLowerCase()
            .includes(term),
        )
        .slice(0, 5)
    : [];
  const close = () => {
    A(false);
    Q("");
  };
  return (
    <form
      role="search"
      className="relative order-last w-full lg:order-none lg:flex-1"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) A(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") A(false);
      }}
      onSubmit={(e) => {
        e.preventDefault();
        router.push("/products?q=" + encodeURIComponent(q.trim()));
        close();
      }}
    >
      <div className="flex items-center gap-3 rounded-full border border-[#E5E7EB] bg-[#F7F5F0]/70 py-1 pl-4 pr-1 focus-within:border-[#C7A66A] focus-within:bg-white">
        <Search size={19} className="shrink-0 text-[#78838C]" />
        <input
          aria-label="Search products"
          value={q}
          onFocus={() => A(true)}
          onChange={(e) => {
            Q(e.target.value);
            A(true);
          }}
          placeholder="Search cards, invitations and prints…"
          className="min-w-0 flex-1 bg-transparent py-2 text-sm outline-none placeholder:text-[#78838C]"
        />
        {q && (
          <button type="button" aria-label="Clear search" onClick={() => Q("")}>
            <X size={16} />
          </button>
        )}
        <button className="rounded-full bg-[#10243A] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#244B67]">
          Search
        </button>
      </div>
      {active && term && (
        <div className="absolute left-0 right-0 top-full z-30 mt-2 rounded-2xl border border-[#E5E7EB] bg-white p-3 shadow-xl">
          <p className="px-2 py-2 text-[10px] font-semibold uppercase tracking-widest text-[#78838C]">
            Product suggestions
          </p>
          {results.length ? (
            results.map((p) => (
              <Link
                key={p.id}
                href={"/products/" + p.id}
                onClick={close}
                className="flex items-center gap-3 rounded-xl p-2 hover:bg-[#F7F5F0]"
              >
                <img
                  src={p.images[0]}
                  alt=""
                  className="h-12 w-14 rounded-lg object-cover"
                />
                <span className="min-w-0 flex-1 text-sm font-medium">
                  {p.name}
                  <span className="block text-xs text-[#78838C]">
                    ₹{p.price}
                  </span>
                </span>
                <ArrowUpRight size={15} />
              </Link>
            ))
          ) : (
            <p className="p-3 text-sm text-[#78838C]">No matching products.</p>
          )}
          <button className="mt-2 w-full border-t border-[#E5E7EB] pt-3 text-sm font-semibold text-[#244B67]">
            View all search results
          </button>
        </div>
      )}
    </form>
  );
}
