import Link from "next/link";
import banners from "@/data/banners";
export default function HeroSection() {
  return (
    <section className="bg-[#10243A] text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="mb-5 text-xs uppercase tracking-[.3em] text-[#C7A66A]">
            The art of making moments
          </p>
          <h1 className="font-serif text-5xl leading-tight sm:text-7xl">
            {banners.title}
          </h1>
          <p className="my-7 max-w-lg text-lg leading-relaxed text-slate-300">
            {banners.description}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/categories"
              className="rounded bg-[#C7A66A] px-6 py-4 text-[#10243A]"
            >
              Explore Collections
            </Link>
            <Link
              href="/products"
              className="rounded border border-white/40 px-6 py-4"
            >
              Shop Now
            </Link>
          </div>
        </div>
        <div className="relative">
          <img
            src="/images/wedcard.jpg"
            alt="Wedding stationery collection"
            className="aspect-[5/4] w-full rounded-t-full object-cover"
          />
          <img
            src="/images/card.jpg"
            alt="Printed card detail"
            className="absolute bottom-0 left-0 w-1/3 rounded-lg border-4 border-white shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}
