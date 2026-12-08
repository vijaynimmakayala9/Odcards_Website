import HeroSection from "@/components/home/HeroSection";
import Section from "@/components/common/Section";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import HowItWorks from "@/components/home/HowItWorks";
export const metadata = { title: "About us" };
export default function Page() {
  return (
    <>
      <HeroSection />
      <Section title="Our story">
        <p className="max-w-3xl leading-8">
          OD Cards brings thoughtful design and printing together. Our mission
          is to make personal and professional stationery feel special, with a
          focus on craftsmanship and accessible customization.
        </p>
      </Section>
      <WhyChooseUs />
      <HowItWorks />
    </>
  );
}
