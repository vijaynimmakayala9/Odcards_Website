"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import users from "@/data/users";
import addresses from "@/data/addresses";
import coupons from "@/data/coupons";
const C = createContext(null);
export const useStore = () => useContext(C);
export function StoreProvider({ children }) {
  const [state, S] = useState({
    user: null,
    users,
    accounts: {},
    cart: [],
    wishlist: [],
    orders: [],
    addresses,
    coupon: "",
    saved: [],
  });
  const [ready, R] = useState(false);
  const [toast, T] = useState("");
  const router = useRouter();
  useEffect(() => {
    try {
      const v = localStorage.getItem("od-store-v1");
      if (v) S(JSON.parse(v));
    } catch {}
    R(true);
  }, []);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem("od-store-v1", JSON.stringify(state));
      } catch {}
  }, [state, ready]);
  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => T(""), 3000);
      return () => clearTimeout(t);
    }
  }, [toast]);
  const patch = (x) =>
    S((s) => {
      const delta = typeof x === "function" ? x(s) : x;
      const next = { ...s, ...delta };
      if ("user" in delta && delta.user?.email !== s.user?.email) {
        const keys = [
          "cart",
          "wishlist",
          "orders",
          "addresses",
          "coupon",
          "saved",
          "marketing",
        ];
        const accounts = { ...s.accounts };
        if (s.user)
          accounts[s.user.email] = Object.fromEntries(
            keys.map((k) => [k, s[k]]),
          );
        const defaults = {
          cart: [],
          wishlist: [],
          orders: [],
          addresses: delta.user?.email === "demo@odcards.test" ? addresses : [],
          coupon: "",
          saved: [],
          marketing: false,
        };
        return {
          ...next,
          ...defaults,
          ...(accounts[delta.user?.email] || {}),
          accounts,
        };
      }
      return next;
    });
  const guard = (path) => {
    if (!state.user) {
      router.push("/login?next=" + encodeURIComponent(path));
      return false;
    }
    return true;
  };
  const add = (p, qty = 1, options = {}) => {
    if (!guard("/products/" + p.id)) return false;
    const key = JSON.stringify([p.id, options]);
    patch((s) => ({
      cart: s.cart.some((i) => i.key === key)
        ? s.cart.map((i) =>
            i.key === key ? { ...i, qty: Math.min(p.stock, i.qty + qty) } : i,
          )
        : [...s.cart, { key, p, qty, options }],
    }));
    T("Added to your bag");
    return true;
  };
  const wish = (p) => {
    if (!guard("/products/" + p.id)) return;
    patch((s) => ({
      wishlist: s.wishlist.includes(p.id)
        ? s.wishlist.filter((x) => x !== p.id)
        : [...s.wishlist, p.id],
    }));
  };
  const subtotal = state.cart.reduce((a, i) => a + i.p.price * i.qty, 0),
    discount = Math.round((subtotal * (coupons[state.coupon] || 0)) / 100),
    shipping = subtotal && subtotal < 999 ? 80 : 0,
    total = subtotal - discount + shipping;
  return (
    <C.Provider
      value={{
        ...state,
        ready,
        patch,
        guard,
        add,
        wish,
        toast: T,
        subtotal,
        discount,
        shipping,
        total,
      }}
    >
      {children}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 rounded-lg bg-[#10243A] p-4 text-white shadow-xl"
        >
          {toast}
        </div>
      )}
    </C.Provider>
  );
}
