export default function Loading() {
  return (
    <div
      aria-live="polite"
      aria-busy="true"
      className="mx-auto flex min-h-screen w-full max-w-[1240px] flex-col justify-center gap-4 px-4 py-16 sm:px-6"
    >
      <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#C2410C] uppercase">
        LOADING
      </p>
      <div className="h-10 w-72 animate-pulse rounded-xl bg-black/[0.06]" />
      <div className="h-5 max-w-xl animate-pulse rounded-lg bg-black/[0.05]" />
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="h-56 animate-pulse rounded-[22px] border border-black/[0.08] bg-white" />
        <div className="h-56 animate-pulse rounded-[22px] border border-black/[0.08] bg-white" />
      </div>
    </div>
  );
}
