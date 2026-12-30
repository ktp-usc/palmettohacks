import { WalkLink } from "@/components/street/walk-link";
import { registrationUrl } from "@/lib/site";
import { STOPS } from "@/lib/walk";

/** Opens the registration form. While there is no form, goes to the Register stall, which says so. */
export function RegisterLink(props: Omit<React.ComponentProps<"a">, "href" | "onClick">) {
  return registrationUrl ? <a {...props} href={registrationUrl} target="_blank" rel="noreferrer" /> : <WalkLink {...props} stop={STOPS.length} />;
}
