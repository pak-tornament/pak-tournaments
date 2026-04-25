import { MatchCard } from "@/components/MatchCard";
import { Skeleton } from "@/components/ui/skeleton";
import { useMatches } from "@/hooks/useBackend";
import type { Match } from "@/types";
import { Link, useNavigate } from "@tanstack/react-router";
import { Shield, Swords, Trophy, Zap } from "lucide-react";
import { motion } from "motion/react";

// ─── Logo ────────────────────────────────────────────────────────────────────
function AppLogo() {
  return (
    <svg
      viewBox="0 0 80 80"
      className="w-20 h-20"
      role="img"
      aria-label="Pak Tournaments logo"
    >
      <title>Pak Tournaments</title>
      <defs>
        <filter id="neon-glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="cyan-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="oklch(0.7 0.23 195)" />
          <stop offset="100%" stopColor="oklch(0.6 0.2 200)" />
        </linearGradient>
      </defs>
      {/* Hexagon outer */}
      <polygon
        points="40,4 72,22 72,58 40,76 8,58 8,22"
        fill="none"
        stroke="oklch(0.7 0.23 195)"
        strokeWidth="2"
        filter="url(#neon-glow)"
        opacity="0.8"
      />
      {/* Hexagon inner */}
      <polygon
        points="40,14 62,26 62,54 40,66 18,54 18,26"
        fill="oklch(0.7 0.23 195 / 0.08)"
        stroke="oklch(0.7 0.23 195)"
        strokeWidth="1"
        opacity="0.5"
      />
      {/* PT Text */}
      <text
        x="40"
        y="47"
        textAnchor="middle"
        fill="url(#cyan-grad)"
        fontSize="22"
        fontWeight="900"
        fontFamily="Space Grotesk, sans-serif"
        filter="url(#neon-glow)"
      >
        PT
      </text>
    </svg>
  );
}

// ─── Upcoming scroll cards ───────────────────────────────────────────────────
function UpcomingBanner({ matches }: { matches: Match[] }) {
  const navigate = useNavigate();
  const upcoming = matches
    .filter((m) => m.status === "upcoming" || m.status === "live")
    .sort((a, b) => a.startTime - b.startTime)
    .slice(0, 5);

  if (upcoming.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.35 }}
    >
      <div className="flex items-center gap-2 mb-3 px-1">
        <Zap className="w-4 h-4 text-primary" />
        <span className="font-display font-bold text-foreground text-sm">
          Upcoming Matches
        </span>
      </div>
      <ul
        className="flex gap-3 overflow-x-auto pb-2 scrollbar-none snap-x snap-mandatory list-none p-0 m-0"
        aria-label="Upcoming matches"
      >
        {upcoming.map((match, i) => (
          <li
            key={match.id}
            className="shrink-0 w-[260px] snap-start"
            data-ocid={`home.upcoming_match.${i + 1}`}
          >
            <MatchCard
              match={match}
              onClick={() =>
                navigate({ to: "/match/$id", params: { id: String(match.id) } })
              }
            />
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function UpcomingBannerSkeleton() {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3 px-1">
        <Skeleton className="w-4 h-4 rounded" />
        <Skeleton className="w-32 h-4 rounded" />
      </div>
      <div className="flex gap-3 overflow-hidden">
        {[0, 1, 2].map((i) => (
          <Skeleton
            key={i}
            className="shrink-0 w-[260px] h-[130px] rounded-xl"
          />
        ))}
      </div>
    </div>
  );
}

// ─── Mode Card ───────────────────────────────────────────────────────────────
interface ModeCardProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  sub: string;
  entry: string;
  prize: string;
  accentClass: string;
  borderClass: string;
  ocid: string;
}

function ModeCard({
  to,
  icon,
  label,
  sub,
  entry,
  prize,
  accentClass,
  borderClass,
  ocid,
}: ModeCardProps) {
  return (
    <Link to={to} data-ocid={ocid} className="block">
      <div
        className={`rounded-xl bg-card p-5 flex flex-col items-center gap-3
          transition-smooth cursor-pointer border-2 ${borderClass}
          hover:scale-[1.03] active:scale-[0.97]`}
      >
        <div
          className={`w-14 h-14 rounded-2xl ${accentClass} flex items-center justify-center`}
        >
          {icon}
        </div>
        <div className="text-center">
          <p className="font-display font-bold text-foreground text-base leading-tight">
            {label}
          </p>
          <p className="font-mono text-xs text-muted-foreground mt-0.5">
            {sub}
          </p>
        </div>
        <div className="w-full border-t border-border pt-3 flex justify-between text-xs">
          <div>
            <p className="text-muted-foreground">Entry</p>
            <p
              className={`font-mono font-bold ${accentClass.includes("orange") ? "text-orange-400" : "text-primary"} mt-0.5`}
            >
              {entry}
            </p>
          </div>
          <div className="text-right">
            <p className="text-muted-foreground">1st Prize</p>
            <p className="font-mono font-bold text-yellow-400 mt-0.5">
              {prize}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────
export default function Home() {
  const { data: allMatches, isLoading } = useMatches();

  return (
    <div className="flex flex-col gap-6 py-4">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="text-center pt-4 pb-2"
      >
        <div className="inline-flex items-center justify-center mb-4 pulse-glow rounded-2xl">
          <AppLogo />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
        >
          <h1 className="font-display font-black text-3xl text-foreground mb-1">
            Pak <span className="text-primary text-glow">Tournaments</span>
          </h1>
          <p className="text-muted-foreground text-sm font-body max-w-[260px] mx-auto leading-relaxed">
            Compete in Free Fire. Win real prizes. Rise to the top.
          </p>
        </motion.div>
      </motion.div>

      {/* Mode Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="grid grid-cols-2 gap-4"
      >
        <ModeCard
          to="/br-matches"
          icon={<Swords className="w-7 h-7 text-orange-400" />}
          label="BR Matches"
          sub="Battle Royale"
          entry="Rs. 30"
          prize="Rs. 300"
          accentClass="bg-orange-500/10 border border-orange-500/30"
          borderClass="border-orange-500/40 hover:border-orange-400/80 hover:shadow-[0_0_20px_oklch(0.65_0.2_35/0.4)]"
          ocid="home.br_button"
        />
        <ModeCard
          to="/cs-matches"
          icon={<Shield className="w-7 h-7 text-primary" />}
          label="CS Matches"
          sub="Clash Squad"
          entry="Rs. 50"
          prize="Rs. 200"
          accentClass="bg-primary/10 border border-primary/30"
          borderClass="border-primary/40 hover:border-primary/80 hover:shadow-[0_0_20px_oklch(0.7_0.23_195/0.4)]"
          ocid="home.cs_button"
        />
      </motion.div>

      {/* Prize Banner */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.28 }}
        className="border-glow rounded-xl bg-card p-4"
      >
        <div className="flex items-center gap-2 mb-3">
          <Trophy className="w-4 h-4 text-yellow-400" />
          <span className="font-display font-bold text-foreground text-sm">
            Prize Structure
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {/* BR */}
          <div>
            <p className="font-mono text-[10px] text-orange-400 uppercase tracking-widest mb-2">
              BR Prizes
            </p>
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-xs">🥇 1st</span>
                <span className="font-mono font-bold text-yellow-400 text-xs">
                  Rs. 300
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-xs">🥈 2nd</span>
                <span className="font-mono font-bold text-foreground text-xs">
                  Rs. 150
                </span>
              </div>
              <div className="flex justify-between items-center border-t border-border pt-1.5">
                <span className="text-muted-foreground text-xs">Entry</span>
                <span className="font-mono text-orange-400 text-xs font-semibold">
                  Rs. 30
                </span>
              </div>
            </div>
          </div>
          {/* CS */}
          <div className="border-l border-border pl-3">
            <p className="font-mono text-[10px] text-primary uppercase tracking-widest mb-2">
              CS Prizes
            </p>
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-xs">🥇 1st</span>
                <span className="font-mono font-bold text-yellow-400 text-xs">
                  Rs. 200
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-xs">🥈 2nd</span>
                <span className="font-mono font-bold text-foreground text-xs">
                  Rs. 100
                </span>
              </div>
              <div className="flex justify-between items-center border-t border-border pt-1.5">
                <span className="text-muted-foreground text-xs">Entry</span>
                <span className="font-mono text-primary text-xs font-semibold">
                  Rs. 50
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Upcoming Matches Banner */}
      <div>
        {isLoading ? (
          <UpcomingBannerSkeleton />
        ) : (
          <UpcomingBanner matches={allMatches ?? []} />
        )}
      </div>

      {/* Disclaimer */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.5 }}
        className="text-center text-xs text-muted-foreground/50 px-4 pb-2 leading-relaxed"
      >
        This app is not affiliated with Garena Free Fire.{" "}
        <Link
          to="/policies"
          className="text-primary/60 underline underline-offset-2 hover:text-primary transition-colors"
          data-ocid="home.policies_link"
        >
          Fair Play &amp; Refund Policy
        </Link>
      </motion.p>
    </div>
  );
}
