import Link from "next/link";
export default function NotFound() {
  return (
    <div className="p-16 text-center">
      <h1 className="font-serif text-4xl">Page not found</h1>
      <Link href="/" className="mt-5 inline-block underline">
        Return home
      </Link>
    </div>
  );
}
