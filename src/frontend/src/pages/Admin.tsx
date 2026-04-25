import { LoadingSpinner } from "@/components/LoadingSpinner";
import { NeonButton } from "@/components/NeonButton";
import { useAuth } from "@/hooks/useAuth";
import {
  useAdminAddMatch,
  useAdminListUsers,
  useAdminMarkWinners,
  useAdminSetUserActive,
  useAdminUploadRoomDetails,
  useMatches,
  useMyProfile,
} from "@/hooks/useBackend";
import type { Match, MatchType, UserProfile } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import {
  Calendar,
  ChevronDown,
  ChevronUp,
  Crown,
  Home,
  Plus,
  Shield,
  ShieldCheck,
  ShieldOff,
  Trophy,
  Upload,
  User,
  Users,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type AdminTab = "matches" | "users" | "add";

const STATUS_BADGE: Record<Match["status"], string> = {
  upcoming: "text-primary border-primary/40 bg-primary/10",
  live: "text-green-400 border-green-400/40 bg-green-400/10",
  completed: "text-muted-foreground border-border bg-secondary",
  cancelled: "text-destructive border-destructive/40 bg-destructive/10",
};

const TYPE_BADGE: Record<MatchType, string> = {
  BR: "text-amber-400 border-amber-400/40 bg-amber-400/10",
  CS: "text-purple-400 border-purple-400/40 bg-purple-400/10",
};

export default function Admin() {
  const { isAuthenticated } = useAuth();
  const { data: profile, isLoading: profileLoading } = useMyProfile();
  const navigate = useNavigate();
  const [tab, setTab] = useState<AdminTab>("matches");

  if (profileLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <LoadingSpinner size="lg" data-ocid="admin.loading_state" />
      </div>
    );
  }

  if (!isAuthenticated || profile?.role !== "admin") {
    return (
      <div
        data-ocid="admin.empty_state"
        className="flex flex-col items-center justify-center min-h-[70vh] gap-6 text-center px-6"
      >
        <div className="w-20 h-20 rounded-2xl bg-destructive/10 border border-destructive/30 flex items-center justify-center">
          <ShieldOff className="w-10 h-10 text-destructive" />
        </div>
        <div className="flex flex-col gap-2">
          <h2 className="font-display font-bold text-foreground text-2xl">
            Access Denied
          </h2>
          <p className="text-sm text-muted-foreground max-w-xs">
            {!isAuthenticated
              ? "You must be logged in to access the admin panel."
              : "You do not have administrator privileges to view this page."}
          </p>
        </div>
        <NeonButton
          variant="secondary"
          onClick={() => navigate({ to: "/" })}
          data-ocid="admin.home_button"
        >
          <Home className="w-4 h-4" /> Back to Home
        </NeonButton>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 py-2 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-3 px-1">
        <div className="w-9 h-9 rounded-xl border-glow bg-primary/10 flex items-center justify-center shrink-0">
          <ShieldCheck className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h1 className="font-display font-bold text-foreground text-lg leading-tight text-glow">
            Admin Panel
          </h1>
          <p className="text-xs text-muted-foreground font-mono">
            Pak Tournaments Control Centre
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div
        className="flex gap-1 bg-card border border-border rounded-xl p-1"
        data-ocid="admin.tabs"
      >
        {(
          [
            { key: "matches", label: "Matches", icon: Trophy },
            { key: "users", label: "Users", icon: Users },
            { key: "add", label: "Add Match", icon: Plus },
          ] as { key: AdminTab; label: string; icon: typeof Trophy }[]
        ).map((t) => (
          <button
            key={t.key}
            type="button"
            data-ocid={`admin.${t.key}_tab`}
            onClick={() => setTab(t.key)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-display font-semibold transition-smooth ${
              tab === t.key
                ? "bg-primary/20 text-primary shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
            }`}
          >
            <t.icon className="w-3.5 h-3.5" />
            {t.label}
          </button>
        ))}
      </div>

      {tab === "matches" && <AdminMatches />}
      {tab === "users" && <AdminUsers />}
      {tab === "add" && <AdminAddMatch />}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Admin Matches                                                        */
/* ------------------------------------------------------------------ */
function AdminMatches() {
  const { data: matches = [], isLoading } = useMatches();
  const uploadRoom = useAdminUploadRoomDetails();
  const markWinners = useAdminMarkWinners();

  const [openRoomId, setOpenRoomId] = useState<number | null>(null);
  const [openWinnersId, setOpenWinnersId] = useState<number | null>(null);
  const [roomForms, setRoomForms] = useState<
    Record<number, { roomId: string; password: string }>
  >({});
  const [winnerForms, setWinnerForms] = useState<
    Record<number, { first: string; second: string }>
  >({});

  if (isLoading)
    return (
      <LoadingSpinner
        size="md"
        className="py-8"
        data-ocid="admin.matches_loading_state"
      />
    );

  if (matches.length === 0) {
    return (
      <div
        data-ocid="admin.matches_empty_state"
        className="rounded-xl bg-card border border-border p-10 flex flex-col items-center gap-3"
      >
        <Trophy className="w-10 h-10 text-muted-foreground/25" />
        <p className="text-sm text-muted-foreground font-display">
          No matches yet
        </p>
      </div>
    );
  }

  const getRoomForm = (match: Match) =>
    roomForms[match.id] ?? {
      roomId: match.roomId ?? "",
      password: match.roomPassword ?? "",
    };

  const getWinnerForm = (id: number) =>
    winnerForms[id] ?? { first: "", second: "" };

  return (
    <div className="flex flex-col gap-3">
      {matches.map((match, i) => {
        const isRoomOpen = openRoomId === match.id;
        const isWinnersOpen = openWinnersId === match.id;
        const roomForm = getRoomForm(match);
        const winnerForm = getWinnerForm(match.id);

        return (
          <div
            key={match.id}
            data-ocid={`admin.match.item.${i + 1}`}
            className="rounded-xl bg-card border border-border overflow-hidden"
          >
            {/* Match info bar */}
            <div className="flex items-start gap-3 p-4">
              <div className="flex flex-col gap-1 min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={`text-xs font-mono font-bold border rounded-full px-2 py-0.5 ${TYPE_BADGE[match.matchType]}`}
                  >
                    {match.matchType}
                  </span>
                  <span
                    className={`text-xs font-mono border rounded-full px-2 py-0.5 ${STATUS_BADGE[match.status]}`}
                  >
                    {match.status}
                  </span>
                  <span className="text-xs font-mono text-muted-foreground">
                    #{match.id}
                  </span>
                </div>
                <p className="font-display font-bold text-foreground text-sm leading-tight">
                  {match.name}
                </p>
                <div className="flex items-center gap-3 text-xs text-muted-foreground font-mono flex-wrap">
                  <span>Entry: Rs.{match.entryFee}</span>
                  <span className="text-primary/60">
                    🏆 Rs.{match.prizeStructure.first} / Rs.
                    {match.prizeStructure.second}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    {match.participantCount}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground font-mono">
                  <Calendar className="w-3 h-3" />
                  {new Date(match.startTime).toLocaleString("en-PK", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-2 px-4 pb-3">
              <NeonButton
                size="sm"
                variant={isRoomOpen ? "primary" : "secondary"}
                className="flex-1"
                data-ocid={`admin.upload_room.${i + 1}`}
                onClick={() => {
                  setOpenRoomId(isRoomOpen ? null : match.id);
                  setOpenWinnersId(null);
                }}
              >
                <Upload className="w-3.5 h-3.5" />
                Room
                {isRoomOpen ? (
                  <ChevronUp className="w-3 h-3" />
                ) : (
                  <ChevronDown className="w-3 h-3" />
                )}
              </NeonButton>
              <NeonButton
                size="sm"
                variant={isWinnersOpen ? "primary" : "secondary"}
                className="flex-1"
                data-ocid={`admin.mark_winners.${i + 1}`}
                onClick={() => {
                  setOpenWinnersId(isWinnersOpen ? null : match.id);
                  setOpenRoomId(null);
                }}
              >
                <Trophy className="w-3.5 h-3.5" />
                Winners
                {isWinnersOpen ? (
                  <ChevronUp className="w-3 h-3" />
                ) : (
                  <ChevronDown className="w-3 h-3" />
                )}
              </NeonButton>
            </div>

            {/* Room Details Form */}
            {isRoomOpen && (
              <div
                className="border-t border-border bg-secondary/40 p-4 flex flex-col gap-3"
                data-ocid="admin.room_form"
              >
                <p className="text-xs font-display font-semibold text-primary">
                  Upload Room Details
                </p>
                <input
                  data-ocid="admin.room_id_input"
                  placeholder="Room ID"
                  value={roomForm.roomId}
                  onChange={(e) =>
                    setRoomForms((prev) => ({
                      ...prev,
                      [match.id]: { ...roomForm, roomId: e.target.value },
                    }))
                  }
                  className="bg-card border border-border rounded-lg px-3 py-2 text-sm font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-smooth w-full"
                />
                <input
                  data-ocid="admin.room_password_input"
                  placeholder="Room Password"
                  value={roomForm.password}
                  onChange={(e) =>
                    setRoomForms((prev) => ({
                      ...prev,
                      [match.id]: { ...roomForm, password: e.target.value },
                    }))
                  }
                  className="bg-card border border-border rounded-lg px-3 py-2 text-sm font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-smooth w-full"
                />
                <div className="flex gap-2">
                  <NeonButton
                    variant="secondary"
                    size="sm"
                    className="flex-1"
                    onClick={() => setOpenRoomId(null)}
                    data-ocid="admin.room_cancel_button"
                  >
                    Cancel
                  </NeonButton>
                  <NeonButton
                    size="sm"
                    className="flex-1"
                    isLoading={uploadRoom.isPending}
                    data-ocid="admin.room_submit_button"
                    onClick={async () => {
                      try {
                        await uploadRoom.mutateAsync({
                          matchId: match.id,
                          roomId: roomForm.roomId,
                          password: roomForm.password,
                        });
                        toast.success("Room details uploaded!");
                        setOpenRoomId(null);
                      } catch (err) {
                        toast.error(
                          err instanceof Error ? err.message : "Failed",
                        );
                      }
                    }}
                  >
                    <Upload className="w-3.5 h-3.5" /> Save
                  </NeonButton>
                </div>
              </div>
            )}

            {/* Winners Form */}
            {isWinnersOpen && (
              <div
                className="border-t border-border bg-secondary/40 p-4 flex flex-col gap-3"
                data-ocid="admin.winners_form"
              >
                <p className="text-xs font-display font-semibold text-primary">
                  Mark Winners
                </p>
                <label className="flex flex-col gap-1">
                  <span className="text-xs text-muted-foreground font-mono flex items-center gap-1">
                    <Crown className="w-3 h-3 text-amber-400" /> 1st Place UID
                  </span>
                  <input
                    data-ocid="admin.winner_first_input"
                    placeholder="Enter winner UID"
                    value={winnerForm.first}
                    onChange={(e) =>
                      setWinnerForms((prev) => ({
                        ...prev,
                        [match.id]: { ...winnerForm, first: e.target.value },
                      }))
                    }
                    className="bg-card border border-border rounded-lg px-3 py-2 text-sm font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-smooth w-full"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-xs text-muted-foreground font-mono flex items-center gap-1">
                    <Trophy className="w-3 h-3 text-muted-foreground" /> 2nd
                    Place UID
                  </span>
                  <input
                    data-ocid="admin.winner_second_input"
                    placeholder="Enter runner-up UID"
                    value={winnerForm.second}
                    onChange={(e) =>
                      setWinnerForms((prev) => ({
                        ...prev,
                        [match.id]: { ...winnerForm, second: e.target.value },
                      }))
                    }
                    className="bg-card border border-border rounded-lg px-3 py-2 text-sm font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-smooth w-full"
                  />
                </label>
                <div className="flex gap-2">
                  <NeonButton
                    variant="secondary"
                    size="sm"
                    className="flex-1"
                    onClick={() => setOpenWinnersId(null)}
                    data-ocid="admin.winners_cancel_button"
                  >
                    Cancel
                  </NeonButton>
                  <NeonButton
                    size="sm"
                    className="flex-1"
                    isLoading={markWinners.isPending}
                    data-ocid="admin.winners_confirm_button"
                    onClick={async () => {
                      if (!winnerForm.first || !winnerForm.second) {
                        toast.error("Enter both winner UIDs");
                        return;
                      }
                      try {
                        await markWinners.mutateAsync({
                          matchId: match.id,
                          first: winnerForm.first,
                          second: winnerForm.second,
                        });
                        toast.success("Winners marked!");
                        setOpenWinnersId(null);
                      } catch (err) {
                        toast.error(
                          err instanceof Error ? err.message : "Failed",
                        );
                      }
                    }}
                  >
                    <Crown className="w-3.5 h-3.5" /> Confirm
                  </NeonButton>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Admin Users                                                          */
/* ------------------------------------------------------------------ */
function AdminUsers() {
  const { data: users = [], isLoading } = useAdminListUsers();
  const setActive = useAdminSetUserActive();

  if (isLoading)
    return (
      <LoadingSpinner
        size="md"
        className="py-8"
        data-ocid="admin.users_loading_state"
      />
    );

  if (users.length === 0) {
    return (
      <div
        data-ocid="admin.users_empty_state"
        className="rounded-xl bg-card border border-border p-10 flex flex-col items-center gap-3"
      >
        <Users className="w-10 h-10 text-muted-foreground/25" />
        <p className="text-sm text-muted-foreground font-display">
          No users registered
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs text-muted-foreground font-mono px-1">
        {users.length} total user{users.length !== 1 ? "s" : ""}
      </p>
      {users.map((user, i) => (
        <UserRow
          key={user.id}
          user={user}
          index={i}
          onToggle={async () => {
            try {
              await setActive.mutateAsync({
                targetId: user.id,
                isActive: !user.isActive,
              });
              toast.success(
                `User ${user.isActive ? "deactivated" : "activated"}`,
              );
            } catch {
              toast.error("Failed to update user");
            }
          }}
          isToggling={setActive.isPending}
        />
      ))}
    </div>
  );
}

function UserRow({
  user,
  index,
  onToggle,
  isToggling,
}: {
  user: UserProfile;
  index: number;
  onToggle: () => Promise<void>;
  isToggling: boolean;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      data-ocid={`admin.user.item.${index + 1}`}
      className="rounded-xl bg-card border border-border overflow-hidden"
    >
      {/* Main row */}
      <button
        type="button"
        className="w-full flex items-center justify-between px-4 py-3 hover:bg-muted/20 transition-smooth text-left"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-secondary border border-border flex items-center justify-center shrink-0">
            {user.role === "admin" ? (
              <Shield className="w-4 h-4 text-primary" />
            ) : (
              <User className="w-4 h-4 text-muted-foreground" />
            )}
          </div>
          <div className="min-w-0">
            <p className="font-display font-semibold text-foreground text-sm truncate leading-tight">
              {user.name}
            </p>
            <p className="font-mono text-xs text-muted-foreground truncate">
              UID: {user.uid}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span
            className={`text-xs font-mono border rounded-full px-2 py-0.5 ${
              user.isActive
                ? "text-green-400 border-green-400/30 bg-green-400/10"
                : "text-muted-foreground border-border bg-secondary"
            }`}
          >
            {user.isActive ? "Active" : "Inactive"}
          </span>
          {expanded ? (
            <ChevronUp className="w-4 h-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          )}
        </div>
      </button>

      {/* Expanded details */}
      {expanded && (
        <div className="border-t border-border bg-secondary/30 px-4 py-3 flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            <div>
              <p className="text-muted-foreground">Contact</p>
              <p className="text-foreground truncate">{user.contact || "—"}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Role</p>
              <p
                className={
                  user.role === "admin" ? "text-primary" : "text-foreground"
                }
              >
                {user.role}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">Wallet</p>
              <p className="text-foreground">Rs.{user.walletBalance}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Joined</p>
              <p className="text-foreground">
                {new Date(user.createdAt).toLocaleDateString("en-PK", {
                  dateStyle: "medium",
                })}
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <NeonButton
              size="sm"
              variant={user.isActive ? "danger" : "secondary"}
              className="flex-1"
              data-ocid={`admin.toggle_user.${index + 1}`}
              isLoading={isToggling}
              onClick={async (e) => {
                e.stopPropagation();
                await onToggle();
              }}
            >
              {user.isActive ? (
                <>
                  <ShieldOff className="w-3.5 h-3.5" /> Deactivate
                </>
              ) : (
                <>
                  <ShieldCheck className="w-3.5 h-3.5" /> Activate
                </>
              )}
            </NeonButton>
            {user.role !== "admin" && (
              <NeonButton
                size="sm"
                variant="ghost"
                className="flex-1"
                data-ocid={`admin.grant_admin.${index + 1}`}
                onClick={(e) => {
                  e.stopPropagation();
                  toast.info(
                    "Grant admin: contact the canister owner to upgrade role",
                    { duration: 4000 },
                  );
                }}
              >
                <Shield className="w-3.5 h-3.5" /> Grant Admin
              </NeonButton>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Admin Add Match                                                      */
/* ------------------------------------------------------------------ */
const STATUS_OPTIONS: Match["status"][] = [
  "upcoming",
  "live",
  "completed",
  "cancelled",
];

function AdminAddMatch() {
  const addMatch = useAdminAddMatch();
  const [form, setForm] = useState({
    name: "",
    matchType: "BR" as MatchType,
    entryFee: "",
    prize1: "",
    prize2: "",
    startTime: "",
    status: "upcoming" as Match["status"],
  });

  const inputClass =
    "w-full bg-secondary border border-border rounded-lg px-3 py-2.5 text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/20 transition-smooth";

  const handleSubmit = async () => {
    if (
      !form.name.trim() ||
      !form.entryFee ||
      !form.prize1 ||
      !form.prize2 ||
      !form.startTime
    ) {
      toast.error("Please fill in all fields");
      return;
    }
    try {
      const id = await addMatch.mutateAsync({
        name: form.name.trim(),
        matchType: form.matchType,
        entryFee: Number(form.entryFee),
        prize1: Number(form.prize1),
        prize2: Number(form.prize2),
        startTime: new Date(form.startTime).getTime(),
      });
      toast.success(`Match #${id} created successfully!`);
      setForm({
        name: "",
        matchType: "BR",
        entryFee: "",
        prize1: "",
        prize2: "",
        startTime: "",
        status: "upcoming",
      });
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to create match",
      );
    }
  };

  return (
    <div className="border-glow rounded-xl bg-card p-4 flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center">
          <Plus className="w-4 h-4 text-primary" />
        </div>
        <h3 className="font-display font-bold text-foreground text-base">
          New Match
        </h3>
      </div>

      {/* Match Name */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="match-name"
          className="text-xs font-mono text-muted-foreground"
        >
          Match Name
        </label>
        <input
          id="match-name"
          data-ocid="admin.add_match_name"
          placeholder="e.g. Free Fire BR #1 — Solo Showdown"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className={inputClass}
        />
      </div>

      {/* Type selector */}
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-mono text-muted-foreground">
          Match Type
        </span>
        <div className="flex gap-2">
          {(["BR", "CS"] as MatchType[]).map((t) => (
            <button
              key={t}
              type="button"
              data-ocid={`admin.match_type_${t.toLowerCase()}`}
              onClick={() => setForm({ ...form, matchType: t })}
              className={`flex-1 py-2.5 rounded-lg text-sm font-mono font-bold border transition-smooth ${
                form.matchType === t
                  ? t === "BR"
                    ? "border-amber-400/60 bg-amber-400/15 text-amber-400"
                    : "border-purple-400/60 bg-purple-400/15 text-purple-400"
                  : "border-border bg-secondary text-muted-foreground hover:border-border/80 hover:text-foreground"
              }`}
            >
              {t === "BR" ? "⚔️ BR" : "🛡️ CS"}
            </button>
          ))}
        </div>
      </div>

      {/* Fees & Prizes */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="match-fee"
          className="text-xs font-mono text-muted-foreground"
        >
          Entry Fee (Rs.)
        </label>
        <input
          id="match-fee"
          data-ocid="admin.add_match_fee"
          type="number"
          placeholder="e.g. 30"
          min="0"
          value={form.entryFee}
          onChange={(e) => setForm({ ...form, entryFee: e.target.value })}
          className={inputClass}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="match-prize1"
            className="text-xs font-mono text-amber-400/80"
          >
            🥇 1st Prize (Rs.)
          </label>
          <input
            id="match-prize1"
            data-ocid="admin.add_match_prize1"
            type="number"
            placeholder="e.g. 300"
            min="0"
            value={form.prize1}
            onChange={(e) => setForm({ ...form, prize1: e.target.value })}
            className={inputClass}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="match-prize2"
            className="text-xs font-mono text-muted-foreground"
          >
            🥈 2nd Prize (Rs.)
          </label>
          <input
            id="match-prize2"
            data-ocid="admin.add_match_prize2"
            type="number"
            placeholder="e.g. 150"
            min="0"
            value={form.prize2}
            onChange={(e) => setForm({ ...form, prize2: e.target.value })}
            className={inputClass}
          />
        </div>
      </div>

      {/* Start Time */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="match-start-time"
          className="text-xs font-mono text-muted-foreground flex items-center gap-1"
        >
          <Calendar className="w-3 h-3" /> Start Time
        </label>
        <input
          id="match-start-time"
          data-ocid="admin.add_match_time"
          type="datetime-local"
          value={form.startTime}
          onChange={(e) => setForm({ ...form, startTime: e.target.value })}
          className={inputClass}
        />
      </div>

      {/* Status */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="match-status"
          className="text-xs font-mono text-muted-foreground"
        >
          Status
        </label>
        <select
          id="match-status"
          data-ocid="admin.add_match_status"
          value={form.status}
          onChange={(e) =>
            setForm({ ...form, status: e.target.value as Match["status"] })
          }
          className={`${inputClass} appearance-none cursor-pointer`}
        >
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s} className="bg-card text-foreground">
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <NeonButton
        size="lg"
        className="w-full mt-1"
        onClick={handleSubmit}
        isLoading={addMatch.isPending}
        data-ocid="admin.add_match_submit"
      >
        <Plus className="w-4 h-4" /> Create Match
      </NeonButton>
    </div>
  );
}
