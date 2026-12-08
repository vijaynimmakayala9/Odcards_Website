"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useStore } from "@/context/Store";
export default function DashboardLayout({ children }) {
  const s = useStore(),
    p = usePathname(),
    r = useRouter();
  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 lg:grid-cols-[230px_1fr]">
      <aside className="rounded-xl bg-[#10243A] p-5 text-white">
        <h2 className="mb-4 font-serif text-xl">My account</h2>
        <nav className="flex flex-wrap gap-2 lg:flex-col">
          {[
            ["Overview", ""],
            ["Profile", "profile"],
            ["Orders", "orders"],
            ["Addresses", "addresses"],
            ["Wishlist", "wishlist"],
            ["Notifications", "notifications"],
            ["Settings", "settings"],
          ].map(([n, x]) => {
            const h = "/account" + (x ? "/" + x : "");
            return (
              <Link
                key={h}
                href={h}
                className={
                  "rounded px-3 py-2 " +
                  (p === h
                    ? "bg-[#C7A66A] text-[#10243A]"
                    : "hover:bg-white/10")
                }
              >
                {n}
              </Link>
            );
          })}
          <button
            className="text-left p-3"
            onClick={() => {
              s.patch({ user: null });
              r.push("/");
            }}
          >
            Logout
          </button>
        </nav>
      </aside>
      <div className="min-w-0">
        <p className="mb-4 text-sm text-slate-500">Welcome, {s.user?.name}</p>
        {children}
      </div>
    </div>
  );
}
