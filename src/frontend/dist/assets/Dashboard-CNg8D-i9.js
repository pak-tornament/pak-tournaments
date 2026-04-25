import { c as createLucideIcon, j as jsxRuntimeExports, a as cn, r as reactExports, l as useAuth, h as useMyProfile, k as useMyMatches, n as useMyTransactions, o as useMyWinnings, p as useRegisterUser, q as useUpdateProfile, d as useNavigate, e as LoadingSpinner, N as NeonButton, W as Wallet } from "./index-COalDqTA.js";
import { c as createSlot, B as Badge } from "./badge-B_1T4fgL.js";
import { S as ShieldCheck, U as User } from "./user-CubOkWNl.js";
import { X } from "./x-B1hV8rxE.js";
import { T as Trophy } from "./trophy-iFe78-nq.js";
import { K as KeyRound } from "./key-round-B-rLJOrs.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M16 18h.01", key: "kzsmim" }]
];
const CalendarDays = createLucideIcon("calendar-days", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["line", { x1: "6", x2: "10", y1: "11", y2: "11", key: "1gktln" }],
  ["line", { x1: "8", x2: "8", y1: "9", y2: "13", key: "qnk9ow" }],
  ["line", { x1: "15", x2: "15.01", y1: "12", y2: "12", key: "krot7o" }],
  ["line", { x1: "18", x2: "18.01", y1: "10", y2: "10", key: "1lcuu1" }],
  [
    "path",
    {
      d: "M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",
      key: "mfqc10"
    }
  ]
];
const Gamepad2 = createLucideIcon("gamepad-2", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
];
const History = createLucideIcon("history", __iconNode$1);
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
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ]
];
const Pen = createLucideIcon("pen", __iconNode);
function Input({ className, type, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "input",
    {
      type,
      "data-slot": "input",
      className: cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className
      ),
      ...props
    }
  );
}
var NODES = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
];
var Primitive = NODES.reduce((primitive, node) => {
  const Slot = createSlot(`Primitive.${node}`);
  const Node = reactExports.forwardRef((props, forwardedRef) => {
    const { asChild, ...primitiveProps } = props;
    const Comp = asChild ? Slot : node;
    if (typeof window !== "undefined") {
      window[Symbol.for("radix-ui")] = true;
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Comp, { ...primitiveProps, ref: forwardedRef });
  });
  Node.displayName = `Primitive.${node}`;
  return { ...primitive, [node]: Node };
}, {});
var NAME = "Label";
var Label$1 = reactExports.forwardRef((props, forwardedRef) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.label,
    {
      ...props,
      ref: forwardedRef,
      onMouseDown: (event) => {
        var _a;
        const target = event.target;
        if (target.closest("button, input, select, textarea")) return;
        (_a = props.onMouseDown) == null ? void 0 : _a.call(props, event);
        if (!event.defaultPrevented && event.detail > 1) event.preventDefault();
      }
    }
  );
});
Label$1.displayName = NAME;
var Root = Label$1;
function Label({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "label",
      className: cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      ),
      ...props
    }
  );
}
function useCountdown(targetMs) {
  const [diff, setDiff] = reactExports.useState(() => Math.max(0, targetMs - Date.now()));
  reactExports.useEffect(() => {
    if (diff <= 0) return;
    const id = setInterval(() => {
      const next = Math.max(0, targetMs - Date.now());
      setDiff(next);
      if (next === 0) clearInterval(id);
    }, 1e3);
    return () => clearInterval(id);
  }, [targetMs, diff]);
  const h = Math.floor(diff / 36e5);
  const m = Math.floor(diff % 36e5 / 6e4);
  const s = Math.floor(diff % 6e4 / 1e3);
  if (diff <= 0) return null;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
function UpcomingMatchRow({
  match,
  index,
  onClick
}) {
  const countdown = useCountdown(match.startTime);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-ocid": `dashboard.upcoming.item.${index}`,
      className: "rounded-xl bg-card border border-border overflow-hidden",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick,
          className: "w-full text-left p-4 hover:bg-secondary/40 transition-smooth active:scale-[0.99]",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "span",
                  {
                    className: cn(
                      "font-mono text-[10px] font-semibold tracking-widest uppercase block mb-0.5",
                      match.matchType === "BR" ? "text-orange-400" : "text-primary"
                    ),
                    children: [
                      match.matchType,
                      " Match"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-sm leading-tight truncate", children: match.name })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: cn(
                    "shrink-0 text-[10px] font-semibold px-2 py-0.5 border rounded-full",
                    match.status === "live" ? "border-green-500/60 text-green-400 bg-green-500/10 animate-pulse" : match.status === "upcoming" ? "border-primary/40 text-primary bg-primary/10" : "border-muted-foreground/40 text-muted-foreground bg-muted/20"
                  ),
                  children: match.status === "live" ? "LIVE" : match.status === "upcoming" ? "Upcoming" : "Ended"
                }
              )
            ] }),
            countdown && match.status === "upcoming" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-3 h-3 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-muted-foreground", children: "Starts in" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs font-bold text-primary text-glow", children: countdown })
            ] }),
            match.roomId && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 rounded-lg bg-secondary/60 border border-primary/20 p-2.5 flex flex-col gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Gamepad2, { className: "w-3 h-3 text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground", children: "Room ID" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs font-bold text-foreground", children: match.roomId })
              ] }),
              match.roomPassword && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(KeyRound, { className: "w-3 h-3 text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground", children: "Password" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs font-bold text-primary", children: match.roomPassword })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-2 pt-2 border-t border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs text-muted-foreground", children: [
                "Entry: Rs. ",
                match.entryFee
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs text-muted-foreground", children: [
                "1st: Rs. ",
                match.prizeStructure.first
              ] })
            ] })
          ]
        }
      )
    }
  );
}
function HistoryRow({
  match,
  index,
  onClick
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick,
      "data-ocid": `dashboard.history.item.${index}`,
      className: "w-full text-left rounded-xl bg-card border border-border p-4 hover:bg-secondary/40 transition-smooth active:scale-[0.99] flex items-center gap-3",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-muted flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(History, { className: "w-4 h-4 text-muted-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm truncate", children: match.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-xs text-muted-foreground", children: [
            match.matchType,
            " ·",
            " ",
            new Date(match.startTime).toLocaleDateString("en-PK", {
              day: "numeric",
              month: "short"
            })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: "shrink-0 text-[10px] font-semibold px-2 py-0.5 border rounded-full border-muted-foreground/40 text-muted-foreground bg-muted/20",
            children: match.status === "cancelled" ? "Cancelled" : "Completed"
          }
        )
      ]
    }
  );
}
function WinningRow({ tx, index }) {
  const isCredit = tx.txType === "credit";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `dashboard.winnings.item.${index}`,
      className: "flex items-center gap-3 p-3 rounded-xl bg-card border border-border",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
              isCredit ? "bg-primary/10" : "bg-destructive/10"
            ),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Trophy,
              {
                className: cn(
                  "w-4 h-4",
                  isCredit ? "text-yellow-400" : "text-destructive"
                )
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-sm text-foreground truncate", children: tx.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground", children: new Date(Number(tx.createdAt) / 1e6).toLocaleDateString(
            "en-PK",
            { day: "numeric", month: "short", year: "numeric" }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: cn(
              "font-mono font-bold text-sm shrink-0",
              isCredit ? "text-primary text-glow" : "text-destructive"
            ),
            children: [
              isCredit ? "+" : "-",
              "Rs. ",
              tx.amount
            ]
          }
        )
      ]
    }
  );
}
function ProfileForm({
  initialName = "",
  initialUid = "",
  initialContact = "",
  isNew = false,
  onSubmit,
  onCancel,
  isLoading
}) {
  const [name, setName] = reactExports.useState(initialName);
  const [uid, setUid] = reactExports.useState(initialUid);
  const [contact, setContact] = reactExports.useState(initialContact);
  const valid = name.trim() && uid.trim() && contact.trim();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "form",
    {
      "data-ocid": isNew ? "dashboard.register_form" : "dashboard.edit_form",
      onSubmit: (e) => {
        e.preventDefault();
        if (valid) onSubmit(name.trim(), uid.trim(), contact.trim());
      },
      className: "flex flex-col gap-4",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Label,
            {
              htmlFor: "pf-name",
              className: "text-xs font-display text-muted-foreground",
              children: "In-Game Name"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "pf-name",
              "data-ocid": "dashboard.name_input",
              placeholder: "Your Free Fire name",
              value: name,
              onChange: (e) => setName(e.target.value),
              className: "bg-card border-border font-body text-sm",
              required: true
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Label,
            {
              htmlFor: "pf-uid",
              className: "text-xs font-display text-muted-foreground",
              children: "Free Fire UID"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "pf-uid",
              "data-ocid": "dashboard.uid_input",
              placeholder: "e.g. 1234567890",
              value: uid,
              onChange: (e) => setUid(e.target.value),
              className: "bg-card border-border font-mono text-sm",
              required: true
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Label,
            {
              htmlFor: "pf-contact",
              className: "text-xs font-display text-muted-foreground",
              children: "Contact (WhatsApp)"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "pf-contact",
              "data-ocid": "dashboard.contact_input",
              placeholder: "+92 3XX XXXXXXX",
              value: contact,
              onChange: (e) => setContact(e.target.value),
              className: "bg-card border-border font-body text-sm",
              required: true
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            NeonButton,
            {
              type: "submit",
              className: "flex-1",
              isLoading,
              disabled: !valid,
              "data-ocid": isNew ? "dashboard.register_submit_button" : "dashboard.save_button",
              children: isNew ? "Create Profile" : "Save Changes"
            }
          ),
          onCancel && /* @__PURE__ */ jsxRuntimeExports.jsx(
            NeonButton,
            {
              type: "button",
              variant: "secondary",
              onClick: onCancel,
              "data-ocid": "dashboard.cancel_button",
              children: "Cancel"
            }
          )
        ] })
      ]
    }
  );
}
const TABS = [
  { id: "matches", label: "My Matches", icon: Gamepad2 },
  { id: "history", label: "History", icon: History },
  { id: "winnings", label: "Winnings", icon: Trophy }
];
function Dashboard() {
  var _a, _b;
  const { isAuthenticated, isLoading: authLoading, login } = useAuth();
  const { data: profile, isLoading: profileLoading } = useMyProfile();
  const { data: allMatches = [], isLoading: matchesLoading } = useMyMatches();
  const { data: transactions = [], isLoading: txLoading } = useMyTransactions();
  const { data: winnings = 0 } = useMyWinnings();
  const registerUser = useRegisterUser();
  const updateProfile = useUpdateProfile();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = reactExports.useState("matches");
  const [editMode, setEditMode] = reactExports.useState(false);
  const upcomingMatches = allMatches.filter(
    (m) => m.status === "upcoming" || m.status === "live"
  );
  const historyMatches = allMatches.filter(
    (m) => m.status === "completed" || m.status === "cancelled"
  );
  const winningTxs = transactions.filter((t) => t.txType === "credit");
  if (authLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      LoadingSpinner,
      {
        size: "lg",
        className: "min-h-[60vh]",
        label: "Loading…",
        "data-ocid": "dashboard.loading_state"
      }
    );
  }
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "dashboard.login_empty_state",
        className: "flex flex-col items-center justify-center min-h-[60vh] gap-5 text-center px-6",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-2xl border-glow bg-primary/10 flex items-center justify-center pulse-glow", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-10 h-10 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-xl mb-1", children: "Login to View Dashboard" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-xs", children: "Track your matches, winnings, and tournament history." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            NeonButton,
            {
              size: "lg",
              onClick: login,
              "data-ocid": "dashboard.login_button",
              children: "Login with Internet Identity"
            }
          )
        ]
      }
    );
  }
  if (!profileLoading && !profile) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "dashboard.create_profile_panel",
        className: "flex flex-col gap-4 py-4 animate-fade-in",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3 text-center py-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl border-glow bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-8 h-8 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-lg", children: "Create Your Profile" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mt-1", children: "One-time setup to join tournaments" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border-glow bg-card p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            ProfileForm,
            {
              isNew: true,
              isLoading: registerUser.isPending,
              onSubmit: (name, uid, contact) => registerUser.mutate({ name, uid, contact })
            }
          ) })
        ]
      }
    );
  }
  if (profileLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      LoadingSpinner,
      {
        size: "lg",
        className: "min-h-[60vh]",
        label: "Loading profile…",
        "data-ocid": "dashboard.profile_loading_state"
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-5 py-2 animate-fade-in", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "dashboard.profile_card",
        className: "rounded-xl border-glow bg-card p-4",
        children: editMode ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-sm", children: "Edit Profile" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setEditMode(false),
                "data-ocid": "dashboard.close_button",
                className: "text-muted-foreground hover:text-foreground transition-colors",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ProfileForm,
            {
              initialName: profile == null ? void 0 : profile.name,
              initialUid: profile == null ? void 0 : profile.uid,
              initialContact: profile == null ? void 0 : profile.contact,
              isLoading: updateProfile.isPending,
              onSubmit: (name, uid, contact) => {
                updateProfile.mutate(
                  { name, uid, contact },
                  { onSuccess: () => setEditMode(false) }
                );
              },
              onCancel: () => setEditMode(false)
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-xl font-display font-bold text-primary shrink-0", children: ((_b = (_a = profile == null ? void 0 : profile.name) == null ? void 0 : _a[0]) == null ? void 0 : _b.toUpperCase()) ?? "?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground truncate", children: profile == null ? void 0 : profile.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-xs text-muted-foreground truncate", children: [
              "UID: ",
              profile == null ? void 0 : profile.uid
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-xs text-muted-foreground truncate", children: profile == null ? void 0 : profile.contact })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-2 shrink-0", children: [
            (profile == null ? void 0 : profile.role) === "admin" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold border border-primary/40 text-primary bg-primary/10", children: "Admin" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setEditMode(true),
                "data-ocid": "dashboard.edit_button",
                className: "flex items-center gap-1 text-xs font-display text-muted-foreground hover:text-primary transition-colors",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "w-3 h-3" }),
                  "Edit"
                ]
              }
            )
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2.5", children: [
      {
        label: "Joined",
        value: allMatches.length,
        icon: Gamepad2,
        color: "text-primary",
        ocid: "dashboard.stats.matches"
      },
      {
        label: "Won",
        value: `Rs.${winnings}`,
        icon: Trophy,
        color: "text-yellow-400",
        ocid: "dashboard.stats.winnings"
      },
      {
        label: "Wallet",
        value: `Rs.${(profile == null ? void 0 : profile.walletBalance) ?? 0}`,
        icon: Wallet,
        color: "text-green-400",
        ocid: "dashboard.stats.wallet"
      }
    ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": s.ocid,
        className: "border border-border rounded-xl bg-card p-3 flex flex-col gap-1.5",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(s.icon, { className: `w-4 h-4 ${s.color}` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `font-mono font-bold text-sm ${s.color}`, children: s.value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: s.label })
        ]
      },
      s.label
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        NeonButton,
        {
          variant: "secondary",
          className: "flex-1",
          onClick: () => navigate({ to: "/wallet" }),
          "data-ocid": "dashboard.wallet_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-4 h-4" }),
            " Wallet"
          ]
        }
      ),
      (profile == null ? void 0 : profile.role) === "admin" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        NeonButton,
        {
          className: "flex-1",
          onClick: () => navigate({ to: "/admin" }),
          "data-ocid": "dashboard.admin_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-4 h-4" }),
            " Admin Panel"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border overflow-hidden bg-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { role: "tablist", className: "grid grid-cols-3 border-b border-border", children: TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          role: "tab",
          "aria-selected": activeTab === tab.id,
          onClick: () => setActiveTab(tab.id),
          "data-ocid": `dashboard.${tab.id}_tab`,
          className: cn(
            "flex items-center justify-center gap-1.5 py-3 text-xs font-display font-semibold transition-smooth",
            activeTab === tab.id ? "text-primary border-b-2 border-primary bg-primary/5" : "text-muted-foreground hover:text-foreground"
          ),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(tab.icon, { className: "w-3.5 h-3.5" }),
            tab.label
          ]
        },
        tab.id
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
        activeTab === "matches" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "dashboard.matches_panel", children: matchesLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          LoadingSpinner,
          {
            size: "sm",
            className: "py-8",
            "data-ocid": "dashboard.matches_loading_state"
          }
        ) : upcomingMatches.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": "dashboard.matches_empty_state",
            className: "flex flex-col items-center gap-3 py-8 text-center",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Gamepad2, { className: "w-10 h-10 text-muted-foreground/30" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-display", children: "No active matches" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                NeonButton,
                {
                  size: "sm",
                  variant: "ghost",
                  onClick: () => navigate({ to: "/" }),
                  "data-ocid": "dashboard.browse_button",
                  children: "Browse Tournaments"
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3", children: upcomingMatches.map((match, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          UpcomingMatchRow,
          {
            match,
            index: i + 1,
            onClick: () => navigate({
              to: "/match/$id",
              params: { id: String(match.id) }
            })
          },
          match.id
        )) }) }),
        activeTab === "history" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "dashboard.history_panel", children: matchesLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          LoadingSpinner,
          {
            size: "sm",
            className: "py-8",
            "data-ocid": "dashboard.history_loading_state"
          }
        ) : historyMatches.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": "dashboard.history_empty_state",
            className: "flex flex-col items-center gap-3 py-8 text-center",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(History, { className: "w-10 h-10 text-muted-foreground/30" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-display", children: "No match history yet" })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2.5", children: historyMatches.map((match, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          HistoryRow,
          {
            match,
            index: i + 1,
            onClick: () => navigate({
              to: "/match/$id",
              params: { id: String(match.id) }
            })
          },
          match.id
        )) }) }),
        activeTab === "winnings" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": "dashboard.winnings_panel",
            className: "flex flex-col gap-4",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border-glow bg-primary/5 p-5 flex flex-col items-center gap-1 text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-7 h-7 text-yellow-400 mb-1" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display text-muted-foreground uppercase tracking-widest", children: "Total Winnings" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    className: "font-mono font-bold text-3xl text-primary text-glow",
                    "data-ocid": "dashboard.total_winnings_display",
                    children: [
                      "Rs. ",
                      winnings
                    ]
                  }
                )
              ] }),
              txLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                LoadingSpinner,
                {
                  size: "sm",
                  className: "py-6",
                  "data-ocid": "dashboard.winnings_loading_state"
                }
              ) : winningTxs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  "data-ocid": "dashboard.winnings_empty_state",
                  className: "flex flex-col items-center gap-3 py-6 text-center",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-10 h-10 text-muted-foreground/30" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-display", children: "No winnings yet — keep fighting!" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      NeonButton,
                      {
                        size: "sm",
                        variant: "ghost",
                        onClick: () => navigate({ to: "/" }),
                        "data-ocid": "dashboard.browse_winnings_button",
                        children: "Join a Tournament"
                      }
                    )
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: winningTxs.map((tx, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(WinningRow, { tx, index: i + 1 }, tx.id)) })
            ]
          }
        )
      ] })
    ] })
  ] });
}
export {
  Dashboard as default
};
