"use client";
import { useState } from "react";
import faq from "@/data/faq";
import { field } from "@/lib/utils";
export default function Faq() {
  const [q, Q] = useState("");
  return (
    <div className="space-y-4">
      <input
        aria-label="Search questions"
        className={field}
        placeholder="Search questions"
        value={q}
        onChange={(e) => Q(e.target.value)}
      />
      {faq
        .filter((x) =>
          (x.question + x.category + x.answer)
            .toLowerCase()
            .includes(q.toLowerCase()),
        )
        .map((x) => (
          <details key={x.question} className="rounded-xl bg-white p-5">
            <summary className="cursor-pointer font-semibold">
              {x.question}
            </summary>
            <p className="mt-3">{x.answer}</p>
          </details>
        ))}
    </div>
  );
}
