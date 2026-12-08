import Link from "next/link";
import { Truck, Sparkles, ArrowUpRight } from "lucide-react";
export default function AnnouncementBar() {
  return (
    <div className="bg-[#10243A] text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-4 py-2 text-[11px] sm:justify-between sm:px-8">
        <span className="hidden items-center gap-2 md:flex">
          <Truck size={14} className="text-[#C7A66A]" /> Complimentary delivery
          on demo orders ₹999+
        </span>
        <span className="flex items-center gap-2">
          <Sparkles size={13} className="text-[#C7A66A]" /> Enjoy 10% off with{" "}
          <strong className="tracking-widest text-[#E8D5AF]">OD10</strong>
        </span>
        <Link href="/contact" className="hidden items-center gap-1 sm:flex">
          Need help? <ArrowUpRight size={13} />
        </Link>
      </div>
    </div>
  );
}
