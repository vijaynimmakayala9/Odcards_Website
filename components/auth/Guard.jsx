"use client";
import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useStore } from "@/context/Store";
export default function Guard({ children }) {
  const s = useStore(),
    r = useRouter(),
    p = usePathname();
  useEffect(() => {
    if (s.ready && !s.user) r.replace("/login?next=" + encodeURIComponent(p));
  }, [s.ready, s.user, r, p]);
  return s.ready && s.user ? (
    children
  ) : (
    <p className="p-12 text-center">Checking demo session…</p>
  );
}
