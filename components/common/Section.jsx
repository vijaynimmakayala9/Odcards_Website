export default function Section({ title, kicker, children }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-8 lg:py-16">
      <p className="text-xs font-bold uppercase tracking-[.25em] text-[#94723e]">
        {kicker || "The OD collection"}
      </p>
      <h2 className="mb-8 mt-2 font-serif text-3xl text-[#10243A] md:text-4xl">
        {title}
      </h2>
      {children}
    </section>
  );
}
