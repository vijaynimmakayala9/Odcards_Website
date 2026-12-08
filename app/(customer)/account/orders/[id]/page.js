"use client";
import { useParams } from "next/navigation";
import { useStore } from "@/context/Store";
import { money } from "@/lib/utils";
export default function Page() {
  const { id } = useParams(),
    s = useStore(),
    o = s.orders.find((x) => x.id === id);
  return o ? (
    <div className="space-y-4 rounded-xl bg-white p-6">
      <h1 className="font-serif text-3xl">Order {id}</h1>
      <p>
        {o.status} · {o.date}
      </p>
      {o.items.map((i) => (
        <p key={i.key}>
          {i.p.name} × {i.qty} · {money(i.p.price * i.qty)}
        </p>
      ))}
      <p>Total: {money(o.total)}</p>
      <p>{o.address.address}</p>
    </div>
  ) : (
    <p>Order not found.</p>
  );
}
