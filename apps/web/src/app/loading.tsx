export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse px-4 py-24 sm:px-6 lg:px-8">
      <div className="h-6 w-40 rounded-full bg-surface-elevated" />
      <div className="mt-6 h-12 w-full max-w-xl rounded-2xl bg-surface-elevated" />
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-52 rounded-3xl border border-border bg-surface" />
        ))}
      </div>
    </div>
  );
}
