import Link from "next/link";
import Newsletter from "./Newsletter";
import categories from "@/data/categories";
export default function Footer() {
  return (
    <footer className="bg-[#10243A] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <img
            src="/logo.png"
            alt="OD Cards"
            className="w-32 rounded bg-white p-2"
          />
          <p className="mt-4 text-sm text-slate-300">
            Crafted with care. Printed with purpose.
          </p>
        </div>
        <div>
          <h3 className="mb-4 font-serif text-xl">Collections</h3>
          {categories.map((c) => (
            <Link
              className="block py-1 text-sm text-slate-300"
              key={c.id}
              href={"/categories/" + c.slug}
            >
              {c.name}
            </Link>
          ))}
        </div>
        <div>
          <h3 className="mb-4 font-serif text-xl">Customer care</h3>
          {["about", "contact", "faq", "reviews", "policies"].map((x) => (
            <Link
              className="block py-1 capitalize text-slate-300"
              key={x}
              href={"/" + x}
            >
              {x}
            </Link>
          ))}
        </div>
        <div>
          <h3 className="mb-4 font-serif text-xl">Stay inspired</h3>
          <Newsletter />
        </div>
      </div>
      <div className="border-t border-white/10 p-5 text-center text-xs">
        © OD Cards · Frontend demonstration
      </div>
    </footer>
  );
}
