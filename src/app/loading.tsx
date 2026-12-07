export default function Loading() {
  return (
    <div
      aria-live="polite"
      aria-busy="true"
      className="mx-auto flex min-h-screen w-full max-w-[1200px] flex-col justify-center gap-4 px-4 py-16 sm:px-6"
    >
      <p className="font-mono text-sm text-emerald-400 uppercase">Loading</p>
      <div className="h-10 w-72 animate-pulse rounded-xl bg-surface-2" />
      <div className="h-5 max-w-xl animate-pulse rounded-lg bg-surface" />
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="h-56 animate-pulse rounded-2xl border border-white/[0.08] bg-surface" />
        <div className="h-56 animate-pulse rounded-2xl border border-white/[0.08] bg-surface" />
      </div>
    </div>
  );
}
