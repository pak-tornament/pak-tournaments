import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, a as cn, f as useParams, g as useMatch, h as useMyProfile, i as useWalletBalance, k as useMyMatches, l as useAuth, m as useJoinMatch, d as useNavigate, e as LoadingSpinner, N as NeonButton, S as Swords, W as Wallet } from "./index-COalDqTA.js";
import { B as Badge } from "./badge-B_1T4fgL.js";
import { u as ue } from "./index-BK5s_BjD.js";
import { C as Crosshair } from "./crosshair-DmbVKNkq.js";
import { A as AnimatePresence, C as Copy } from "./index-DtRePK7M.js";
import { m as motion } from "./proxy-Bu4TTbiv.js";
import { A as ArrowLeft } from "./arrow-left-BmmbaWgI.js";
import { C as Clock } from "./clock-h1DXYn95.js";
import { U as Users } from "./users-Cp8FKFUd.js";
import { T as Trophy } from "./trophy-iFe78-nq.js";
import { K as KeyRound } from "./key-round-B-rLJOrs.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
const Check = createLucideIcon("check", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
];
const Sparkles = createLucideIcon("sparkles", __iconNode);
function useCountdown(targetTimestampMs) {
  const intervalRef = reactExports.useRef(null);
  const calc = reactExports.useCallback(() => {
    const now = Date.now();
    const diff = targetTimestampMs - now;
    if (diff <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        isExpired: true,
        totalSeconds: 0
      };
    }
    const totalSeconds = Math.floor(diff / 1e3);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor(totalSeconds % 86400 / 3600);
    const minutes = Math.floor(totalSeconds % 3600 / 60);
    const seconds = totalSeconds % 60;
    return { days, hours, minutes, seconds, isExpired: false, totalSeconds };
  }, [targetTimestampMs]);
  const [values, setValues] = reactExports.useState(calc);
  reactExports.useEffect(() => {
    setValues(calc());
    intervalRef.current = setInterval(() => {
      const next = calc();
      setValues(next);
      if (next.isExpired && intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }, 1e3);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [calc]);
  return values;
}
function Digit({ value, label }) {
  const padded = String(value).padStart(2, "0");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold text-primary text-glow tabular-nums leading-none", children: padded }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-widest mt-0.5", children: label })
  ] });
}
function Sep() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-bold text-primary/60 text-lg leading-none pb-3", children: ":" });
}
function CountdownTimer({
  targetTimestampMs,
  className,
  compact = false
}) {
  const { days, hours, minutes, seconds, isExpired } = useCountdown(targetTimestampMs);
  if (isExpired) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: cn("font-mono text-xs text-muted-foreground", className),
        children: "Match started"
      }
    );
  }
  if (compact) {
    const display = days > 0 ? `${days}d ${String(hours).padStart(2, "0")}h` : `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: cn(
          "font-mono text-sm font-semibold text-primary text-glow tabular-nums",
          className
        ),
        children: display
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("flex items-end gap-1.5", className), children: [
    days > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Digit, { value: days, label: "Days" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Sep, {})
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Digit, { value: hours, label: "Hrs" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Sep, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Digit, { value: minutes, label: "Min" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Sep, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Digit, { value: seconds, label: "Sec" })
  ] });
}
function CopyButton({ value, label }) {
  const [copied, setCopied] = reactExports.useState(false);
  const handleCopy = reactExports.useCallback(() => {
    navigator.clipboard.writeText(value).then(() => {
      setCopied(true);
      ue.success(`${label} copied!`);
      setTimeout(() => setCopied(false), 2e3);
    });
  }, [value, label]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick: handleCopy,
      "aria-label": `Copy ${label}`,
      className: "p-1.5 rounded-md bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 transition-smooth active:scale-90",
      children: copied ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-3.5 h-3.5" })
    }
  );
}
function SuccessOverlay({
  match,
  onClose
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      className: "fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-sm p-4",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { scale: 0.85, y: 24 },
          animate: { scale: 1, y: 0 },
          exit: { scale: 0.9, opacity: 0 },
          transition: { type: "spring", stiffness: 260, damping: 22 },
          className: "w-full max-w-sm border-glow rounded-2xl bg-card p-6 flex flex-col items-center gap-4 text-center",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { scale: 0 },
                animate: { scale: 1 },
                transition: {
                  delay: 0.15,
                  type: "spring",
                  stiffness: 300,
                  damping: 18
                },
                className: "w-16 h-16 rounded-full bg-primary/15 border-2 border-primary/60 flex items-center justify-center glow-cyan",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-8 h-8 text-primary" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 8 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.25 },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 mb-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4 text-yellow-400" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-black text-foreground text-xl", children: "Joined Successfully!" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4 text-yellow-400" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm font-body", children: [
                    "You're in for",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-semibold", children: match.name })
                  ] })
                ]
              }
            ) }),
            match.roomId || match.roomPassword ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 8 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.35 },
                className: "w-full border border-primary/30 rounded-xl bg-primary/5 p-4 text-left",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-semibold text-primary text-xs mb-3 flex items-center gap-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(KeyRound, { className: "w-3.5 h-3.5" }),
                    " Room Details"
                  ] }),
                  match.roomId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3 h-3" }),
                      " Room ID"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "font-mono font-bold text-foreground text-sm",
                          "data-ocid": "match_detail.room_id",
                          children: match.roomId
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CopyButton, { value: match.roomId, label: "Room ID" })
                    ] })
                  ] }),
                  match.roomPassword && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3 h-3" }),
                      " Password"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "font-mono font-bold text-foreground text-sm",
                          "data-ocid": "match_detail.room_password",
                          children: match.roomPassword
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CopyButton, { value: match.roomPassword, label: "Password" })
                    ] })
                  ] })
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 8 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.35 },
                className: "w-full border border-border rounded-xl bg-secondary/40 p-4 text-left",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1.5 mb-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5" }),
                    " Starts in"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CountdownTimer, { targetTimestampMs: match.startTime, compact: true }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-2", children: "Room ID & Password will appear here when available." })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              NeonButton,
              {
                size: "lg",
                className: "w-full",
                onClick: onClose,
                "data-ocid": "match_detail.success_close_button",
                children: "Awesome, Let's Go!"
              }
            )
          ]
        }
      )
    }
  );
}
function MatchDetail() {
  const { id } = useParams({ from: "/match/$id" });
  const matchId = Number(id);
  const { data: match, isLoading } = useMatch(matchId);
  const { data: profile } = useMyProfile();
  const { data: walletBalance = 0 } = useWalletBalance();
  const { data: myMatches = [] } = useMyMatches();
  const { isAuthenticated, login } = useAuth();
  const joinMatch = useJoinMatch();
  const navigate = useNavigate();
  const [name, setName] = reactExports.useState((profile == null ? void 0 : profile.name) ?? "");
  const [uid, setUid] = reactExports.useState((profile == null ? void 0 : profile.uid) ?? "");
  const [contact, setContact] = reactExports.useState((profile == null ? void 0 : profile.contact) ?? "");
  const [showForm, setShowForm] = reactExports.useState(false);
  const [showSuccess, setShowSuccess] = reactExports.useState(false);
  const handleOpenForm = reactExports.useCallback(() => {
    if (profile) {
      setName(profile.name || "");
      setUid(profile.uid || "");
      setContact(profile.contact || "");
    }
    setShowForm(true);
  }, [profile]);
  const handleJoin = async () => {
    if (!name.trim() || !uid.trim() || !contact.trim()) {
      ue.error("Please fill all fields");
      return;
    }
    try {
      await joinMatch.mutateAsync({ matchId, name, uid, contact });
      setShowForm(false);
      setShowSuccess(true);
    } catch (err) {
      ue.error(err instanceof Error ? err.message : "Failed to join");
    }
  };
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      LoadingSpinner,
      {
        size: "lg",
        className: "min-h-[60vh]",
        label: "Loading match…",
        "data-ocid": "match_detail.loading_state"
      }
    );
  }
  if (!match) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "match_detail.error_state",
        className: "flex flex-col items-center justify-center min-h-[60vh] gap-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-display", children: "Match not found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(NeonButton, { variant: "ghost", onClick: () => navigate({ to: "/" }), children: "Go Home" })
        ]
      }
    );
  }
  const isLive = match.status === "live";
  const isUpcoming = match.status === "upcoming";
  const isJoinable = isUpcoming || isLive;
  const alreadyJoined = myMatches.some((m) => m.id === matchId);
  const hasInsufficientBalance = isAuthenticated && walletBalance < match.entryFee;
  const TypeIcon = match.matchType === "BR" ? Swords : Crosshair;
  const typeColor = match.matchType === "BR" ? "text-orange-400" : "text-primary";
  const typeBorder = match.matchType === "BR" ? "border-orange-500/20" : "border-primary/20";
  const typeBg = match.matchType === "BR" ? "bg-orange-500/10" : "bg-primary/10";
  const typeGradient = match.matchType === "BR" ? "from-orange-500/10 via-card to-card" : "from-primary/10 via-card to-card";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showSuccess && /* @__PURE__ */ jsxRuntimeExports.jsx(SuccessOverlay, { match, onClose: () => setShowSuccess(false) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4 py-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.button,
        {
          initial: { opacity: 0, x: -8 },
          animate: { opacity: 1, x: 0 },
          type: "button",
          "data-ocid": "match_detail.back_button",
          onClick: () => navigate({
            to: match.matchType === "BR" ? "/br-matches" : "/cs-matches"
          }),
          className: "flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-smooth text-sm font-display w-fit",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
            match.matchType === "BR" ? "BR Matches" : "CS Matches"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.05 },
          className: `rounded-xl bg-gradient-to-br ${typeGradient} border ${typeBorder} p-5`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `w-10 h-10 rounded-lg ${typeBg} border ${typeBorder} flex items-center justify-center shrink-0 mt-0.5`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(TypeIcon, { className: `w-5 h-5 ${typeColor}` })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: `font-mono text-xs font-semibold uppercase tracking-widest mb-1 block ${typeColor}`,
                      children: [
                        match.matchType,
                        " Match"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-black text-foreground text-xl leading-tight", children: match.name })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1.5 shrink-0", children: [
                isLive && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "border-green-500/60 text-green-400 bg-green-500/10 animate-pulse text-[10px]", children: "● LIVE" }),
                isUpcoming && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: "border-primary/40 text-primary bg-primary/10 text-[10px]",
                    children: "Upcoming"
                  }
                ),
                match.status === "completed" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: "border-muted-foreground/40 text-muted-foreground text-[10px]",
                    children: "Ended"
                  }
                ),
                match.status === "cancelled" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: "border-destructive/40 text-destructive text-[10px]",
                    children: "Cancelled"
                  }
                )
              ] })
            ] }),
            isUpcoming && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 p-3 rounded-lg bg-card/60 border border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-xs text-muted-foreground mb-2 flex items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
                " Starts in"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CountdownTimer, { targetTimestampMs: match.startTime })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-card/50 border border-border p-3 flex flex-col gap-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-mono", children: "Entry Fee" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `font-mono font-black text-base ${typeColor}`, children: [
                  "Rs. ",
                  match.entryFee
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-card/50 border border-border p-3 flex flex-col gap-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-mono", children: "Players" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-black text-base text-foreground flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3.5 h-3.5 text-muted-foreground" }),
                  match.participantCount
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-yellow-400/5 border border-yellow-400/20 p-3 flex flex-col gap-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-mono", children: "🥇 1st Prize" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-black text-base text-yellow-400", children: [
                  "Rs. ",
                  match.prizeStructure.first
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-card/50 border border-border p-3 flex flex-col gap-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-mono", children: "🥈 2nd Prize" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-black text-base text-foreground/80", children: [
                  "Rs. ",
                  match.prizeStructure.second
                ] })
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.1 },
          className: "rounded-xl bg-card border border-border overflow-hidden",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 border-b border-border flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-4 h-4 text-yellow-400" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-sm", children: "Prize Structure" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: [
              {
                rank: "🥇 1st Place",
                prize: match.prizeStructure.first,
                color: "text-yellow-400"
              },
              {
                rank: "🥈 2nd Place",
                prize: match.prizeStructure.second,
                color: "text-foreground/70"
              }
            ].map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center justify-between px-4 py-3",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-sm text-foreground", children: row.rank }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `font-mono font-bold text-sm ${row.color}`, children: [
                    "Rs. ",
                    row.prize
                  ] })
                ]
              },
              row.rank
            )) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: (match.roomId || match.roomPassword) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.97 },
          animate: { opacity: 1, scale: 1 },
          className: "border border-primary/40 rounded-xl bg-primary/5 p-4",
          "data-ocid": "match_detail.room_details",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-semibold text-primary text-sm mb-3 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(KeyRound, { className: "w-4 h-4" }),
              " Room Details"
            ] }),
            match.roomId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3 h-3" }),
                " Room ID"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "font-mono font-bold text-foreground text-sm",
                    "data-ocid": "match_detail.room_id",
                    children: match.roomId
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(CopyButton, { value: match.roomId, label: "Room ID" })
              ] })
            ] }),
            match.roomPassword && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-3 h-3" }),
                " Password"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "font-mono font-bold text-foreground text-sm",
                    "data-ocid": "match_detail.room_password",
                    children: match.roomPassword
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(CopyButton, { value: match.roomPassword, label: "Password" })
              ] })
            ] })
          ]
        }
      ) }),
      isJoinable && /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.18 },
          className: "flex flex-col gap-3",
          children: alreadyJoined ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "match_detail.already_joined",
              className: "flex items-center justify-center gap-2 py-3 rounded-xl border border-green-500/30 bg-green-500/5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4 text-green-400" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-green-400 text-sm", children: "Already Joined" })
              ]
            }
          ) : !isAuthenticated ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            NeonButton,
            {
              size: "lg",
              className: "w-full",
              onClick: login,
              "data-ocid": "match_detail.login_button",
              children: "Login to Join"
            }
          ) : hasInsufficientBalance && !showForm ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                "data-ocid": "match_detail.insufficient_balance",
                className: "flex items-center gap-2 p-3 rounded-xl border border-destructive/30 bg-destructive/5",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-4 h-4 text-destructive shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-semibold text-destructive", children: "Insufficient Balance" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      "You have Rs. ",
                      walletBalance,
                      " · Need Rs. ",
                      match.entryFee
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              NeonButton,
              {
                size: "lg",
                variant: "secondary",
                className: "w-full",
                onClick: () => navigate({ to: "/wallet" }),
                "data-ocid": "match_detail.add_balance_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-4 h-4" }),
                  " Add Balance"
                ]
              }
            )
          ] }) : !showForm ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
            isAuthenticated && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-3 py-2 rounded-lg bg-card border border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-3.5 h-3.5" }),
                " Wallet Balance"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-bold text-primary text-sm", children: [
                "Rs. ",
                walletBalance
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              NeonButton,
              {
                size: "lg",
                className: "w-full",
                onClick: handleOpenForm,
                "data-ocid": "match_detail.join_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-4 h-4" }),
                  "Join Match — Rs. ",
                  match.entryFee
                ]
              }
            )
          ] }) : (
            /* Join Form */
            /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, height: 0 },
                animate: { opacity: 1, height: "auto" },
                exit: { opacity: 0, height: 0 },
                className: "border-glow rounded-xl bg-card p-4 flex flex-col gap-3",
                "data-ocid": "match_detail.join_form",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-sm", children: "Enter Your Details" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 px-2 py-1 rounded-md bg-primary/10 border border-primary/20", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-3 h-3 text-primary" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs font-bold text-primary", children: [
                        "Rs. ",
                        walletBalance
                      ] })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        "data-ocid": "match_detail.name_input",
                        type: "text",
                        placeholder: "In-game Name",
                        value: name,
                        onChange: (e) => setName(e.target.value),
                        className: "w-full bg-secondary border border-border rounded-lg px-3 py-2.5 text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-smooth"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        "data-ocid": "match_detail.uid_input",
                        type: "text",
                        placeholder: "Free Fire UID",
                        value: uid,
                        onChange: (e) => setUid(e.target.value),
                        className: "w-full bg-secondary border border-border rounded-lg px-3 py-2.5 text-sm font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-smooth"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        "data-ocid": "match_detail.contact_input",
                        type: "tel",
                        placeholder: "WhatsApp / Phone",
                        value: contact,
                        onChange: (e) => setContact(e.target.value),
                        className: "w-full bg-secondary border border-border rounded-lg px-3 py-2.5 text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-smooth"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-3 py-2 rounded-lg bg-primary/5 border border-primary/20", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Entry Fee to Deduct" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-bold text-primary text-sm", children: [
                      "Rs. ",
                      match.entryFee
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      NeonButton,
                      {
                        variant: "secondary",
                        className: "flex-1",
                        onClick: () => setShowForm(false),
                        "data-ocid": "match_detail.cancel_button",
                        children: "Cancel"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      NeonButton,
                      {
                        className: "flex-1",
                        onClick: handleJoin,
                        isLoading: joinMatch.isPending,
                        "data-ocid": "match_detail.confirm_button",
                        children: "Confirm Payment"
                      }
                    )
                  ] })
                ]
              }
            ) })
          )
        }
      )
    ] })
  ] });
}
export {
  MatchDetail as default
};
