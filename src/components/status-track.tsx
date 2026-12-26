import { STATUSES, type Status } from "@/lib/content";

export function StatusTrack({ status }: { status: Status }) {
  const step = STATUSES.indexOf(status);
  return (
    <div>
      <p className="flex justify-between text-[0.875rem]">
        <span className="font-medium">{status}</span>
        <span className="text-soft">Stage {step + 1} of {STATUSES.length}</span>
      </p>
      <div aria-hidden className="mt-2 grid grid-cols-6 gap-1">
        {STATUSES.map((name, index) => (
          <span key={name} className={`h-0.5 ${index <= step ? "bg-plum" : "bg-line"}`} />
        ))}
      </div>
    </div>
  );
}
