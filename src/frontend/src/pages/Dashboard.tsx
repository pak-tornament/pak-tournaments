import { LoadingSpinner } from "@/components/LoadingSpinner";
import { MatchCard } from "@/components/MatchCard";
import { NeonButton } from "@/components/NeonButton";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";
import {
  useMyMatches,
  useMyProfile,
  useMyTransactions,
  useMyWinnings,
  useRegisterUser,
  useUpdateProfile,
} from "@/hooks/useBackend";
import { cn } from "@/lib/utils";
import type { Match, Transaction } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import {
  CalendarDays,
  Edit2,
  Gamepad2,
  History,
  KeyRound,
  ShieldCheck,
  Trophy,
  User,
  Wallet,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

// ────────────────────────── Countdown ──────────────────────────
function useCountdown(targetMs: number) {
  const [diff, setDiff] = useState(() => Math.max(0, targetMs - Date.now()));
  useEffect(() => {
    if (diff <= 0) return;
    const id = setInterval(() => {
      const next = Math.max(0, targetMs - Date.now());
      setDiff(next);
      if (next === 0) clearInterval(id);
    }, 1000);
    return () => clearInterval(id);
  }, [targetMs, diff]);
  const h = Math.floor(diff / 3_600_000);
  const m = Math.floor((diff % 3_600_000) / 60_000);
  const s = Math.floor((diff % 60_000) / 1000);
  if (diff <= 0) return null;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

// ────────────────────────── UpcomingMatchRow ──────────────────────────
function UpcomingMatchRow({
  match,
  index,
  onClick,
}: { match: Match; index: number; onClick: () => void }) {
  const countdown = useCountdown(match.startTime);
  return (
    <div
      data-ocid={`dashboard.upcoming.item.${index}`}
      className="rounded-xl bg-card border border-border overflow-hidden"
    >
      <button
        type="button"
        onClick={onClick}
        className="w-full text-left p-4 hover:bg-secondary/40 transition-smooth active:scale-[0.99]"
      >
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="min-w-0">
            <span
              className={cn(
                "font-mono text-[10px] font-semibold tracking-widest uppercase block mb-0.5",
                match.matchType === "BR" ? "text-orange-400" : "text-primary",
              )}
            >
              {match.matchType} Match
            </span>
            <h3 className="font-display font-bold text-foreground text-sm leading-tight truncate">
              {match.name}
            </h3>
          </div>
          <Badge
            variant="outline"
            className={cn(
              "shrink-0 text-[10px] font-semibold px-2 py-0.5 border rounded-full",
              match.status === "live"
                ? "border-green-500/60 text-green-400 bg-green-500/10 animate-pulse"
                : match.status === "upcoming"
                  ? "border-primary/40 text-primary bg-primary/10"
                  : "border-muted-foreground/40 text-muted-foreground bg-muted/20",
            )}
          >
            {match.status === "live"
              ? "LIVE"
              : match.status === "upcoming"
                ? "Upcoming"
                : "Ended"}
          </Badge>
        </div>
        {/* Countdown */}
        {countdown && match.status === "upcoming" && (
          <div className="flex items-center gap-1.5 mb-2">
            <CalendarDays className="w-3 h-3 text-muted-foreground" />
            <span className="font-mono text-xs text-muted-foreground">
              Starts in
            </span>
            <span className="font-mono text-xs font-bold text-primary text-glow">
              {countdown}
            </span>
          </div>
        )}
        {/* Room details */}
        {match.roomId && (
          <div className="mt-2 rounded-lg bg-secondary/60 border border-primary/20 p-2.5 flex flex-col gap-1">
            <div className="flex items-center gap-1.5">
              <Gamepad2 className="w-3 h-3 text-primary" />
              <span className="font-mono text-[10px] text-muted-foreground">
                Room ID
              </span>
              <span className="font-mono text-xs font-bold text-foreground">
                {match.roomId}
              </span>
            </div>
            {match.roomPassword && (
              <div className="flex items-center gap-1.5">
                <KeyRound className="w-3 h-3 text-primary" />
                <span className="font-mono text-[10px] text-muted-foreground">
                  Password
                </span>
                <span className="font-mono text-xs font-bold text-primary">
                  {match.roomPassword}
                </span>
              </div>
            )}
          </div>
        )}
        <div className="flex items-center justify-between mt-2 pt-2 border-t border-border">
          <span className="font-mono text-xs text-muted-foreground">
            Entry: Rs. {match.entryFee}
          </span>
          <span className="font-mono text-xs text-muted-foreground">
            1st: Rs. {match.prizeStructure.first}
          </span>
        </div>
      </button>
    </div>
  );
}

// ────────────────────────── HistoryRow ──────────────────────────
function HistoryRow({
  match,
  index,
  onClick,
}: { match: Match; index: number; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-ocid={`dashboard.history.item.${index}`}
      className="w-full text-left rounded-xl bg-card border border-border p-4 hover:bg-secondary/40 transition-smooth active:scale-[0.99] flex items-center gap-3"
    >
      <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center shrink-0">
        <History className="w-4 h-4 text-muted-foreground" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-display font-semibold text-foreground text-sm truncate">
          {match.name}
        </p>
        <p className="font-mono text-xs text-muted-foreground">
          {match.matchType} ·{" "}
          {new Date(match.startTime).toLocaleDateString("en-PK", {
            day: "numeric",
            month: "short",
          })}
        </p>
      </div>
      <Badge
        variant="outline"
        className="shrink-0 text-[10px] font-semibold px-2 py-0.5 border rounded-full border-muted-foreground/40 text-muted-foreground bg-muted/20"
      >
        {match.status === "cancelled" ? "Cancelled" : "Completed"}
      </Badge>
    </button>
  );
}

// ────────────────────────── WinningRow ──────────────────────────
function WinningRow({ tx, index }: { tx: Transaction; index: number }) {
  const isCredit = tx.txType === "credit";
  return (
    <div
      data-ocid={`dashboard.winnings.item.${index}`}
      className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border"
    >
      <div
        className={cn(
          "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
          isCredit ? "bg-primary/10" : "bg-destructive/10",
        )}
      >
        <Trophy
          className={cn(
            "w-4 h-4",
            isCredit ? "text-yellow-400" : "text-destructive",
          )}
        />
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-display text-sm text-foreground truncate">
          {tx.description}
        </p>
        <p className="font-mono text-[10px] text-muted-foreground">
          {new Date(Number(tx.createdAt) / 1_000_000).toLocaleDateString(
            "en-PK",
            { day: "numeric", month: "short", year: "numeric" },
          )}
        </p>
      </div>
      <span
        className={cn(
          "font-mono font-bold text-sm shrink-0",
          isCredit ? "text-primary text-glow" : "text-destructive",
        )}
      >
        {isCredit ? "+" : "-"}Rs. {tx.amount}
      </span>
    </div>
  );
}

// ────────────────────────── ProfileForm ──────────────────────────
interface ProfileFormProps {
  initialName?: string;
  initialUid?: string;
  initialContact?: string;
  isNew?: boolean;
  onSubmit: (name: string, uid: string, contact: string) => void;
  onCancel?: () => void;
  isLoading: boolean;
}

function ProfileForm({
  initialName = "",
  initialUid = "",
  initialContact = "",
  isNew = false,
  onSubmit,
  onCancel,
  isLoading,
}: ProfileFormProps) {
  const [name, setName] = useState(initialName);
  const [uid, setUid] = useState(initialUid);
  const [contact, setContact] = useState(initialContact);
  const valid = name.trim() && uid.trim() && contact.trim();

  return (
    <form
      data-ocid={isNew ? "dashboard.register_form" : "dashboard.edit_form"}
      onSubmit={(e) => {
        e.preventDefault();
        if (valid) onSubmit(name.trim(), uid.trim(), contact.trim());
      }}
      className="flex flex-col gap-4"
    >
      <div className="space-y-1.5">
        <Label
          htmlFor="pf-name"
          className="text-xs font-display text-muted-foreground"
        >
          In-Game Name
        </Label>
        <Input
          id="pf-name"
          data-ocid="dashboard.name_input"
          placeholder="Your Free Fire name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="bg-card border-border font-body text-sm"
          required
        />
      </div>
      <div className="space-y-1.5">
        <Label
          htmlFor="pf-uid"
          className="text-xs font-display text-muted-foreground"
        >
          Free Fire UID
        </Label>
        <Input
          id="pf-uid"
          data-ocid="dashboard.uid_input"
          placeholder="e.g. 1234567890"
          value={uid}
          onChange={(e) => setUid(e.target.value)}
          className="bg-card border-border font-mono text-sm"
          required
        />
      </div>
      <div className="space-y-1.5">
        <Label
          htmlFor="pf-contact"
          className="text-xs font-display text-muted-foreground"
        >
          Contact (WhatsApp)
        </Label>
        <Input
          id="pf-contact"
          data-ocid="dashboard.contact_input"
          placeholder="+92 3XX XXXXXXX"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          className="bg-card border-border font-body text-sm"
          required
        />
      </div>
      <div className="flex gap-2 pt-1">
        <NeonButton
          type="submit"
          className="flex-1"
          isLoading={isLoading}
          disabled={!valid}
          data-ocid={
            isNew ? "dashboard.register_submit_button" : "dashboard.save_button"
          }
        >
          {isNew ? "Create Profile" : "Save Changes"}
        </NeonButton>
        {onCancel && (
          <NeonButton
            type="button"
            variant="secondary"
            onClick={onCancel}
            data-ocid="dashboard.cancel_button"
          >
            Cancel
          </NeonButton>
        )}
      </div>
    </form>
  );
}

// ────────────────────────── Tabs ──────────────────────────
type TabId = "matches" | "history" | "winnings";

const TABS: { id: TabId; label: string; icon: React.ElementType }[] = [
  { id: "matches", label: "My Matches", icon: Gamepad2 },
  { id: "history", label: "History", icon: History },
  { id: "winnings", label: "Winnings", icon: Trophy },
];

// ────────────────────────── Dashboard ──────────────────────────
export default function Dashboard() {
  const { isAuthenticated, isLoading: authLoading, login } = useAuth();
  const { data: profile, isLoading: profileLoading } = useMyProfile();
  const { data: allMatches = [], isLoading: matchesLoading } = useMyMatches();
  const { data: transactions = [], isLoading: txLoading } = useMyTransactions();
  const { data: winnings = 0 } = useMyWinnings();
  const registerUser = useRegisterUser();
  const updateProfile = useUpdateProfile();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<TabId>("matches");
  const [editMode, setEditMode] = useState(false);

  const upcomingMatches = allMatches.filter(
    (m) => m.status === "upcoming" || m.status === "live",
  );
  const historyMatches = allMatches.filter(
    (m) => m.status === "completed" || m.status === "cancelled",
  );
  const winningTxs = transactions.filter((t) => t.txType === "credit");

  // ── Unauthenticated ──
  if (authLoading) {
    return (
      <LoadingSpinner
        size="lg"
        className="min-h-[60vh]"
        label="Loading…"
        data-ocid="dashboard.loading_state"
      />
    );
  }

  if (!isAuthenticated) {
    return (
      <div
        data-ocid="dashboard.login_empty_state"
        className="flex flex-col items-center justify-center min-h-[60vh] gap-5 text-center px-6"
      >
        <div className="w-20 h-20 rounded-2xl border-glow bg-primary/10 flex items-center justify-center pulse-glow">
          <ShieldCheck className="w-10 h-10 text-primary" />
        </div>
        <div>
          <h2 className="font-display font-bold text-foreground text-xl mb-1">
            Login to View Dashboard
          </h2>
          <p className="text-muted-foreground text-sm max-w-xs">
            Track your matches, winnings, and tournament history.
          </p>
        </div>
        <NeonButton
          size="lg"
          onClick={login}
          data-ocid="dashboard.login_button"
        >
          Login with Internet Identity
        </NeonButton>
      </div>
    );
  }

  // ── New user, no profile ──
  if (!profileLoading && !profile) {
    return (
      <div
        data-ocid="dashboard.create_profile_panel"
        className="flex flex-col gap-4 py-4 animate-fade-in"
      >
        <div className="flex flex-col items-center gap-3 text-center py-4">
          <div className="w-16 h-16 rounded-2xl border-glow bg-primary/10 flex items-center justify-center">
            <User className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h2 className="font-display font-bold text-foreground text-lg">
              Create Your Profile
            </h2>
            <p className="text-muted-foreground text-xs mt-1">
              One-time setup to join tournaments
            </p>
          </div>
        </div>
        <div className="rounded-xl border-glow bg-card p-5">
          <ProfileForm
            isNew
            isLoading={registerUser.isPending}
            onSubmit={(name, uid, contact) =>
              registerUser.mutate({ name, uid, contact })
            }
          />
        </div>
      </div>
    );
  }

  // ── Loading profile ──
  if (profileLoading) {
    return (
      <LoadingSpinner
        size="lg"
        className="min-h-[60vh]"
        label="Loading profile…"
        data-ocid="dashboard.profile_loading_state"
      />
    );
  }

  // ── Main dashboard ──
  return (
    <div className="flex flex-col gap-5 py-2 animate-fade-in">
      {/* ── Profile Card ── */}
      <div
        data-ocid="dashboard.profile_card"
        className="rounded-xl border-glow bg-card p-4"
      >
        {editMode ? (
          <>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-foreground text-sm">
                Edit Profile
              </h3>
              <button
                type="button"
                onClick={() => setEditMode(false)}
                data-ocid="dashboard.close_button"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <ProfileForm
              initialName={profile?.name}
              initialUid={profile?.uid}
              initialContact={profile?.contact}
              isLoading={updateProfile.isPending}
              onSubmit={(name, uid, contact) => {
                updateProfile.mutate(
                  { name, uid, contact },
                  { onSuccess: () => setEditMode(false) },
                );
              }}
              onCancel={() => setEditMode(false)}
            />
          </>
        ) : (
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-xl font-display font-bold text-primary shrink-0">
              {profile?.name?.[0]?.toUpperCase() ?? "?"}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-display font-bold text-foreground truncate">
                {profile?.name}
              </p>
              <p className="font-mono text-xs text-muted-foreground truncate">
                UID: {profile?.uid}
              </p>
              <p className="font-body text-xs text-muted-foreground truncate">
                {profile?.contact}
              </p>
            </div>
            <div className="flex flex-col items-end gap-2 shrink-0">
              {profile?.role === "admin" && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold border border-primary/40 text-primary bg-primary/10">
                  Admin
                </span>
              )}
              <button
                type="button"
                onClick={() => setEditMode(true)}
                data-ocid="dashboard.edit_button"
                className="flex items-center gap-1 text-xs font-display text-muted-foreground hover:text-primary transition-colors"
              >
                <Edit2 className="w-3 h-3" />
                Edit
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ── Stats Row ── */}
      <div className="grid grid-cols-3 gap-2.5">
        {[
          {
            label: "Joined",
            value: allMatches.length,
            icon: Gamepad2,
            color: "text-primary",
            ocid: "dashboard.stats.matches",
          },
          {
            label: "Won",
            value: `Rs.${winnings}`,
            icon: Trophy,
            color: "text-yellow-400",
            ocid: "dashboard.stats.winnings",
          },
          {
            label: "Wallet",
            value: `Rs.${profile?.walletBalance ?? 0}`,
            icon: Wallet,
            color: "text-green-400",
            ocid: "dashboard.stats.wallet",
          },
        ].map((s) => (
          <div
            key={s.label}
            data-ocid={s.ocid}
            className="border border-border rounded-xl bg-card p-3 flex flex-col gap-1.5"
          >
            <s.icon className={`w-4 h-4 ${s.color}`} />
            <p className={`font-mono font-bold text-sm ${s.color}`}>
              {s.value}
            </p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      {/* ── Quick Actions ── */}
      <div className="flex gap-2">
        <NeonButton
          variant="secondary"
          className="flex-1"
          onClick={() => navigate({ to: "/wallet" })}
          data-ocid="dashboard.wallet_button"
        >
          <Wallet className="w-4 h-4" /> Wallet
        </NeonButton>
        {profile?.role === "admin" && (
          <NeonButton
            className="flex-1"
            onClick={() => navigate({ to: "/admin" })}
            data-ocid="dashboard.admin_button"
          >
            <ShieldCheck className="w-4 h-4" /> Admin Panel
          </NeonButton>
        )}
      </div>

      {/* ── Tabs ── */}
      <div className="rounded-xl border border-border overflow-hidden bg-card">
        {/* Tab Headers */}
        <div role="tablist" className="grid grid-cols-3 border-b border-border">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              data-ocid={`dashboard.${tab.id}_tab`}
              className={cn(
                "flex items-center justify-center gap-1.5 py-3 text-xs font-display font-semibold transition-smooth",
                activeTab === tab.id
                  ? "text-primary border-b-2 border-primary bg-primary/5"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <tab.icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-4">
          {/* ── My Matches ── */}
          {activeTab === "matches" && (
            <div data-ocid="dashboard.matches_panel">
              {matchesLoading ? (
                <LoadingSpinner
                  size="sm"
                  className="py-8"
                  data-ocid="dashboard.matches_loading_state"
                />
              ) : upcomingMatches.length === 0 ? (
                <div
                  data-ocid="dashboard.matches_empty_state"
                  className="flex flex-col items-center gap-3 py-8 text-center"
                >
                  <Gamepad2 className="w-10 h-10 text-muted-foreground/30" />
                  <p className="text-sm text-muted-foreground font-display">
                    No active matches
                  </p>
                  <NeonButton
                    size="sm"
                    variant="ghost"
                    onClick={() => navigate({ to: "/" })}
                    data-ocid="dashboard.browse_button"
                  >
                    Browse Tournaments
                  </NeonButton>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {upcomingMatches.map((match, i) => (
                    <UpcomingMatchRow
                      key={match.id}
                      match={match}
                      index={i + 1}
                      onClick={() =>
                        navigate({
                          to: "/match/$id",
                          params: { id: String(match.id) },
                        })
                      }
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ── Match History ── */}
          {activeTab === "history" && (
            <div data-ocid="dashboard.history_panel">
              {matchesLoading ? (
                <LoadingSpinner
                  size="sm"
                  className="py-8"
                  data-ocid="dashboard.history_loading_state"
                />
              ) : historyMatches.length === 0 ? (
                <div
                  data-ocid="dashboard.history_empty_state"
                  className="flex flex-col items-center gap-3 py-8 text-center"
                >
                  <History className="w-10 h-10 text-muted-foreground/30" />
                  <p className="text-sm text-muted-foreground font-display">
                    No match history yet
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-2.5">
                  {historyMatches.map((match, i) => (
                    <HistoryRow
                      key={match.id}
                      match={match}
                      index={i + 1}
                      onClick={() =>
                        navigate({
                          to: "/match/$id",
                          params: { id: String(match.id) },
                        })
                      }
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ── Winnings ── */}
          {activeTab === "winnings" && (
            <div
              data-ocid="dashboard.winnings_panel"
              className="flex flex-col gap-4"
            >
              {/* Total winnings banner */}
              <div className="rounded-xl border-glow bg-primary/5 p-5 flex flex-col items-center gap-1 text-center">
                <Trophy className="w-7 h-7 text-yellow-400 mb-1" />
                <p className="text-xs font-display text-muted-foreground uppercase tracking-widest">
                  Total Winnings
                </p>
                <p
                  className="font-mono font-bold text-3xl text-primary text-glow"
                  data-ocid="dashboard.total_winnings_display"
                >
                  Rs. {winnings}
                </p>
              </div>

              {/* Transactions list */}
              {txLoading ? (
                <LoadingSpinner
                  size="sm"
                  className="py-6"
                  data-ocid="dashboard.winnings_loading_state"
                />
              ) : winningTxs.length === 0 ? (
                <div
                  data-ocid="dashboard.winnings_empty_state"
                  className="flex flex-col items-center gap-3 py-6 text-center"
                >
                  <Trophy className="w-10 h-10 text-muted-foreground/30" />
                  <p className="text-sm text-muted-foreground font-display">
                    No winnings yet — keep fighting!
                  </p>
                  <NeonButton
                    size="sm"
                    variant="ghost"
                    onClick={() => navigate({ to: "/" })}
                    data-ocid="dashboard.browse_winnings_button"
                  >
                    Join a Tournament
                  </NeonButton>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  {winningTxs.map((tx, i) => (
                    <WinningRow key={tx.id} tx={tx} index={i + 1} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
