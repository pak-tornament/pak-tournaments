import { LoadingSpinner } from "@/components/LoadingSpinner";
import { MatchCard } from "@/components/MatchCard";
import { useMatches } from "@/hooks/useBackend";
import { useNavigate } from "@tanstack/react-router";
import { Shield, Swords, Trophy } from "lucide-react";
import { motion } from "motion/react";

export default function BRMatches() {
  const { data: matches = [], isLoading } = useMatches("BR");
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-4 py-2">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="rounded-xl bg-card border border-orange-500/20 p-4 flex items-center gap-3"
      >
        <div className="w-10 h-10 rounded-lg bg-orange-500/15 border border-orange-500/40 flex items-center justify-center shrink-0">
          <Swords className="w-5 h-5 text-orange-400" />
        </div>
        <div className="min-w-0">
          <h1 className="font-display font-black text-foreground text-xl leading-tight">
            BR Matches
          </h1>
          <p className="font-mono text-xs text-muted-foreground">
            Battle Royale · Rs. 30 Entry
          </p>
        </div>
        <div className="ml-auto flex flex-col items-end gap-1 shrink-0">
          <div className="flex items-center gap-1 text-yellow-400">
            <Trophy className="w-3.5 h-3.5" />
            <span className="font-mono text-xs font-bold">Rs. 300</span>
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
        className="rounded-xl bg-gradient-to-r from-orange-500/10 via-card to-card border border-orange-500/15 px-4 py-3 flex items-center gap-4"
      >
        <Shield className="w-4 h-4 text-orange-400 shrink-0" />
        <div className="flex items-center gap-4 text-sm min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
              1st
            </span>
            <span className="font-mono font-bold text-yellow-400">Rs. 300</span>
          </div>
          <div className="w-px h-4 bg-border" />
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
              2nd
            </span>
            <span className="font-mono font-bold text-foreground/70">
              Rs. 150
            </span>
          </div>
          <div className="w-px h-4 bg-border" />
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
              Entry
            </span>
            <span className="font-mono font-bold text-orange-400">Rs. 30</span>
          </div>
        </div>
      </motion.div>

      {/* Match List */}
      {isLoading ? (
        <LoadingSpinner
          size="md"
          className="py-16"
          label="Loading matches…"
          data-ocid="br_matches.loading_state"
        />
      ) : matches.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          data-ocid="br_matches.empty_state"
          className="flex flex-col items-center justify-center py-20 gap-4"
        >
          <div className="w-16 h-16 rounded-full bg-card border border-border flex items-center justify-center">
            <Swords className="w-7 h-7 text-muted-foreground/30" />
          </div>
          <div className="text-center">
            <p className="font-display font-semibold text-muted-foreground">
              No BR matches yet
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
                data-ocid={`br_matches.item.${i + 1}`}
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
