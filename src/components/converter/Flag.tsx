import { flagFor, regionalLabel } from "@/lib/currency";
import { Globe } from "lucide-react";

export function Flag({ code, className = "" }: { code: string; className?: string }) {
  const cc = flagFor(code);
  if (cc) {
    return (
      <span
        aria-hidden
        className={`fi fi-${cc} fis shrink-0 overflow-hidden rounded-full ring-1 ring-black/10 ${className}`}
        style={{ width: "1.5rem", height: "1.5rem" }}
      />
    );
  }
  const label = regionalLabel[code];
  return (
    <span
      aria-hidden
      className={`grid shrink-0 place-items-center rounded-full bg-aqua text-[0.5rem] font-bold text-navy ring-1 ring-black/10 ${className}`}
      style={{ width: "1.5rem", height: "1.5rem", fontFamily: "var(--font-display)" }}
    >
      {label ?? <Globe className="h-3.5 w-3.5" />}
    </span>
  );
}
