import { c as createLucideIcon, j as jsxRuntimeExports, a as cn, u as useMatches, S as Swords, b as Shield, L as Link, d as useNavigate } from "./index-COalDqTA.js";
import { M as MatchCard } from "./MatchCard-FyhB9Cl4.js";
import { m as motion } from "./proxy-Bu4TTbiv.js";
import { T as Trophy } from "./trophy-iFe78-nq.js";
import "./badge-B_1T4fgL.js";
import "./users-Cp8FKFUd.js";
import "./clock-h1DXYn95.js";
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
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
];
const Zap = createLucideIcon("zap", __iconNode);
function Skeleton({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "skeleton",
      className: cn("bg-accent animate-pulse rounded-md", className),
      ...props
    }
  );
}
function AppLogo() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      viewBox: "0 0 80 80",
      className: "w-20 h-20",
      role: "img",
      "aria-label": "Pak Tournaments logo",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "Pak Tournaments" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("defs", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("filter", { id: "neon-glow", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("feGaussianBlur", { stdDeviation: "3", result: "blur" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("feMerge", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("feMergeNode", { in: "blur" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("feMergeNode", { in: "SourceGraphic" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "cyan-grad", x1: "0%", y1: "0%", x2: "100%", y2: "100%", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: "oklch(0.7 0.23 195)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: "oklch(0.6 0.2 200)" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "polygon",
          {
            points: "40,4 72,22 72,58 40,76 8,58 8,22",
            fill: "none",
            stroke: "oklch(0.7 0.23 195)",
            strokeWidth: "2",
            filter: "url(#neon-glow)",
            opacity: "0.8"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "polygon",
          {
            points: "40,14 62,26 62,54 40,66 18,54 18,26",
            fill: "oklch(0.7 0.23 195 / 0.08)",
            stroke: "oklch(0.7 0.23 195)",
            strokeWidth: "1",
            opacity: "0.5"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "40",
            y: "47",
            textAnchor: "middle",
            fill: "url(#cyan-grad)",
            fontSize: "22",
            fontWeight: "900",
            fontFamily: "Space Grotesk, sans-serif",
            filter: "url(#neon-glow)",
            children: "PT"
          }
        )
      ]
    }
  );
}
function UpcomingBanner({ matches }) {
  const navigate = useNavigate();
  const upcoming = matches.filter((m) => m.status === "upcoming" || m.status === "live").sort((a, b) => a.startTime - b.startTime).slice(0, 5);
  if (upcoming.length === 0) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.4, delay: 0.35 },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3 px-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-foreground text-sm", children: "Upcoming Matches" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "ul",
          {
            className: "flex gap-3 overflow-x-auto pb-2 scrollbar-none snap-x snap-mandatory list-none p-0 m-0",
            "aria-label": "Upcoming matches",
            children: upcoming.map((match, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "li",
              {
                className: "shrink-0 w-[260px] snap-start",
                "data-ocid": `home.upcoming_match.${i + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  MatchCard,
                  {
                    match,
                    onClick: () => navigate({ to: "/match/$id", params: { id: String(match.id) } })
                  }
                )
              },
              match.id
            ))
          }
        )
      ]
    }
  );
}
function UpcomingBannerSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3 px-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-4 h-4 rounded" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-32 h-4 rounded" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3 overflow-hidden", children: [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Skeleton,
      {
        className: "shrink-0 w-[260px] h-[130px] rounded-xl"
      },
      i
    )) })
  ] });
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
  ocid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to, "data-ocid": ocid, className: "block", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `rounded-xl bg-card p-5 flex flex-col items-center gap-3
          transition-smooth cursor-pointer border-2 ${borderClass}
          hover:scale-[1.03] active:scale-[0.97]`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `w-14 h-14 rounded-2xl ${accentClass} flex items-center justify-center`,
            children: icon
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-base leading-tight", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-muted-foreground mt-0.5", children: sub })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full border-t border-border pt-3 flex justify-between text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Entry" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: `font-mono font-bold ${accentClass.includes("orange") ? "text-orange-400" : "text-primary"} mt-0.5`,
                children: entry
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "1st Prize" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono font-bold text-yellow-400 mt-0.5", children: prize })
          ] })
        ] })
      ]
    }
  ) });
}
function Home() {
  const { data: allMatches, isLoading } = useMatches();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6 py-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.92 },
        animate: { opacity: 1, scale: 1 },
        transition: { duration: 0.5, ease: "easeOut" },
        className: "text-center pt-4 pb-2",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex items-center justify-center mb-4 pulse-glow rounded-2xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AppLogo, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 10 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.4, delay: 0.15 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-black text-3xl text-foreground mb-1", children: [
                  "Pak ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary text-glow", children: "Tournaments" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm font-body max-w-[260px] mx-auto leading-relaxed", children: "Compete in Free Fire. Win real prizes. Rise to the top." })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4, delay: 0.2 },
        className: "grid grid-cols-2 gap-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ModeCard,
            {
              to: "/br-matches",
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Swords, { className: "w-7 h-7 text-orange-400" }),
              label: "BR Matches",
              sub: "Battle Royale",
              entry: "Rs. 30",
              prize: "Rs. 300",
              accentClass: "bg-orange-500/10 border border-orange-500/30",
              borderClass: "border-orange-500/40 hover:border-orange-400/80 hover:shadow-[0_0_20px_oklch(0.65_0.2_35/0.4)]",
              ocid: "home.br_button"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ModeCard,
            {
              to: "/cs-matches",
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-7 h-7 text-primary" }),
              label: "CS Matches",
              sub: "Clash Squad",
              entry: "Rs. 50",
              prize: "Rs. 200",
              accentClass: "bg-primary/10 border border-primary/30",
              borderClass: "border-primary/40 hover:border-primary/80 hover:shadow-[0_0_20px_oklch(0.7_0.23_195/0.4)]",
              ocid: "home.cs_button"
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4, delay: 0.28 },
        className: "border-glow rounded-xl bg-card p-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-4 h-4 text-yellow-400" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-foreground text-sm", children: "Prize Structure" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-orange-400 uppercase tracking-widest mb-2", children: "BR Prizes" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "🥇 1st" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-bold text-yellow-400 text-xs", children: "Rs. 300" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "🥈 2nd" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-bold text-foreground text-xs", children: "Rs. 150" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center border-t border-border pt-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "Entry" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-orange-400 text-xs font-semibold", children: "Rs. 30" })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-l border-border pl-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-primary uppercase tracking-widest mb-2", children: "CS Prizes" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "🥇 1st" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-bold text-yellow-400 text-xs", children: "Rs. 200" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "🥈 2nd" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-bold text-foreground text-xs", children: "Rs. 100" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center border-t border-border pt-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "Entry" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-primary text-xs font-semibold", children: "Rs. 50" })
                ] })
              ] })
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(UpcomingBannerSkeleton, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(UpcomingBanner, { matches: allMatches ?? [] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.p,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { duration: 0.4, delay: 0.5 },
        className: "text-center text-xs text-muted-foreground/50 px-4 pb-2 leading-relaxed",
        children: [
          "This app is not affiliated with Garena Free Fire.",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/policies",
              className: "text-primary/60 underline underline-offset-2 hover:text-primary transition-colors",
              "data-ocid": "home.policies_link",
              children: "Fair Play & Refund Policy"
            }
          )
        ]
      }
    )
  ] });
}
export {
  Home as default
};
