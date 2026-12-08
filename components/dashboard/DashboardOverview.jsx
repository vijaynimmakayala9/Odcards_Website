"use client";
import { useStore } from "@/context/Store";
import OrdersSection from "./OrdersSection";
export default function DashboardOverview() {
  const s = useStore();
  return (
    <>
      <h1 className="mb-6 font-serif text-4xl">Account overview</h1>
      <div className="mb-8 grid grid-cols-2 gap-3 xl:grid-cols-4">
        {["Total", "Pending", "Completed", "Cancelled"].map((x) => (
          <div key={x} className="rounded-xl bg-white p-5">
            <p>{x} orders</p>
            <strong className="font-serif text-4xl">
              {x === "Total"
                ? s.orders.length
                : s.orders.filter((o) => o.status === x).length}
            </strong>
          </div>
        ))}
      </div>
      <OrdersSection />
    </>
  );
}
