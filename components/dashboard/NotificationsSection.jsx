"use client";
import { useStore } from "@/context/Store";
export default function NotificationsSection() {
  const s = useStore();
  return (
    <div className="rounded-xl bg-white p-6">
      <h1 className="font-serif text-3xl">Notifications</h1>
      {s.orders.map((o) => (
        <p key={o.id} className="border-b py-3">
          Demo order {o.id} placed successfully.
        </p>
      ))}
      {!s.orders.length && <p className="mt-4">You are all caught up.</p>}
    </div>
  );
}
