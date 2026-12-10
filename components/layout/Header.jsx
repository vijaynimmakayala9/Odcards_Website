"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, Heart, ShoppingBag, UserRound, ChevronDown } from "lucide-react";
import { useStore } from "@/context/Store";
import AnnouncementBar from "./AnnouncementBar";
import SearchBar from "./SearchBar";
import DesktopNavigation from "./DesktopNavigation";
import MobileNavigation from "./MobileNavigation";
export default function Header() {
  const s = useStore(),
    pathname = usePathname();
  const [open, setOpen] = useState(false),
    [account, setAccount] = useState(false);
  useEffect(() => {
    setOpen(false);
    setAccount(false);
  }, [pathname]);
  useEffect(() => {
    const close = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        setAccount(false);
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  const count = s.cart.reduce((a, i) => a + i.qty, 0);
  const iconClass =
    "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#10243A] transition hover:bg-[#F7F5F0] focus-visible:outline-2 focus-visible:outline-[#C7A66A]";
  return (
    <header className="sticky top-0 z-40 bg-white shadow-[0_5px_25px_-15px_#10243A40]">
      <AnnouncementBar />
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-3 gap-y-3 px-4 py-3 sm:px-8 lg:flex-nowrap lg:gap-10 lg:py-5">
        <button
          className={iconClass + " lg:hidden"}
          aria-label="Open navigation"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <Menu size={23} />
        </button>
        <Link href="/" className="mr-auto shrink-0" aria-label="OD Cards home">
          <img
            src="/logo.png"
            alt="OD Cards"
            width="166"
            height="40"
            className="h-auto w-28 sm:w-40"
          />
          <span className="mt-1 hidden text-[9px] font-medium uppercase tracking-[0.24em] text-[#78838C] lg:block">
            Crafted to impress
          </span>
        </Link>
        <SearchBar />
        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          <div className="relative">
            <button
              className="flex items-center gap-2 rounded-full p-2 text-[#10243A] hover:bg-[#F7F5F0]"
              aria-label="Account menu"
              aria-expanded={account}
              onClick={() => setAccount(!account)}
            >
              <UserRound size={21} />
              <span className="hidden text-left xl:block">
                <span className="block text-[10px] text-[#78838C]">
                  Welcome
                </span>
                <span className="block max-w-24 truncate text-xs font-semibold">
                  {s.user?.name || "My account"}
                </span>
              </span>
              <ChevronDown size={13} className="hidden xl:block" />
            </button>
            {account && (
              <>
                <button
                  className="fixed inset-0 z-10 cursor-default"
                  aria-label="Close account menu"
                  onClick={() => setAccount(false)}
                />
                <div className="absolute right-0 top-full z-20 mt-2 w-48 rounded-xl border border-[#E5E7EB] bg-white p-2 shadow-xl">
                  {(s.user
                    ? [
                        ["My account", "/account"],
                        ["My orders", "/account/orders"],
                        ["Settings", "/account/settings"],
                      ]
                    : [
                        ["Sign in", "/login"],
                        ["Create account", "/register"],
                      ]
                  ).map(([label, url]) => (
                    <Link
                      key={url}
                      href={url}
                      onClick={() => setAccount(false)}
                      className="block rounded-lg px-3 py-2 text-sm hover:bg-[#F7F5F0]"
                    >
                      {label}
                    </Link>
                  ))}
                  {s.user && (
                    <button
                      className="w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-[#F7F5F0]"
                      onClick={() => {
                        s.patch({ user: null });
                        setAccount(false);
                      }}
                    >
                      Sign out
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
          <Link
            href="/account/wishlist"
            aria-label={`Wishlist, ${s.wishlist.length} items`}
            className={iconClass}
          >
            <Heart size={21} />
            {s.wishlist.length > 0 && <Count n={s.wishlist.length} />}
          </Link>
          <span className="hidden h-7 w-px bg-[#E5E7EB] sm:block" />
          <Link
            href="/cart"
            aria-label={`Shopping bag, ${count} items`}
            className={iconClass + " bg-[#F7F5F0]"}
          >
            <ShoppingBag size={21} />
            <Count n={count} />
          </Link>
        </div>
      </div>
      
      <DesktopNavigation pathname={pathname} />

      {open && (
        <MobileNavigation close={() => setOpen(false)} pathname={pathname} />
      )}
    </header>
  );
}
function Count({ n }) {
  return (
    <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-[#C7A66A] px-1 text-[10px] font-bold text-[#10243A]">
      {n > 99 ? "99+" : n}
    </span>
  );
}
