"use client";
import { useStore } from "@/context/Store";
import { money } from "@/lib/utils";
export default function CartSummary() {
  const s = useStore();
  return (
    <div className="space-y-3 rounded-xl bg-white p-5">
      <h2 className="font-serif text-2xl">Order summary</h2>
      {[
        ["Subtotal", s.subtotal],
        ["Discount", -s.discount],
        ["Shipping", s.shipping],
        ["Total", s.total],
      ].map(([n, v]) => (
        <div
          key={n}
          className="flex justify-between border-b border-slate-100 py-2"
        >
          <span>{n}</span>
          <strong>{money(v)}</strong>
        </div>
      ))}
    </div>
  );
}
