import Section from "@/components/common/Section";
export default function HowItWorks() {
  return (
    <Section title="From idea to impression">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          "Choose your design",
          "Personalize your print",
          "Review your order",
          "Receive your cards",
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
