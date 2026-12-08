"use client";
import Link from "next/link";
import { useStore } from "@/context/Store";
import { money } from "@/lib/utils";
export default function OrdersSection() {
  const s = useStore();
  return (
    <div className="space-y-3">
      <h2 className="font-serif text-3xl">My orders</h2>
      {s.orders.length ? (
        s.orders.map((o) => (
          <Link
            key={o.id}
            href={"/account/orders/" + o.id}
            className="flex flex-wrap justify-between gap-3 rounded-xl bg-white p-5"
          >
            <strong>{o.id}</strong>
            <span>{o.status}</span>
            <span>{money(o.total)}</span>
          </Link>
        ))
      ) : (
        <p className="rounded bg-white p-6">
          No orders yet.{" "}
          <Link href="/products" className="underline">
            Explore the shop
          </Link>
        </p>
      )}
    </div>
  );
}
