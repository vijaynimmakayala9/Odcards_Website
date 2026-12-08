"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { X, ChevronRight } from "lucide-react";
import navigation from "@/data/navigation";
import categories from "@/data/categories";
export default function MobileNavigation({ close, pathname }) {
  const ref = useRef(null);
  useEffect(() => {
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    ref.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, []);
  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <button
        tabIndex={-1}
        aria-label="Close navigation"
        className="absolute inset-0 bg-[#10243A]/60 backdrop-blur-sm"
        onClick={close}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className="relative flex h-dvh w-[min(88vw,360px)] flex-col bg-white shadow-2xl"
        onKeyDown={(e) => {
          if (e.key === "Tab") {
            const nodes = [
              ...e.currentTarget.querySelectorAll("a[href],button,summary"),
            ].filter((n) => n.getClientRects().length);
            if (e.shiftKey && document.activeElement === nodes[0]) {
              e.preventDefault();
              nodes.at(-1)?.focus();
            } else if (!e.shiftKey && document.activeElement === nodes.at(-1)) {
              e.preventDefault();
              nodes[0]?.focus();
            }
          }
        }}
      >
        <div className="flex items-center justify-between border-b border-[#E5E7EB] p-5">
          <img src="/logo.png" alt="OD Cards" className="w-36" />
          <button
            ref={ref}
            onClick={close}
            aria-label="Close menu"
            className="rounded-full bg-[#F7F5F0] p-2"
          >
            <X />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto p-4">
          {navigation.map(([n, h]) =>
            n === "Categories" ? (
              <details key={h} className="border-b border-[#E5E7EB] py-3">
                <summary className="cursor-pointer px-3 font-semibold">
                  Categories
                </summary>
                <Link href={h} onClick={close} className="block p-3 text-sm">
                  All categories
                </Link>
                {categories.map((c) => (
                  <Link
                    key={c.id}
                    href={"/categories/" + c.slug}
                    onClick={close}
                    className="flex items-center gap-3 p-2 text-sm"
                  >
                    <img
                      src={c.image}
                      alt=""
                      className="h-10 w-12 rounded object-cover"
                    />
                    {c.name}
                  </Link>
                ))}
              </details>
            ) : (
              <Link
                key={h}
                href={h}
                onClick={close}
                className={`flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium ${pathname === h ? "bg-[#F7F5F0] text-[#94723e]" : "text-[#10243A]"}`}
              >
                {n}
                <ChevronRight size={16} />
              </Link>
            ),
          )}
        </nav>
        <div className="bg-[#10243A] p-5 text-xs tracking-wide text-white">
          Premium cards. Thoughtful printing.
        </div>
      </aside>
    </div>
  );
}
