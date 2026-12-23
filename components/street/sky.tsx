// Deterministic pseudo-random so server and client render the same stars.
function rng(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

/** Tiny cream dots. `band` is the fraction of the container height they occupy. */
export function Stars({ count = 40, band = 0.5, seed = 7 }: { count?: number; band?: number; seed?: number }) {
  const r = rng(seed);
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }, (_, i) => (
        <i
          key={i}
          className="absolute size-[3px] rounded-full bg-cream/90"
          style={{ left: `${(r() * 100).toFixed(2)}%`, top: `${(r() * band * 100).toFixed(2)}%` }}
        />
      ))}
    </div>
  );
}
