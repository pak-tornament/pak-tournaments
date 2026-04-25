import { CountdownTimer } from "@/components/CountdownTimer";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { NeonButton } from "@/components/NeonButton";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import {
  useJoinMatch,
  useMatch,
  useMyMatches,
  useMyProfile,
  useWalletBalance,
} from "@/hooks/useBackend";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Clock,
  Copy,
  Crosshair,
  KeyRound,
  Lock,
  Sparkles,
  Swords,
  Trophy,
  Users,
  Wallet,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState } from "react";
import { toast } from "sonner";

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(value).then(() => {
      setCopied(true);
      toast.success(`${label} copied!`);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [value, label]);

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${label}`}
      className="p-1.5 rounded-md bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 transition-smooth active:scale-90"
    >
      {copied ? (
        <Check className="w-3.5 h-3.5" />
      ) : (
        <Copy className="w-3.5 h-3.5" />
      )}
    </button>
  );
}

function SuccessOverlay({
  match,
  onClose,
}: {
  match: {
    name: string;
    roomId: string | null;
    roomPassword: string | null;
    startTime: number;
  };
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-sm p-4"
    >
      <motion.div
        initial={{ scale: 0.85, y: 24 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        className="w-full max-w-sm border-glow rounded-2xl bg-card p-6 flex flex-col items-center gap-4 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            delay: 0.15,
            type: "spring",
            stiffness: 300,
            damping: 18,
          }}
          className="w-16 h-16 rounded-full bg-primary/15 border-2 border-primary/60 flex items-center justify-center glow-cyan"
        >
          <Check className="w-8 h-8 text-primary" />
        </motion.div>

        <div>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <div className="flex items-center justify-center gap-2 mb-1">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <h2 className="font-display font-black text-foreground text-xl">
                Joined Successfully!
              </h2>
              <Sparkles className="w-4 h-4 text-yellow-400" />
            </div>
            <p className="text-muted-foreground text-sm font-body">
              You're in for{" "}
              <span className="text-primary font-semibold">{match.name}</span>
            </p>
          </motion.div>
        </div>

        {match.roomId || match.roomPassword ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="w-full border border-primary/30 rounded-xl bg-primary/5 p-4 text-left"
          >
            <p className="font-display font-semibold text-primary text-xs mb-3 flex items-center gap-1.5">
              <KeyRound className="w-3.5 h-3.5" /> Room Details
            </p>
            {match.roomId && (
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Lock className="w-3 h-3" /> Room ID
                </span>
                <div className="flex items-center gap-2">
                  <span
                    className="font-mono font-bold text-foreground text-sm"
                    data-ocid="match_detail.room_id"
                  >
                    {match.roomId}
                  </span>
                  <CopyButton value={match.roomId} label="Room ID" />
                </div>
              </div>
            )}
            {match.roomPassword && (
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Lock className="w-3 h-3" /> Password
                </span>
                <div className="flex items-center gap-2">
                  <span
                    className="font-mono font-bold text-foreground text-sm"
                    data-ocid="match_detail.room_password"
                  >
                    {match.roomPassword}
                  </span>
                  <CopyButton value={match.roomPassword} label="Password" />
                </div>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="w-full border border-border rounded-xl bg-secondary/40 p-4 text-left"
          >
            <p className="text-xs text-muted-foreground flex items-center gap-1.5 mb-2">
              <Clock className="w-3.5 h-3.5" /> Starts in
            </p>
            <CountdownTimer targetTimestampMs={match.startTime} compact />
            <p className="text-xs text-muted-foreground mt-2">
              Room ID & Password will appear here when available.
            </p>
          </motion.div>
        )}

        <NeonButton
          size="lg"
          className="w-full"
          onClick={onClose}
          data-ocid="match_detail.success_close_button"
        >
          Awesome, Let's Go!
        </NeonButton>
      </motion.div>
    </motion.div>
  );
}

export default function MatchDetail() {
  const { id } = useParams({ from: "/match/$id" });
  const matchId = Number(id);

  const { data: match, isLoading } = useMatch(matchId);
  const { data: profile } = useMyProfile();
  const { data: walletBalance = 0 } = useWalletBalance();
  const { data: myMatches = [] } = useMyMatches();
  const { isAuthenticated, login } = useAuth();
  const joinMatch = useJoinMatch();
  const navigate = useNavigate();

  const [name, setName] = useState(profile?.name ?? "");
  const [uid, setUid] = useState(profile?.uid ?? "");
  const [contact, setContact] = useState(profile?.contact ?? "");
  const [showForm, setShowForm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Pre-fill from profile when it loads
  const handleOpenForm = useCallback(() => {
    if (profile) {
      setName(profile.name || "");
      setUid(profile.uid || "");
      setContact(profile.contact || "");
    }
    setShowForm(true);
  }, [profile]);

  const handleJoin = async () => {
    if (!name.trim() || !uid.trim() || !contact.trim()) {
      toast.error("Please fill all fields");
      return;
    }
    try {
      await joinMatch.mutateAsync({ matchId, name, uid, contact });
      setShowForm(false);
      setShowSuccess(true);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to join");
    }
  };

  if (isLoading) {
    return (
      <LoadingSpinner
        size="lg"
        className="min-h-[60vh]"
        label="Loading match…"
        data-ocid="match_detail.loading_state"
      />
    );
  }

  if (!match) {
    return (
      <div
        data-ocid="match_detail.error_state"
        className="flex flex-col items-center justify-center min-h-[60vh] gap-3"
      >
        <p className="text-muted-foreground font-display">Match not found</p>
        <NeonButton variant="ghost" onClick={() => navigate({ to: "/" })}>
          Go Home
        </NeonButton>
      </div>
    );
  }

  const isLive = match.status === "live";
  const isUpcoming = match.status === "upcoming";
  const isJoinable = isUpcoming || isLive;
  const alreadyJoined = myMatches.some((m) => m.id === matchId);
  const hasInsufficientBalance =
    isAuthenticated && walletBalance < match.entryFee;
  const TypeIcon = match.matchType === "BR" ? Swords : Crosshair;
  const typeColor =
    match.matchType === "BR" ? "text-orange-400" : "text-primary";
  const typeBorder =
    match.matchType === "BR" ? "border-orange-500/20" : "border-primary/20";
  const typeBg =
    match.matchType === "BR" ? "bg-orange-500/10" : "bg-primary/10";
  const typeGradient =
    match.matchType === "BR"
      ? "from-orange-500/10 via-card to-card"
      : "from-primary/10 via-card to-card";

  return (
    <>
      <AnimatePresence>
        {showSuccess && (
          <SuccessOverlay match={match} onClose={() => setShowSuccess(false)} />
        )}
      </AnimatePresence>

      <div className="flex flex-col gap-4 py-2">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          type="button"
          data-ocid="match_detail.back_button"
          onClick={() =>
            navigate({
              to: match.matchType === "BR" ? "/br-matches" : "/cs-matches",
            })
          }
          className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-smooth text-sm font-display w-fit"
        >
          <ArrowLeft className="w-4 h-4" />
          {match.matchType === "BR" ? "BR Matches" : "CS Matches"}
        </motion.button>

        {/* Match Header Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className={`rounded-xl bg-gradient-to-br ${typeGradient} border ${typeBorder} p-5`}
        >
          <div className="flex items-start justify-between gap-2 mb-4">
            <div className="flex items-start gap-3">
              <div
                className={`w-10 h-10 rounded-lg ${typeBg} border ${typeBorder} flex items-center justify-center shrink-0 mt-0.5`}
              >
                <TypeIcon className={`w-5 h-5 ${typeColor}`} />
              </div>
              <div>
                <span
                  className={`font-mono text-xs font-semibold uppercase tracking-widest mb-1 block ${typeColor}`}
                >
                  {match.matchType} Match
                </span>
                <h1 className="font-display font-black text-foreground text-xl leading-tight">
                  {match.name}
                </h1>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1.5 shrink-0">
              {isLive && (
                <Badge className="border-green-500/60 text-green-400 bg-green-500/10 animate-pulse text-[10px]">
                  ● LIVE
                </Badge>
              )}
              {isUpcoming && (
                <Badge
                  variant="outline"
                  className="border-primary/40 text-primary bg-primary/10 text-[10px]"
                >
                  Upcoming
                </Badge>
              )}
              {match.status === "completed" && (
                <Badge
                  variant="outline"
                  className="border-muted-foreground/40 text-muted-foreground text-[10px]"
                >
                  Ended
                </Badge>
              )}
              {match.status === "cancelled" && (
                <Badge
                  variant="outline"
                  className="border-destructive/40 text-destructive text-[10px]"
                >
                  Cancelled
                </Badge>
              )}
            </div>
          </div>

          {/* Countdown */}
          {isUpcoming && (
            <div className="mb-4 p-3 rounded-lg bg-card/60 border border-border">
              <p className="font-mono text-xs text-muted-foreground mb-2 flex items-center gap-1">
                <Clock className="w-3 h-3" /> Starts in
              </p>
              <CountdownTimer targetTimestampMs={match.startTime} />
            </div>
          )}

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-card/50 border border-border p-3 flex flex-col gap-0.5">
              <span className="text-xs text-muted-foreground font-mono">
                Entry Fee
              </span>
              <span className={`font-mono font-black text-base ${typeColor}`}>
                Rs. {match.entryFee}
              </span>
            </div>
            <div className="rounded-lg bg-card/50 border border-border p-3 flex flex-col gap-0.5">
              <span className="text-xs text-muted-foreground font-mono">
                Players
              </span>
              <span className="font-mono font-black text-base text-foreground flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-muted-foreground" />
                {match.participantCount}
              </span>
            </div>
            <div className="rounded-lg bg-yellow-400/5 border border-yellow-400/20 p-3 flex flex-col gap-0.5">
              <span className="text-xs text-muted-foreground font-mono">
                🥇 1st Prize
              </span>
              <span className="font-mono font-black text-base text-yellow-400">
                Rs. {match.prizeStructure.first}
              </span>
            </div>
            <div className="rounded-lg bg-card/50 border border-border p-3 flex flex-col gap-0.5">
              <span className="text-xs text-muted-foreground font-mono">
                🥈 2nd Prize
              </span>
              <span className="font-mono font-black text-base text-foreground/80">
                Rs. {match.prizeStructure.second}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Prize Structure Table */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-xl bg-card border border-border overflow-hidden"
        >
          <div className="px-4 py-3 border-b border-border flex items-center gap-2">
            <Trophy className="w-4 h-4 text-yellow-400" />
            <h2 className="font-display font-bold text-foreground text-sm">
              Prize Structure
            </h2>
          </div>
          <div className="divide-y divide-border">
            {[
              {
                rank: "🥇 1st Place",
                prize: match.prizeStructure.first,
                color: "text-yellow-400",
              },
              {
                rank: "🥈 2nd Place",
                prize: match.prizeStructure.second,
                color: "text-foreground/70",
              },
            ].map((row) => (
              <div
                key={row.rank}
                className="flex items-center justify-between px-4 py-3"
              >
                <span className="font-body text-sm text-foreground">
                  {row.rank}
                </span>
                <span className={`font-mono font-bold text-sm ${row.color}`}>
                  Rs. {row.prize}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Room Details */}
        <AnimatePresence>
          {(match.roomId || match.roomPassword) && (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              className="border border-primary/40 rounded-xl bg-primary/5 p-4"
              data-ocid="match_detail.room_details"
            >
              <p className="font-display font-semibold text-primary text-sm mb-3 flex items-center gap-2">
                <KeyRound className="w-4 h-4" /> Room Details
              </p>
              {match.roomId && (
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <Lock className="w-3 h-3" /> Room ID
                  </span>
                  <div className="flex items-center gap-2">
                    <span
                      className="font-mono font-bold text-foreground text-sm"
                      data-ocid="match_detail.room_id"
                    >
                      {match.roomId}
                    </span>
                    <CopyButton value={match.roomId} label="Room ID" />
                  </div>
                </div>
              )}
              {match.roomPassword && (
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <Lock className="w-3 h-3" /> Password
                  </span>
                  <div className="flex items-center gap-2">
                    <span
                      className="font-mono font-bold text-foreground text-sm"
                      data-ocid="match_detail.room_password"
                    >
                      {match.roomPassword}
                    </span>
                    <CopyButton value={match.roomPassword} label="Password" />
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Join Section */}
        {isJoinable && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
            className="flex flex-col gap-3"
          >
            {/* Already Joined */}
            {alreadyJoined ? (
              <div
                data-ocid="match_detail.already_joined"
                className="flex items-center justify-center gap-2 py-3 rounded-xl border border-green-500/30 bg-green-500/5"
              >
                <Check className="w-4 h-4 text-green-400" />
                <span className="font-display font-semibold text-green-400 text-sm">
                  Already Joined
                </span>
              </div>
            ) : !isAuthenticated ? (
              <NeonButton
                size="lg"
                className="w-full"
                onClick={login}
                data-ocid="match_detail.login_button"
              >
                Login to Join
              </NeonButton>
            ) : hasInsufficientBalance && !showForm ? (
              <div className="flex flex-col gap-2">
                <div
                  data-ocid="match_detail.insufficient_balance"
                  className="flex items-center gap-2 p-3 rounded-xl border border-destructive/30 bg-destructive/5"
                >
                  <AlertCircle className="w-4 h-4 text-destructive shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-display font-semibold text-destructive">
                      Insufficient Balance
                    </p>
                    <p className="text-xs text-muted-foreground">
                      You have Rs. {walletBalance} · Need Rs. {match.entryFee}
                    </p>
                  </div>
                </div>
                <NeonButton
                  size="lg"
                  variant="secondary"
                  className="w-full"
                  onClick={() => navigate({ to: "/wallet" })}
                  data-ocid="match_detail.add_balance_button"
                >
                  <Wallet className="w-4 h-4" /> Add Balance
                </NeonButton>
              </div>
            ) : !showForm ? (
              <div className="flex flex-col gap-2">
                {isAuthenticated && (
                  <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-card border border-border">
                    <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                      <Wallet className="w-3.5 h-3.5" /> Wallet Balance
                    </span>
                    <span className="font-mono font-bold text-primary text-sm">
                      Rs. {walletBalance}
                    </span>
                  </div>
                )}
                <NeonButton
                  size="lg"
                  className="w-full"
                  onClick={handleOpenForm}
                  data-ocid="match_detail.join_button"
                >
                  <Trophy className="w-4 h-4" />
                  Join Match — Rs. {match.entryFee}
                </NeonButton>
              </div>
            ) : (
              /* Join Form */
              <AnimatePresence>
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="border-glow rounded-xl bg-card p-4 flex flex-col gap-3"
                  data-ocid="match_detail.join_form"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-display font-bold text-foreground text-sm">
                      Enter Your Details
                    </h3>
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-primary/10 border border-primary/20">
                      <Wallet className="w-3 h-3 text-primary" />
                      <span className="font-mono text-xs font-bold text-primary">
                        Rs. {walletBalance}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <input
                      data-ocid="match_detail.name_input"
                      type="text"
                      placeholder="In-game Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-secondary border border-border rounded-lg px-3 py-2.5 text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-smooth"
                    />
                    <input
                      data-ocid="match_detail.uid_input"
                      type="text"
                      placeholder="Free Fire UID"
                      value={uid}
                      onChange={(e) => setUid(e.target.value)}
                      className="w-full bg-secondary border border-border rounded-lg px-3 py-2.5 text-sm font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-smooth"
                    />
                    <input
                      data-ocid="match_detail.contact_input"
                      type="tel"
                      placeholder="WhatsApp / Phone"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      className="w-full bg-secondary border border-border rounded-lg px-3 py-2.5 text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-smooth"
                    />
                  </div>

                  {/* Entry fee confirmation */}
                  <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-primary/5 border border-primary/20">
                    <span className="text-xs text-muted-foreground">
                      Entry Fee to Deduct
                    </span>
                    <span className="font-mono font-bold text-primary text-sm">
                      Rs. {match.entryFee}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <NeonButton
                      variant="secondary"
                      className="flex-1"
                      onClick={() => setShowForm(false)}
                      data-ocid="match_detail.cancel_button"
                    >
                      Cancel
                    </NeonButton>
                    <NeonButton
                      className="flex-1"
                      onClick={handleJoin}
                      isLoading={joinMatch.isPending}
                      data-ocid="match_detail.confirm_button"
                    >
                      Confirm Payment
                    </NeonButton>
                  </div>
                </motion.div>
              </AnimatePresence>
            )}
          </motion.div>
        )}
      </div>
    </>
  );
}
