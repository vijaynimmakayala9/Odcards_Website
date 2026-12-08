"use client";
import Link from "next/link";
import { useStore } from "@/context/Store";
import { money, btn, field, wrap } from "@/lib/utils";
import coupons from "@/data/coupons";
import CartSummary from "./CartSummary";
export default function CartPage() {
  const s = useStore();
  return (
    <div className={wrap}>
      <h1 className="mb-8 font-serif text-4xl">Your shopping bag</h1>
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-4">
          {s.cart.map((i) => (
            <article
              key={i.key}
              className="flex flex-wrap gap-4 rounded-xl bg-white p-4"
            >
              <img
                src={i.p.images[0]}
                alt={i.p.name}
                className="h-24 w-24 rounded object-cover"
              />
              <div className="min-w-0 flex-1">
                <h2 className="font-serif text-xl">{i.p.name}</h2>
                <p>{money(i.p.price)}</p>
                <p className="break-words text-xs">
                  {Object.values(i.options).filter(Boolean).join(" · ")}
                </p>
                <input
                  aria-label="Quantity"
                  type="number"
                  min="1"
                  max={i.p.stock}
                  value={i.qty}
                  className="my-2 w-20 rounded border p-2"
                  onChange={(e) =>
                    s.patch({
                      cart: s.cart.map((x) =>
                        x.key === i.key
                          ? {
                              ...x,
                              qty: Math.max(
                                1,
                                Math.min(i.p.stock, +e.target.value),
                              ),
                            }
                          : x,
                      ),
                    })
                  }
                />
                <div className="flex gap-3 text-sm underline">
                  <button
                    onClick={() =>
                      s.patch({ cart: s.cart.filter((x) => x.key !== i.key) })
                    }
                  >
                    Remove
                  </button>
                  <button
                    onClick={() =>
                      s.patch({
                        cart: s.cart.filter((x) => x.key !== i.key),
                        saved: [...s.saved, i],
                      })
                    }
                  >
                    Save for later
                  </button>
                </div>
              </div>
            </article>
          ))}
          {!s.cart.length && <p>Your bag is empty.</p>}
          <Link href="/products" className="underline">
            Continue shopping
          </Link>
          {s.saved.map((i) => (
            <div key={i.key} className="rounded bg-white p-4">
              Saved: {i.p.name}{" "}
              <button
                className="underline"
                onClick={() => {
                  s.add(i.p, i.qty, i.options);
                  s.patch({ saved: s.saved.filter((x) => x.key !== i.key) });
                }}
              >
                Move to cart
              </button>
            </div>
          ))}
        </div>
        <div className="space-y-4">
          <CartSummary />
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              const c = new FormData(e.currentTarget)
                .get("coupon")
                .toUpperCase();
              if (coupons[c]) {
                s.patch({ coupon: c });
                s.toast("Coupon applied");
              } else s.toast("Invalid coupon");
            }}
          >
            <input
              name="coupon"
              placeholder="OD10"
              aria-label="Coupon"
              className={field}
            />
            <button className={btn}>Apply</button>
          </form>
          {s.coupon && (
            <button
              onClick={() => s.patch({ coupon: "" })}
              className="underline"
            >
              Remove {s.coupon}
            </button>
          )}
          {!!s.cart.length && (
            <Link href="/checkout" className={btn + " w-full"}>
              Proceed to checkout
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
