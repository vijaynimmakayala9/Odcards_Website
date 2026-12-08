import Section from "@/components/common/Section";
export const metadata = { title: "Policies" };
export default function Page() {
  return (
    <Section title="Store policies">
      <div className="space-y-4">
        {[
          "Privacy Policy",
          "Terms and Conditions",
          "Shipping Policy",
          "Return and Refund Policy",
        ].map((x) => (
          <details key={x} className="rounded-xl bg-white p-6">
            <summary className="font-semibold">{x}</summary>
            <p className="mt-3">
              Sample policy for the frontend demonstration. No actual purchases,
              shipments, refunds or payment processing take place. Final
              commercial terms must be supplied before launch.
            </p>
          </details>
        ))}
      </div>
    </Section>
  );
}
