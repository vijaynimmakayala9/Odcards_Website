"use client";
import { useStore } from "@/context/Store";
import { field, btn } from "@/lib/utils";
export default function ContactForm() {
  const s = useStore();
  return (
    <form
      className="max-w-xl space-y-4 rounded-xl bg-white p-6"
      onSubmit={(e) => {
        e.preventDefault();
        s.toast("Demo enquiry received locally; no message sent");
        e.target.reset();
      }}
    >
      {["Name", "Email", "Phone"].map((x) => (
        <label key={x} className="block">
          {x}
          <input
            required
            type={x === "Email" ? "email" : x === "Phone" ? "tel" : "text"}
            className={field}
          />
        </label>
      ))}
      <label className="block">
        Message
        <textarea required className={field} />
      </label>
      <button className={btn}>Send demo enquiry</button>
    </form>
  );
}
