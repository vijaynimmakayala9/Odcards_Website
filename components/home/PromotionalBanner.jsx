import Link from "next/link";
export default function PromotionalBanner() {
  return (
    <section className="grid bg-[#244B67] text-white md:grid-cols-2">
      <img
        src="/images/cards.png"
        alt="Card collection"
        className="h-72 w-full object-cover"
      />
      <div className="self-center p-10">
        <p className="text-[#C7A66A]">Make it yours</p>
        <h2 className="my-4 font-serif text-4xl">
          A little detail. A lasting impression.
        </h2>
        <Link
          href="/products"
          className="inline-block rounded bg-[#C7A66A] px-5 py-3 text-[#10243A]"
        >
          Discover custom printing
        </Link>
      </div>
    </section>
  );
}
