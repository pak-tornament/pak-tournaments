import { c as createLucideIcon, j as jsxRuntimeExports, L as Link, b as Shield } from "./index-COalDqTA.js";
import { A as ArrowLeft } from "./arrow-left-BmmbaWgI.js";
import { m as motion } from "./proxy-Bu4TTbiv.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }]
];
const MessageCircle = createLucideIcon("message-circle", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "14sxne" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16", key: "1hlbsb" }],
  ["path", { d: "M16 16h5v5", key: "ccwih5" }]
];
const RefreshCcw = createLucideIcon("refresh-ccw", __iconNode$1);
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
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const TriangleAlert = createLucideIcon("triangle-alert", __iconNode);
const FAIR_PLAY_RULES = [
  "All players must use their registered in-game name and UID — no aliases.",
  "Use of hacks, cheats, aimbots, or third-party tools is strictly prohibited.",
  "Any player found cheating will be permanently banned and disqualified from current and future tournaments.",
  "Match results are final and solely determined by in-game outcomes.",
  "Players must join the room within 5 minutes of room details being shared.",
  "Unsportsmanlike conduct including teaming with enemies and stream sniping is banned.",
  "Multiple account registrations by the same player are forbidden and will lead to a ban.",
  "Admins reserve the right to review footage and overturn decisions in disputed cases."
];
const REFUND_RULES = [
  {
    title: "Eligible for Refund",
    items: [
      "Match cancelled by admin before it starts.",
      "Technical issues on the platform's end that prevent match launch.",
      "Duplicate entry fee charges due to a system error."
    ],
    color: "text-green-400",
    bg: "bg-green-500/5",
    border: "border-green-500/20"
  },
  {
    title: "Not Eligible for Refund",
    items: [
      "Player disconnects or leaves after the match has started (status: LIVE).",
      "Disqualification due to cheating or rule violations.",
      "Technical issues on the player's device or network.",
      "Player fails to join room within the allowed time window."
    ],
    color: "text-destructive",
    bg: "bg-destructive/5",
    border: "border-destructive/20"
  }
];
function SectionHeader({
  icon: Icon,
  title,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex items-center gap-2.5 mb-4 ${className}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-primary" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-base text-glow", children: title })
  ] });
}
function Policies() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-5 py-2 animate-fade-in max-w-lg", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Link,
      {
        to: "/",
        "data-ocid": "policies.back_button",
        className: "flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-smooth text-sm font-display w-fit",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
          "Back to Home"
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-glow rounded-2xl bg-card p-5 relative overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-[-50%] right-[-20%] w-32 h-32 rounded-full bg-primary/8 blur-2xl" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-primary uppercase tracking-widest mb-1", children: "Official Rules" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-black text-foreground text-2xl text-glow", children: "Policies" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Pak Tournaments — Please read carefully before participating" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        "data-ocid": "policies.disclaimer.section",
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.05 },
        className: "rounded-2xl border border-destructive/30 bg-destructive/5 p-4",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-destructive/10 border border-destructive/20 flex items-center justify-center shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4 text-destructive" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-sm mb-1.5", children: "Disclaimer" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground leading-relaxed", children: [
              "This app is",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "not affiliated with, endorsed by, or connected to" }),
              " ",
              'Garena Free Fire or its parent companies. "Free Fire" is a registered trademark of',
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "Garena Online Private Limited" }),
              ". Pak Tournaments is an independently operated platform for community tournament management and is not in any way sponsored by or associated with Garena."
            ] })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        "data-ocid": "policies.fair_play.section",
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.1 },
        className: "border border-border rounded-2xl bg-card p-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { icon: Shield, title: "Fair Play Policy" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2.5", children: FAIR_PLAY_RULES.map((rule, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "li",
            {
              "data-ocid": `policies.fair_play.item.${i + 1}`,
              className: "flex gap-3 text-sm text-muted-foreground",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-primary text-xs shrink-0 mt-0.5 w-5 text-right", children: [
                  String(i + 1).padStart(2, "0"),
                  "."
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "leading-relaxed", children: rule })
              ]
            },
            rule
          )) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        "data-ocid": "policies.refund.section",
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.15 },
        className: "border border-border rounded-2xl bg-card p-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { icon: RefreshCcw, title: "Refund Policy" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-4 leading-relaxed", children: "Entry fee refunds are evaluated on a case-by-case basis. Refunds are processed to your in-app wallet balance within 24 hours of approval." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3", children: REFUND_RULES.map((section) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: `rounded-xl border ${section.border} ${section.bg} p-3`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: `font-display font-semibold text-xs uppercase tracking-wider mb-2 ${section.color}`,
                    children: section.title
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1.5", children: section.items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "li",
                  {
                    className: "flex gap-2 text-xs text-muted-foreground",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `shrink-0 mt-0.5 ${section.color}`, children: "•" }),
                      item
                    ]
                  },
                  item
                )) })
              ]
            },
            section.title
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 rounded-xl bg-secondary/60 border border-border p-3 flex items-start gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4 text-primary shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: "To request a refund, contact admin via WhatsApp at the number provided on your match confirmation screen. Include your UID and transaction details." })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs text-muted-foreground/50 pb-4", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " Pak Tournaments. Built with love using",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
            typeof window !== "undefined" ? window.location.hostname : ""
          )}`,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "text-primary/60 hover:text-primary transition-smooth",
          children: "caffeine.ai"
        }
      )
    ] })
  ] });
}
export {
  Policies as default
};
