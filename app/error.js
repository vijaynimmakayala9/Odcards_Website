"use client";
export default function ErrorPage({ reset }) {
  return (
    <div className="p-12 text-center">
      <h1 className="font-serif text-3xl">Something went wrong</h1>
      <button className="mt-4 underline" onClick={reset}>
        Try again
      </button>
    </div>
  );
}
