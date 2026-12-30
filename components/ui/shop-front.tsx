import { cn } from "@/lib/utils";

export type ShopTone = "about" | "sponsors" | "tracks" | "schedule" | "organizer" | "faq" | "end";

const STRIPES = 14;

/**
 * A market shop front: roof, sign, scalloped awning and a lit window.
 * Colours come from the data-tone sets in globals.css. `children` fill the window.
 */
export function ShopFront({
  tone,
  title,
  titleId,
  className,
  windowClassName,
  children,
}: {
  tone: ShopTone;
  title: string;
  titleId: string;
  className?: string;
  windowClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      data-tone={tone}
      className={cn("relative mx-auto w-full max-w-[960px] bg-(--shop) pb-1.5 drop-shadow-[0_8px_12px_#1a083336]", className)}
    >
      <div className="h-[22px] bg-(--shop-dark)" />
      <h2
        id={titleId}
        tabIndex={-1}
        className="relative z-10 mx-4 mt-2.5 flex min-h-16 py-1 outline-none focus-visible:ring-4 focus-visible:ring-plum items-center justify-center rounded-[14px] bg-cream text-center font-display text-[28px] font-bold leading-none text-plum shadow-[0_3px_6px_#1a08334d] sm:text-[34px] md:mx-[60px] md:text-[40px]"
      >
        {title}
      </h2>
      {/* Awning: alternating stripes with a scallop hanging under each */}
      <div aria-hidden className="relative z-10 -mx-3 mt-2 flex h-[34px]">
        {Array.from({ length: STRIPES }, (_, i) => {
          const colour = i % 2 ? "bg-(--shop-awn)" : "bg-cream";
          return (
            <span key={i} className={cn("relative flex-1", colour)}>
              <span className={cn("absolute inset-x-0 top-5 h-[26px] rounded-[50%]", colour)} />
            </span>
          );
        })}
      </div>
      <div className="mx-[18px] mt-4 rounded-[22px] bg-(--shop-dark) p-3 shadow-[0_6px_12px_#1a08334d]">
        <div
          data-window
          className={cn(
            "min-h-[440px] outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-plum rounded-2xl bg-gradient-to-b from-[#fff3c4] to-[#ffd98a] p-5 text-plum shadow-[0_0_30px_#ffc66b80] sm:p-8 walk:max-h-[calc(100svh-17rem)] walk:overflow-y-auto",
            windowClassName,
          )}
        >
          {children}
        </div>
      </div>
      {/* Counter edge */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[18px] bg-(--shop-dark)" />
    </div>
  );
}
