"use client";
import { useStore } from "@/context/Store";
import Link from "next/link";
export default function AccountSettings() {
  const s = useStore();
  return (
    <div className="space-y-4 rounded-xl bg-white p-6">
      <h1 className="font-serif text-3xl">Settings</h1>
      <label className="block">
        <input
          type="checkbox"
          checked={!!s.marketing}
          onChange={(e) => s.patch({ marketing: e.target.checked })}
        />{" "}
        Receive demo marketing updates
      </label>
      <Link className="underline" href="/reset-password">
        Change demo password
      </Link>
    </div>
  );
}
