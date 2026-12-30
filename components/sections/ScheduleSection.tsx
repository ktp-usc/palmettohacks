import { UnderConstruction } from "@/components/ui/under-construction";
import { eventDateLabel, eventVenueAddress, eventVenueLabel } from "@/lib/site";

export default function ScheduleSection() {
  return (
    <UnderConstruction tone="schedule" title="Schedule" titleId="schedule-title">
      <p>The day and the place are set. We&apos;re still working out the hours, and we&apos;ll post the full schedule at this stall when it&apos;s ready.</p>
      <p className="font-medium">
        {eventDateLabel}
        <br />
        {eventVenueLabel}
        <br />
        {eventVenueAddress}
      </p>
    </UnderConstruction>
  );
}
