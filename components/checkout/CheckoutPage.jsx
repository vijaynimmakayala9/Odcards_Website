"use client";
import { useState } from "react";
import Link from "next/link";
import { useStore } from "@/context/Store";
import AddressesSection from "@/components/dashboard/AddressesSection";
import CartSummary from "@/components/cart/CartSummary";
import { btn, wrap, money } from "@/lib/utils";
export default function CheckoutPage() {
  const s = useStore(),
    [step, S] = useState(0),
    [address, A] = useState(""),
    [method, M] = useState("Demo cash on delivery"),
    [order, O] = useState(null);
  const a = s.addresses.find((x) => x.id === address);
  function place() {
    if (!a || !s.cart.length) return;
    const o = {
      id: "OD-" + crypto.randomUUID().slice(0, 8).toUpperCase(),
      date: new Date().toLocaleDateString(),
      status: "Pending",
      items: s.cart,
      total: s.total,
      address: a,
      method,
    };
    s.patch({ orders: [o, ...s.orders], cart: [], coupon: "" });
    O(o);
    S(3);
  }
  return (
    <div className={wrap}>
      <h1 className="mb-6 font-serif text-4xl">Checkout</h1>
      <div className="mb-8 grid grid-cols-2 gap-2 md:grid-cols-4">
        {["Address", "Review", "Payment", "Confirmation"].map((x, i) => (
          <div
            key={x}
            className={
              "rounded p-3 text-center " +
              (i === step ? "bg-[#10243A] text-white" : "bg-white")
            }
          >
            {i + 1}. {x}
          </div>
        ))}
      </div>
      {order ? (
        <div className="space-y-4 rounded-xl bg-white p-8">
          <h2 className="font-serif text-3xl">Demo order confirmed</h2>
          <p>
            {order.id} · {money(order.total)}
          </p>
          <p>No real payment or print order was processed.</p>
          <Link href={"/account/orders/" + order.id} className={btn}>
            View order
          </Link>
        </div>
      ) : !s.cart.length ? (
        <Link href="/products">Your bag is empty. Shop now →</Link>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-5">
            {step === 0 && <AddressesSection select={address} onSelect={A} />}
            {step === 1 && (
              <div className="rounded-xl bg-white p-5">
                {s.cart.map((i) => (
                  <p key={i.key} className="border-b py-3">
                    {i.p.name} × {i.qty} · {money(i.p.price * i.qty)}
                    <small className="block">
                      {Object.values(i.options).join(" · ")}
                    </small>
                  </p>
                ))}
              </div>
            )}
            {step === 2 && (
              <div className="space-y-3 rounded-xl bg-white p-5">
                <h2 className="font-serif text-2xl">Simulated payment</h2>
                {["Demo cash on delivery", "Demo card", "Demo UPI"].map((x) => (
                  <label key={x} className="block">
                    <input
                      type="radio"
                      checked={method === x}
                      onChange={() => M(x)}
                    />{" "}
                    {x}
                  </label>
                ))}
                <p>No payment details are collected.</p>
              </div>
            )}
            <div className="flex gap-3">
              {step > 0 && (
                <button className={btn} onClick={() => S(step - 1)}>
                  Back
                </button>
              )}
              <button
                className={btn}
                disabled={!a}
                onClick={() => (step === 2 ? place() : S(step + 1))}
              >
                {step === 2 ? "Place demo order" : "Continue"}
              </button>
            </div>
          </div>
          <CartSummary />
        </div>
      )}
    </div>
  );
}
