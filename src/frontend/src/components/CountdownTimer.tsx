import { useCountdown } from "@/hooks/useCountdown";
import { cn } from "@/lib/utils";

interface CountdownTimerProps {
  targetTimestampMs: number;
  className?: string;
  compact?: boolean;
}

function Digit({ value, label }: { value: number; label: string }) {
  const padded = String(value).padStart(2, "0");
  return (
    <div className="flex flex-col items-center">
      <span className="font-mono font-semibold text-primary text-glow tabular-nums leading-none">
        {padded}
      </span>
      <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mt-0.5">
        {label}
      </span>
    </div>
  );
}

function Sep() {
  return (
    <span className="font-mono font-bold text-primary/60 text-lg leading-none pb-3">
      :
    </span>
  );
}

export function CountdownTimer({
  targetTimestampMs,
  className,
  compact = false,
}: CountdownTimerProps) {
  const { days, hours, minutes, seconds, isExpired } =
    useCountdown(targetTimestampMs);

  if (isExpired) {
    return (
      <span
        className={cn("font-mono text-xs text-muted-foreground", className)}
      >
        Match started
      </span>
    );
  }

  if (compact) {
    const display =
      days > 0
        ? `${days}d ${String(hours).padStart(2, "0")}h`
        : `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    return (
      <span
        className={cn(
          "font-mono text-sm font-semibold text-primary text-glow tabular-nums",
          className,
        )}
      >
        {display}
      </span>
    );
  }

  return (
    <div className={cn("flex items-end gap-1.5", className)}>
      {days > 0 && (
        <>
          <Digit value={days} label="Days" />
          <Sep />
        </>
      )}
      <Digit value={hours} label="Hrs" />
      <Sep />
      <Digit value={minutes} label="Min" />
      <Sep />
      <Digit value={seconds} label="Sec" />
    </div>
  );
}
