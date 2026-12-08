export const money = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
export const btn =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-[#10243A] px-5 py-3 text-white font-medium hover:bg-[#244B67] transition disabled:opacity-50";
export const field =
  "w-full rounded-lg border border-[#E5E7EB] bg-white px-4 py-3 focus:outline-2 focus:outline-[#C7A66A]";
export const wrap = "mx-auto max-w-7xl px-4 sm:px-8 py-10";
