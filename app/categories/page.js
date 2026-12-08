import CategoryGrid from "@/components/categories/CategoryGrid";
export const metadata = { title: "Collections" };
export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="mb-8 font-serif text-4xl">Our collections</h1>
      <CategoryGrid />
    </div>
  );
}
