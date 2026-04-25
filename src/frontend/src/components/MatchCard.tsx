import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Match } from "@/types";
import { Clock, Trophy, Users } from "lucide-react";

const STATUS_STYLES: Record<
  Match["status"],
  { label: string; classes: string }
> = {
  upcoming: {
    label: "Upcoming",
    classes: "border-primary/40 text-primary bg-primary/10",
  },
  live: {
    label: "LIVE",
    classes: "border-green-500/60 text-green-400 bg-green-500/10 animate-pulse",
  },
  completed: {
    label: "Ended",
    classes: "border-muted-foreground/40 text-muted-foreground bg-muted/20",
  },
  cancelled: {
    label: "Cancelled",
    classes: "border-destructive/40 text-destructive bg-destructive/10",
  },
};

const TYPE_COLORS: Record<Match["matchType"], string> = {
  BR: "text-orange-400",
  CS: "text-primary",
};

interface MatchCardProps {
  match: Match;
  onClick?: () => void;
  className?: string;
  "data-ocid"?: string;
}

export function MatchCard({
  match,
  onClick,
  className,
  "data-ocid": dataOcid,
}: MatchCardProps) {
  const status = STATUS_STYLES[match.status];
  const startDate = new Date(match.startTime);
  const formattedTime = startDate.toLocaleString("en-PK", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  return (
    <button
      type="button"
      onClick={onClick}
      data-ocid={dataOcid}
      className={cn(
        "w-full text-left border-glow rounded-xl bg-card p-4 transition-smooth cursor-pointer",
        "hover:bg-secondary/50 hover:shadow-neon-md active:scale-[0.98]",
        !onClick && "cursor-default",
        className,
      )}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="min-w-0">
          <span
            className={cn(
              "font-mono text-xs font-semibold tracking-widest uppercase mb-1 block",
              TYPE_COLORS[match.matchType],
            )}
          >
            {match.matchType} Match
          </span>
          <h3 className="font-display font-bold text-foreground text-base leading-tight truncate">
            {match.name}
          </h3>
        </div>
        <Badge
          variant="outline"
          className={cn(
            "shrink-0 text-[10px] font-semibold px-2 py-0.5 border rounded-full",
            status.classes,
          )}
        >
          {status.label}
        </Badge>
      </div>

      {/* Stats row */}
      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
        <span className="flex items-center gap-1">
          <Users className="w-3.5 h-3.5" />
          <span className="font-mono">{match.participantCount}</span>
        </span>
        <span className="flex items-center gap-1">
          <Clock className="w-3.5 h-3.5" />
          <span className="font-mono text-xs">{formattedTime}</span>
        </span>
      </div>

      {/* Prize + Entry fee */}
      <div className="flex items-center justify-between border-t border-border pt-3">
        <div className="flex items-center gap-1.5">
          <Trophy className="w-3.5 h-3.5 text-yellow-400" />
          <span className="text-xs text-muted-foreground">1st:</span>
          <span className="font-mono font-semibold text-yellow-400 text-sm">
            Rs. {match.prizeStructure.first}
          </span>
        </div>
        <div className="text-right">
          <span className="text-xs text-muted-foreground block">Entry</span>
          <span className="font-mono font-bold text-primary text-sm">
            Rs. {match.entryFee}
          </span>
        </div>
      </div>
    </button>
  );
}
