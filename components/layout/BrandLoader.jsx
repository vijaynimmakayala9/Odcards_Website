"use client";
import { useEffect, useState } from "react";
export default function BrandLoader() {
  const [phase, P] = useState("show");
  useEffect(() => {
    const fade = setTimeout(() => P("fade"), 1000),
      remove = setTimeout(() => P("done"), 1400);
    return () => {
      clearTimeout(fade);
      clearTimeout(remove);
    };
  }, []);
  
  if (phase === "done") return null;

  return (
    <div
      role="status"
      aria-label="Loading OD Cards"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#F7F5F0] transition-opacity duration-[400ms] motion-reduce:transition-none ${
        phase === "fade" ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-6">
        {/* Logo with circular loader */}
        <div className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
          {/* Outer stationary border */}
          <div className="absolute inset-0 rounded-full border border-[#C7A66A]/20" />

          {/* Animated outer ring */}
          <div className="absolute inset-0 rounded-full border-[3px] border-transparent border-r-[#C7A66A]/40 border-t-[#C7A66A] motion-safe:animate-spin" />

          {/* Inner decorative ring */}
          <div className="absolute inset-3 rounded-full border border-[#C7A66A]/10" />

          {/* Logo */}
          <img
            src="/logo.png"
            alt="OD Cards"
            width={166}
            height={40}
            className="relative z-10 w-32 object-contain sm:w-40"
          />
        </div>

        {/* Brand tagline */}
        <p className="text-center text-[10px] font-medium uppercase tracking-[0.35em] text-[#78838C]">
          Every card tells a story
        </p>

        {/* Animated loading dots */}
        <div className="flex items-center gap-2" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`h-1.5 w-1.5 rounded-full bg-[#C7A66A] motion-safe:animate-bounce ${
                [
                  "[animation-delay:0ms]",
                  "[animation-delay:150ms]",
                  "[animation-delay:300ms]",
                ][i]
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
