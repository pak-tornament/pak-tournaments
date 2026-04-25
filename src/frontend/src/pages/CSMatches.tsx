import { LoadingSpinner } from "@/components/LoadingSpinner";
import { MatchCard } from "@/components/MatchCard";
import { useMatches } from "@/hooks/useBackend";
import { useNavigate } from "@tanstack/react-router";
import { Crosshair, Target, Trophy } from "lucide-react";
import { motion } from "motion/react";

export default function CSMatches() {
  const { data: matches = [], isLoading } = useMatches("CS");
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-4 py-2">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="rounded-xl bg-card border border-primary/20 p-4 flex items-center gap-3"
      >
        <div className="w-10 h-10 rounded-lg bg-primary/15 border border-primary/40 flex items-center justify-center shrink-0">
          <Crosshair className="w-5 h-5 text-primary" />
        </div>
        <div className="min-w-0">
          <h1 className="font-display font-black text-foreground text-xl leading-tight">
            CS Matches
          </h1>
          <p className="font-mono text-xs text-muted-foreground">
            Clash Squad · Rs. 50 Entry
          </p>
        </div>
        <div className="ml-auto flex flex-col items-end gap-1 shrink-0">
          <div className="flex items-center gap-1 text-yellow-400">
            <Trophy className="w-3.5 h-3.5" />
            <span className="font-mono text-xs font-bold">Rs. 200</span>
          </div>
          <span className="font-mono text-[10px] text-muted-foreground">
            1st Prize
          </span>
        </div>
      </motion.div>

      {/* Prize Banner */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.35, delay: 0.08 }}
        className="rounded-xl bg-gradient-to-r from-primary/10 via-card to-card border border-primary/15 px-4 py-3 flex items-center gap-4"
      >
        <Target className="w-4 h-4 text-primary shrink-0" />
        <div className="flex items-center gap-4 text-sm min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
              1st
            </span>
            <span className="font-mono font-bold text-yellow-400">Rs. 200</span>
          </div>
          <div className="w-px h-4 bg-border" />
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
              2nd
            </span>
            <span className="font-mono font-bold text-foreground/70">
              Rs. 100
            </span>
          </div>
          <div className="w-px h-4 bg-border" />
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
              Entry
            </span>
            <span className="font-mono font-bold text-primary">Rs. 50</span>
          </div>
        </div>
      </motion.div>

      {/* Match List */}
      {isLoading ? (
        <LoadingSpinner
          size="md"
          className="py-16"
          label="Loading matches…"
          data-ocid="cs_matches.loading_state"
        />
      ) : matches.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          data-ocid="cs_matches.empty_state"
          className="flex flex-col items-center justify-center py-20 gap-4"
        >
          <div className="w-16 h-16 rounded-full bg-card border border-border flex items-center justify-center">
            <Crosshair className="w-7 h-7 text-muted-foreground/30" />
          </div>
          <div className="text-center">
            <p className="font-display font-semibold text-muted-foreground">
              No CS matches yet
            </p>
            <p className="text-xs text-muted-foreground/60 mt-1">
              Check back soon for upcoming tournaments
            </p>
          </div>
        </motion.div>
      ) : (
        <div className="flex flex-col gap-3">
          {matches.map((match, i) => (
            <motion.div
              key={match.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
            >
              <MatchCard
                match={match}
                data-ocid={`cs_matches.item.${i + 1}`}
                onClick={() =>
                  navigate({
                    to: "/match/$id",
                    params: { id: String(match.id) },
                  })
                }
              />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
