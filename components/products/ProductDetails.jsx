"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/context/Store";
import { money, btn, field } from "@/lib/utils";
export default function ProductDetails({ p }) {
  const s = useStore(),
    router = useRouter(),
    [img, I] = useState(0),
    [zoom, Z] = useState(false),
    [qty, Q] = useState(1),
    [size, S] = useState(p.availableSizes[0]),
    [finish, F] = useState(p.specifications.Finish),
    [art, A] = useState(""),
    [note, N] = useState("");
  const options = { size, finish, artwork: art, note };
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div>
        <button
          className="w-full overflow-hidden rounded-xl"
          onClick={() => Z(!zoom)}
          aria-label="Zoom image"
        >
          <img
            src={p.images[img]}
            alt={p.name}
            className={
              "aspect-square w-full object-cover transition " +
              (zoom ? "scale-150" : "")
            }
          />
        </button>
        <div className="mt-3 flex gap-2">
          {p.images.map((x, i) => (
            <button key={i} onClick={() => I(i)}>
              <img
                src={x}
                alt={"View " + (i + 1)}
                className="h-16 w-20 rounded object-cover"
              />
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-4">
        <p className="text-xs uppercase tracking-widest text-[#94723e]">
          Premium printing
        </p>
        <h1 className="font-serif text-4xl">{p.name}</h1>
        <p>
          ★ {p.rating} · {p.reviewCount} demo reviews
        </p>
        <p className="text-2xl font-semibold">
          {money(p.price)}{" "}
          <del className="text-base text-slate-500">
            {money(p.originalPrice)}
          </del>
        </p>
        <p>{p.description}</p>
        <label className="block">
          Size
          <select
            className={field}
            value={size}
            onChange={(e) => S(e.target.value)}
          >
            {p.availableSizes.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label className="block">
          Finish
          <select
            className={field}
            value={finish}
            onChange={(e) => F(e.target.value)}
          >
            {["Matte", "Gloss", "Textured"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label className="block">
          Artwork (local filename only)
          <input
            type="file"
            accept="image/*,.pdf"
            className={field}
            onChange={(e) => A(e.target.files[0]?.name || "")}
          />
        </label>
        <label className="block">
          Printing instructions
          <textarea
            className={field}
            value={note}
            onChange={(e) => N(e.target.value)}
          />
        </label>
        <label className="block">
          Quantity
          <input
            className={field}
            type="number"
            min="1"
            max={p.stock}
            value={qty}
            onChange={(e) =>
              Q(Math.max(1, Math.min(p.stock, Number(e.target.value))))
            }
          />
        </label>
        <div className="flex flex-wrap gap-2">
          <button className={btn} onClick={() => s.add(p, qty, options)}>
            Add to cart · {money(qty * p.price)}
          </button>
          <button
            className={btn}
            onClick={() => {
              if (s.add(p, qty, options)) router.push("/checkout");
            }}
          >
            Buy now
          </button>
          <button className="rounded border px-4" onClick={() => s.wish(p)}>
            ♡ Wishlist
          </button>
        </div>
        <p className="text-sm">
          Material: {p.material} · {p.printingType} ·{" "}
          {p.specifications["Paper quality"]}
        </p>
        <p className="text-sm text-slate-500">
          Demo delivery estimate: 5–7 working days.
        </p>
      </div>
    </div>
  );
}
