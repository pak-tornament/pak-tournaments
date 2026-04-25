import { j as jsxRuntimeExports, a as cn } from "./index-COalDqTA.js";
import { B as Badge } from "./badge-B_1T4fgL.js";
import { U as Users } from "./users-Cp8FKFUd.js";
import { C as Clock } from "./clock-h1DXYn95.js";
import { T as Trophy } from "./trophy-iFe78-nq.js";
const STATUS_STYLES = {
  upcoming: {
    label: "Upcoming",
    classes: "border-primary/40 text-primary bg-primary/10"
  },
  live: {
    label: "LIVE",
    classes: "border-green-500/60 text-green-400 bg-green-500/10 animate-pulse"
  },
  completed: {
    label: "Ended",
    classes: "border-muted-foreground/40 text-muted-foreground bg-muted/20"
  },
  cancelled: {
    label: "Cancelled",
    classes: "border-destructive/40 text-destructive bg-destructive/10"
  }
};
const TYPE_COLORS = {
  BR: "text-orange-400",
  CS: "text-primary"
};
function MatchCard({
  match,
  onClick,
  className,
  "data-ocid": dataOcid
}) {
  const status = STATUS_STYLES[match.status];
  const startDate = new Date(match.startTime);
  const formattedTime = startDate.toLocaleString("en-PK", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick,
      "data-ocid": dataOcid,
      className: cn(
        "w-full text-left border-glow rounded-xl bg-card p-4 transition-smooth cursor-pointer",
        "hover:bg-secondary/50 hover:shadow-neon-md active:scale-[0.98]",
        !onClick && "cursor-default",
        className
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: cn(
                  "font-mono text-xs font-semibold tracking-widest uppercase mb-1 block",
                  TYPE_COLORS[match.matchType]
                ),
                children: [
                  match.matchType,
                  " Match"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-base leading-tight truncate", children: match.name })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: cn(
                "shrink-0 text-[10px] font-semibold px-2 py-0.5 border rounded-full",
                status.classes
              ),
              children: status.label
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 text-sm text-muted-foreground mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3.5 h-3.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: match.participantCount })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs", children: formattedTime })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-t border-border pt-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { className: "w-3.5 h-3.5 text-yellow-400" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "1st:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-semibold text-yellow-400 text-sm", children: [
              "Rs. ",
              match.prizeStructure.first
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground block", children: "Entry" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-bold text-primary text-sm", children: [
              "Rs. ",
              match.entryFee
            ] })
          ] })
        ] })
      ]
    }
  );
}
export {
  MatchCard as M
};
