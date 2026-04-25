import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowLeft,
  MessageCircle,
  RefreshCcw,
  Shield,
} from "lucide-react";
import { motion } from "motion/react";

const FAIR_PLAY_RULES = [
  "All players must use their registered in-game name and UID — no aliases.",
  "Use of hacks, cheats, aimbots, or third-party tools is strictly prohibited.",
  "Any player found cheating will be permanently banned and disqualified from current and future tournaments.",
  "Match results are final and solely determined by in-game outcomes.",
  "Players must join the room within 5 minutes of room details being shared.",
  "Unsportsmanlike conduct including teaming with enemies and stream sniping is banned.",
  "Multiple account registrations by the same player are forbidden and will lead to a ban.",
  "Admins reserve the right to review footage and overturn decisions in disputed cases.",
];

const REFUND_RULES = [
  {
    title: "Eligible for Refund",
    items: [
      "Match cancelled by admin before it starts.",
      "Technical issues on the platform's end that prevent match launch.",
      "Duplicate entry fee charges due to a system error.",
    ],
    color: "text-green-400",
    bg: "bg-green-500/5",
    border: "border-green-500/20",
  },
  {
    title: "Not Eligible for Refund",
    items: [
      "Player disconnects or leaves after the match has started (status: LIVE).",
      "Disqualification due to cheating or rule violations.",
      "Technical issues on the player's device or network.",
      "Player fails to join room within the allowed time window.",
    ],
    color: "text-destructive",
    bg: "bg-destructive/5",
    border: "border-destructive/20",
  },
];

function SectionHeader({
  icon: Icon,
  title,
  className = "",
}: {
  icon: React.ElementType;
  title: string;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-2.5 mb-4 ${className}`}>
      <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center">
        <Icon className="w-4 h-4 text-primary" />
      </div>
      <h2 className="font-display font-bold text-foreground text-base text-glow">
        {title}
      </h2>
    </div>
  );
}

export default function Policies() {
  return (
    <div className="flex flex-col gap-5 py-2 animate-fade-in max-w-lg">
      {/* Back */}
      <Link
        to="/"
        data-ocid="policies.back_button"
        className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-smooth text-sm font-display w-fit"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </Link>

      {/* Hero Header */}
      <div className="border-glow rounded-2xl bg-card p-5 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-50%] right-[-20%] w-32 h-32 rounded-full bg-primary/8 blur-2xl" />
        </div>
        <p className="font-mono text-xs text-primary uppercase tracking-widest mb-1">
          Official Rules
        </p>
        <h1 className="font-display font-black text-foreground text-2xl text-glow">
          Policies
        </h1>
        <p className="text-xs text-muted-foreground mt-1">
          Pak Tournaments — Please read carefully before participating
        </p>
      </div>

      {/* Disclaimer */}
      <motion.div
        data-ocid="policies.disclaimer.section"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="rounded-2xl border border-destructive/30 bg-destructive/5 p-4"
      >
        <div className="flex gap-3">
          <div className="w-8 h-8 rounded-lg bg-destructive/10 border border-destructive/20 flex items-center justify-center shrink-0 mt-0.5">
            <AlertTriangle className="w-4 h-4 text-destructive" />
          </div>
          <div>
            <p className="font-display font-bold text-foreground text-sm mb-1.5">
              Disclaimer
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              This app is{" "}
              <span className="font-semibold text-foreground">
                not affiliated with, endorsed by, or connected to
              </span>{" "}
              Garena Free Fire or its parent companies. "Free Fire" is a
              registered trademark of{" "}
              <span className="font-semibold text-foreground">
                Garena Online Private Limited
              </span>
              . Pak Tournaments is an independently operated platform for
              community tournament management and is not in any way sponsored by
              or associated with Garena.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Fair Play Policy */}
      <motion.div
        data-ocid="policies.fair_play.section"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="border border-border rounded-2xl bg-card p-4"
      >
        <SectionHeader icon={Shield} title="Fair Play Policy" />
        <ul className="space-y-2.5">
          {FAIR_PLAY_RULES.map((rule, i) => (
            <li
              key={rule}
              data-ocid={`policies.fair_play.item.${i + 1}`}
              className="flex gap-3 text-sm text-muted-foreground"
            >
              <span className="font-mono text-primary text-xs shrink-0 mt-0.5 w-5 text-right">
                {String(i + 1).padStart(2, "0")}.
              </span>
              <span className="leading-relaxed">{rule}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Refund Policy */}
      <motion.div
        data-ocid="policies.refund.section"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="border border-border rounded-2xl bg-card p-4"
      >
        <SectionHeader icon={RefreshCcw} title="Refund Policy" />
        <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
          Entry fee refunds are evaluated on a case-by-case basis. Refunds are
          processed to your in-app wallet balance within 24 hours of approval.
        </p>
        <div className="flex flex-col gap-3">
          {REFUND_RULES.map((section) => (
            <div
              key={section.title}
              className={`rounded-xl border ${section.border} ${section.bg} p-3`}
            >
              <p
                className={`font-display font-semibold text-xs uppercase tracking-wider mb-2 ${section.color}`}
              >
                {section.title}
              </p>
              <ul className="space-y-1.5">
                {section.items.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2 text-xs text-muted-foreground"
                  >
                    <span className={`shrink-0 mt-0.5 ${section.color}`}>
                      •
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-xl bg-secondary/60 border border-border p-3 flex items-start gap-2">
          <MessageCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <p className="text-xs text-muted-foreground leading-relaxed">
            To request a refund, contact admin via WhatsApp at the number
            provided on your match confirmation screen. Include your UID and
            transaction details.
          </p>
        </div>
      </motion.div>

      {/* Footer */}
      <p className="text-center text-xs text-muted-foreground/50 pb-4">
        © {new Date().getFullYear()} Pak Tournaments. Built with love using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
            typeof window !== "undefined" ? window.location.hostname : "",
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary/60 hover:text-primary transition-smooth"
        >
          caffeine.ai
        </a>
      </p>
    </div>
  );
}
