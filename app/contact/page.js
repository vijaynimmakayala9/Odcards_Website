import Section from "@/components/common/Section";
import ContactForm from "@/components/common/ContactForm";
export const metadata = { title: "Contact" };
export default function Page() {
  return (
    <Section title="Let’s talk printing">
      <p className="mb-5">
        Tell us about your project. Live contact details will be configured
        before launch.
      </p>
      <ContactForm />
    </Section>
  );
}
