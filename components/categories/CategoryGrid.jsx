import Link from "next/link";
import categories from "@/data/categories";
export default function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
      {categories.map((c) => (
        <Link
          key={c.id}
          href={"/categories/" + c.slug}
          className="group overflow-hidden rounded-xl bg-white shadow-sm"
        >
          <img
            src={c.image}
            alt={c.name}
            className="aspect-square w-full object-cover transition group-hover:scale-105"
          />
          <div className="p-4">
            <h3 className="font-serif text-lg">{c.name}</h3>
            <p className="text-xs text-slate-500">{c.productCount} designs</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
