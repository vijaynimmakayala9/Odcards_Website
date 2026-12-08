"use client";
import { useState } from "react";
import products from "@/data/products";
import categories from "@/data/categories";
import ProductCard from "./ProductCard";
import { field, btn, wrap } from "@/lib/utils";
export default function ProductListing({
  category = "",
  initialQuery = "",
  newOnly = false,
}) {
  const [q, Q] = useState(initialQuery),
    [cat, C] = useState(category),
    [price, P] = useState(2000),
    [material, M] = useState(""),
    [size, S] = useState(""),
    [paper, B] = useState(""),
    [print, T] = useState(""),
    [stock, A] = useState(false),
    [fresh, F] = useState(newOnly),
    [sort, O] = useState(""),
    [pg, G] = useState(1),
    [list, L] = useState(false);
  const results = products
    .filter(
      (p) =>
        (!cat || p.category === cat) &&
        p.name.toLowerCase().includes(q.toLowerCase()) &&
        p.price <= price &&
        (!material || p.material === material) &&
        (!size || p.availableSizes.includes(size)) &&
        (!paper || p.specifications["Paper quality"] === paper) &&
        (!print || p.printingType === print) &&
        (!stock || p.stock > 0) &&
        (!fresh || p.newArrival),
    )
    .sort((a, b) =>
      sort === "low"
        ? a.price - b.price
        : sort === "high"
          ? b.price - a.price
          : sort === "popular"
            ? b.reviewCount - a.reviewCount
            : 0,
    );
  const select = (label, value, set, opts) => (
    <label className="block text-sm">
      {label}
      <select
        className={field}
        value={value}
        onChange={(e) => {
          set(e.target.value);
          G(1);
        }}
      >
        <option value="">All</option>
        {opts.map((x) => (
          <option key={x}>{x}</option>
        ))}
      </select>
    </label>
  );
  return (
    <div className={wrap}>
      <p className="text-sm text-slate-500">Home / Shop</p>
      <h1 className="my-5 font-serif text-4xl">
        {categories.find((c) => c.slug === category)?.name ||
          "Shop all collections"}
      </h1>
      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <aside className="space-y-4 rounded-xl bg-white p-5">
          <h2 className="font-semibold">Refine your search</h2>
          <label className="block">
            Search
            <input
              className={field}
              value={q}
              onChange={(e) => {
                Q(e.target.value);
                G(1);
              }}
            />
          </label>
          {!category && (
            <select
              aria-label="Category"
              className={field}
              value={cat}
              onChange={(e) => {
                C(e.target.value);
                G(1);
              }}
            >
              <option value="">All categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          )}
          <label>
            Maximum price ₹{price}
            <input
              className="w-full"
              type="range"
              min="100"
              max="2000"
              value={price}
              onChange={(e) => {
                P(+e.target.value);
                G(1);
              }}
            />
          </label>
          {select("Material", material, M, [
            ...new Set(products.map((p) => p.material)),
          ])}
          {select("Size", size, S, ["Standard", "Large"])}
          {select("Paper quality", paper, B, ["Standard", "Premium", "Luxury"])}
          {select("Printing", print, T, ["Digital", "Offset"])}
          <label className="block">
            <input
              type="checkbox"
              checked={stock}
              onChange={(e) => {
                A(e.target.checked);
                G(1);
              }}
            />{" "}
            In stock
          </label>
          <label className="block">
            <input
              type="checkbox"
              checked={fresh}
              onChange={(e) => {
                F(e.target.checked);
                G(1);
              }}
            />{" "}
            New arrivals
          </label>
        </aside>
        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p>{results.length} products</p>
            <button
              className="rounded border px-3 py-2"
              onClick={() => L(!list)}
            >
              {list ? "Grid" : "List"} view
            </button>
            <select
              aria-label="Sort"
              className="rounded border bg-white p-2"
              value={sort}
              onChange={(e) => {
                O(e.target.value);
                G(1);
              }}
            >
              <option value="">Recommended</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
              <option value="popular">Popularity</option>
            </select>
          </div>
          <div
            className={
              list
                ? "grid gap-4 sm:grid-cols-2"
                : "grid grid-cols-2 gap-3 xl:grid-cols-3"
            }
          >
            {results.slice((pg - 1) * 9, pg * 9).map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
          {!results.length && (
            <p className="rounded bg-white p-8">
              No matching products. Try changing your filters.
            </p>
          )}
          <div className="mt-6 flex flex-wrap gap-2">
            {Array.from({ length: Math.ceil(results.length / 9) }, (_, i) => (
              <button
                key={i}
                className={btn + (pg === i + 1 ? " ring-2 ring-[#C7A66A]" : "")}
                onClick={() => G(i + 1)}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
