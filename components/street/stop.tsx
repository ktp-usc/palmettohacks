import { STOPS } from "@/lib/walk";

/**
 * One shop. Below lg the shops simply stack. From lg they sit over the 3D street, hidden until
 * the walk engine opens the one the camera has turned toward (it sets opacity and visibility,
 * so a closed shop is out of the tab order and the accessibility tree).
 */
export function Stop({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <section
      id={STOPS[n - 1].id}
      data-panel={n}
      aria-labelledby={`${STOPS[n - 1].id}-title`}
      className="relative scroll-mt-20 px-4 py-10 md:invisible md:absolute md:inset-0 md:flex md:items-start md:justify-center md:px-6 md:py-0 md:pt-24 md:opacity-0"
    >
      <div className="w-full">{children}</div>
    </section>
  );
}
