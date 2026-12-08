import Section from "@/components/common/Section";
import testimonials from "@/data/testimonials";
export default function Testimonials() {
  return (
    <Section title="Words from our customers">
      {testimonials.map((t) => (
        <blockquote key={t.name} className="rounded-xl bg-white p-8">
          <p className="text-[#94723e]">★★★★★</p>
          <p className="my-4 font-serif text-2xl">“{t.text}”</p>
          <cite>{t.name} · Sample review</cite>
        </blockquote>
      ))}
    </Section>
  );
}
