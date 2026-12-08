import Section from "@/components/common/Section";
import Faq from "@/components/common/Faq";
export const metadata = { title: "FAQ" };
export default function Page() {
  return (
    <Section title="Frequently asked questions">
      <Faq />
    </Section>
  );
}
