"use client";
import { useStore } from "@/context/Store";
export default function Newsletter() {
  const s = useStore();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        s.toast("Demo subscription saved");
        e.target.reset();
      }}
      className="flex flex-wrap gap-2"
    >
      <input
        required
        type="email"
        aria-label="Newsletter email"
        placeholder="Your email address"
        className="min-w-0 flex-1 rounded bg-white p-3 text-slate-900"
      />
      <button className="rounded bg-[#C7A66A] px-4 py-3 text-[#10243A]">
        Subscribe
      </button>
    </form>
  );
}
