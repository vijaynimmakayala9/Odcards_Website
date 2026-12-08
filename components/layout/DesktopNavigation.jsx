"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ChevronDown,
  ArrowUpRight,
  LayoutGrid,
} from "lucide-react";

import navigation from "@/data/navigation";
import categories from "@/data/categories";

export default function DesktopNavigation({ pathname }) {
  const [open, setOpen] = useState(false);

  const isCategoryActive = pathname?.startsWith("/categories");

  return (
    <nav
      aria-label="Main navigation"
      className="relative hidden border-t border-[#E5E7EB] lg:block"
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-8">
        {navigation.map(([name, href]) =>
          name === "Categories" ? (
            <div
              key={href}
              onMouseEnter={() => setOpen(true)}
              onMouseLeave={() => setOpen(false)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                  setOpen(false);
                }
              }}
            >
              {/* Categories Button */}
              <button
                type="button"
                aria-expanded={open}
                aria-controls="category-mega-menu"
                onClick={() => setOpen((prev) => !prev)}
                className={`relative flex items-center gap-2 whitespace-nowrap bg-transparent py-4 text-sm font-medium transition-colors duration-300 hover:text-[#94723e] ${
                  open || isCategoryActive
                    ? "text-[#94723e]"
                    : "text-[#10243A]"
                } ${
                  isCategoryActive
                    ? "after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#C7A66A]"
                    : ""
                }`}
              >
                <LayoutGrid size={17} strokeWidth={1.8} />

                Categories

                <ChevronDown
                  size={15}
                  strokeWidth={1.8}
                  className={`transition-transform duration-300 ${
                    open ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Categories Mega Menu */}
              {open && (
                <div
                  id="category-mega-menu"
                  className="absolute left-1/2 top-full z-50 w-[min(1120px,95vw)] -translate-x-1/2 rounded-b-2xl border border-[#E5E7EB] bg-white p-6 shadow-xl"
                >
                  {/* Mega Menu Header */}
                  <div className="mb-5 flex items-center justify-between border-b border-[#E5E7EB] pb-4">
                    <div>
                      <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#78838C]">
                        Find your perfect print
                      </p>

                      <h2 className="font-serif text-2xl text-[#10243A]">
                        Explore Collections
                      </h2>
                    </div>

                    <Link
                      href="/categories"
                      onClick={() => setOpen(false)}
                      className="group flex items-center gap-2 text-sm font-semibold text-[#244B67] transition-colors hover:text-[#94723e]"
                    >
                      All Categories

                      <ArrowUpRight
                        size={16}
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>

                  {/* Categories Grid */}
                  <div className="grid grid-cols-3 gap-3">
                    {categories.map((category) => (
                      <Link
                        key={category.id}
                        href={`/categories/${category.slug}`}
                        onClick={() => setOpen(false)}
                        className="group flex items-center gap-3 rounded-xl border border-[#E5E7EB] bg-transparent p-2.5 transition-all duration-300 hover:border-[#C7A66A]"
                      >
                        {/* Category Image */}
                        <div className="h-16 w-20 shrink-0 overflow-hidden rounded-lg">
                          <img
                            src={category.image}
                            alt={category.name}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                        </div>

                        {/* Category Information */}
                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-semibold text-[#10243A] transition-colors duration-300 group-hover:text-[#94723e]">
                            {category.name}
                          </h3>

                          <p className="mt-1 text-xs font-normal text-[#78838C]">
                            {category.productCount} designs
                          </p>
                        </div>

                        <ArrowUpRight
                          size={15}
                          className="shrink-0 text-[#C7A66A] opacity-0 transition-all duration-300 group-hover:opacity-100"
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Regular Navigation Links */
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={`relative whitespace-nowrap bg-transparent py-4 text-sm font-medium transition-colors duration-300 hover:text-[#94723e] ${
                pathname === href
                  ? "text-[#94723e] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#C7A66A]"
                  : "text-[#10243A]"
              }`}
            >
              {name}
            </Link>
          ),
        )}
      </div>
    </nav>
  );
}