import Section from "@/components/common/Section";
export default function WhyChooseUs() {
  return (
    <Section title="The OD difference">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          "Premium Quality",
          "Beautiful Designs",
          "Custom Printing",
          "Reliable Delivery",
        ].map((x, i) => (
          <div
            key={x}
            className="rounded-xl border border-slate-200 bg-white p-6"
          >
            <span className="font-serif text-3xl text-[#C7A66A]">0{i + 1}</span>
            <h3 className="mt-3 font-serif text-xl">{x}</h3>
          </div>
        ))}
      </div>
    </Section>
  );
}
