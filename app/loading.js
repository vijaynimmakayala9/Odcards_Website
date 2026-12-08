export default function Loading() {
  return (
    <div
      role="status"
      className="flex min-h-[60vh] flex-col items-center justify-center gap-5 bg-[#F7F5F0] px-4"
    >
      <div className="relative flex h-16 w-16 items-center justify-center">
        <div className="absolute inset-0 rounded-full border-2 border-[#C7A66A]/25 border-t-[#C7A66A] motion-safe:animate-spin" />
        <span className="font-serif text-xl text-[#10243A]">OD</span>
      </div>
      <p className="text-xs uppercase tracking-[.25em] text-[#244B67]">
        Preparing your experience
      </p>
    </div>
  );
}
