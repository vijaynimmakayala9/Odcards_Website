import Section from "@/components/common/Section";
import Link from "next/link";
import products from "@/data/products";
export default function InstagramGallery() {
  return (
    <Section
      title="The inspiration gallery"
      kicker="From our studio · local gallery"
    >
      <div className="grid grid-cols-3 gap-2 md:grid-cols-6">
        {products
          .filter((p) => p.featured)
          .slice(0, 6)
          .map((p) => (
            <Link key={p.id} href={"/products/" + p.id}>
              <img
                src={p.images[0]}
                alt={p.name}
                className="aspect-square w-full rounded object-cover"
              />
            </Link>
          ))}
      </div>
    </Section>
  );
}
