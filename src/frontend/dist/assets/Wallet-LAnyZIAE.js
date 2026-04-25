import { c as createLucideIcon, l as useAuth, i as useWalletBalance, n as useMyTransactions, z as useAddBalance, r as reactExports, j as jsxRuntimeExports, W as Wallet, N as NeonButton, e as LoadingSpinner } from "./index-COalDqTA.js";
import { u as ue } from "./index-BK5s_BjD.js";
import { P as Plus } from "./plus-OeYtjRGp.js";
import { m as motion } from "./proxy-Bu4TTbiv.js";
import { A as AnimatePresence, C as Copy } from "./index-DtRePK7M.js";
import { X } from "./x-B1hV8rxE.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  ["path", { d: "M17 7 7 17", key: "15tmo1" }],
  ["path", { d: "M17 17H7V7", key: "1org7z" }]
];
const ArrowDownLeft = createLucideIcon("arrow-down-left", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
];
const ArrowUpRight = createLucideIcon("arrow-up-right", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
      key: "9njp5v"
    }
  ]
];
const Phone = createLucideIcon("phone", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M16 17h6v-6", key: "t6n2it" }],
  ["path", { d: "m22 17-8.5-8.5-5 5L2 7", key: "x473p" }]
];
const TrendingDown = createLucideIcon("trending-down", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
];
const TrendingUp = createLucideIcon("trending-up", __iconNode);
const QUICK_AMOUNTS = [50, 100, 200, 500];
const ADMIN_PHONE = "03128737623";
const ADMIN_PHONE_DISPLAY = "0312-8737623";
function BalanceCard({
  balance,
  isLoading
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-glow rounded-2xl bg-card p-6 flex flex-col items-center gap-2 relative overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-[-30%] left-1/2 -translate-x-1/2 w-48 h-24 rounded-full bg-primary/10 blur-2xl" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex flex-col items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-6 h-6 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-muted-foreground uppercase tracking-widest", children: "Wallet Balance" }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "sm", "data-ocid": "wallet.balance_loading_state" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono font-black text-4xl text-primary text-glow", children: [
        "Rs. ",
        balance.toLocaleString()
      ] })
    ] })
  ] });
}
function PaymentInstructionsModal({
  amount,
  onClose
}) {
  const handleCopy = () => {
    navigator.clipboard.writeText(ADMIN_PHONE).catch(() => null);
    ue.success("Phone number copied!");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      "data-ocid": "wallet.payment_instructions.dialog",
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-background/80 backdrop-blur-sm",
      onClick: onClose,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { y: 60, opacity: 0 },
          animate: { y: 0, opacity: 1 },
          exit: { y: 60, opacity: 0 },
          transition: { type: "spring", damping: 24, stiffness: 300 },
          className: "w-full max-w-sm rounded-2xl border-glow bg-card p-6 flex flex-col gap-4",
          onClick: (e) => e.stopPropagation(),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-5 h-5 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: onClose,
                  "data-ocid": "wallet.payment_instructions.close_button",
                  className: "text-muted-foreground hover:text-foreground transition-smooth rounded-lg p-1",
                  "aria-label": "Close",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-lg mb-1", children: "Payment Instructions" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                "Your add balance request of",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-bold text-primary", children: [
                  "Rs. ",
                  amount
                ] }),
                " ",
                "has been submitted."
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-secondary/60 rounded-xl border border-border p-4 space-y-3", children: [
              {
                icon: Phone,
                title: "Contact Admin",
                detail: "Send payment via EasyPaisa / JazzCash"
              },
              {
                icon: ArrowUpRight,
                title: "Send Amount",
                detail: `Transfer Rs. ${amount} to the number below`
              },
              {
                icon: CircleCheck,
                title: "Balance Credited",
                detail: "Your wallet will be updated within 24 hours"
              }
            ].map((step) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(step.icon, { className: "w-3.5 h-3.5 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-semibold text-foreground", children: step.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: step.detail })
              ] })
            ] }, step.title)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between rounded-xl border border-primary/30 bg-primary/5 px-4 py-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4 text-primary shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-bold text-primary text-sm", children: ADMIN_PHONE_DISPLAY })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: handleCopy,
                  "data-ocid": "wallet.payment_instructions.copy_button",
                  className: "text-muted-foreground hover:text-primary transition-smooth rounded p-1",
                  "aria-label": "Copy phone number",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-4 h-4" })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              NeonButton,
              {
                className: "w-full",
                onClick: onClose,
                "data-ocid": "wallet.payment_instructions.confirm_button",
                children: "Got It"
              }
            )
          ]
        }
      )
    }
  );
}
function TxBadge({ type }) {
  return type === "credit" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-green-500/10 text-green-400 border border-green-500/20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDownLeft, { className: "w-2.5 h-2.5" }),
    " Credit"
  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-destructive/10 text-destructive border border-destructive/20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { className: "w-2.5 h-2.5" }),
    " Debit"
  ] });
}
function WalletPage() {
  const { isAuthenticated, login } = useAuth();
  const { data: balance = 0, isLoading: balanceLoading } = useWalletBalance();
  const { data: transactions = [], isLoading: txLoading } = useMyTransactions();
  const addBalance = useAddBalance();
  const [amount, setAmount] = reactExports.useState("");
  const [showInstructions, setShowInstructions] = reactExports.useState(false);
  const [confirmedAmount, setConfirmedAmount] = reactExports.useState(0);
  const handleAddBalance = async () => {
    const num = Number(amount);
    if (!num || num < 10) {
      ue.error("Minimum top-up is Rs. 10");
      return;
    }
    try {
      await addBalance.mutateAsync(num);
      setConfirmedAmount(num);
      setShowInstructions(true);
      setAmount("");
    } catch (err) {
      ue.error(err instanceof Error ? err.message : "Failed to add balance");
    }
  };
  const txWithBalance = (() => {
    const sorted = [...transactions].sort((a, b) => a.createdAt - b.createdAt);
    let running = 0;
    const result = sorted.map((tx) => {
      running += tx.txType === "credit" ? tx.amount : -tx.amount;
      return { ...tx, runningBalance: running };
    });
    return result.reverse();
  })();
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "wallet.empty_state",
        className: "flex flex-col items-center justify-center min-h-[60vh] gap-5 text-center px-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-2xl border-glow bg-primary/10 flex items-center justify-center pulse-glow", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-10 h-10 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-xl mb-1", children: "Login to Access Wallet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs", children: "Manage your balance, top up funds, and track all your transactions." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(NeonButton, { size: "lg", onClick: login, "data-ocid": "wallet.login_button", children: "Login with Internet Identity" })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-5 py-2 animate-fade-in", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(BalanceCard, { balance, isLoading: balanceLoading }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border border-border rounded-2xl bg-card p-4 flex flex-col gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold text-foreground flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 text-primary" }),
          " Add Balance"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-2", children: QUICK_AMOUNTS.map((amt) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "data-ocid": `wallet.quick_amount.${amt}`,
            onClick: () => setAmount(String(amt)),
            className: `rounded-xl border py-2.5 text-sm font-mono font-semibold transition-smooth ${amount === String(amt) ? "border-primary bg-primary/10 text-primary glow-cyan" : "border-border bg-secondary text-muted-foreground hover:border-primary/40 hover:text-foreground"}`,
            children: amt
          },
          amt
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-mono text-xs pointer-events-none", children: "Rs." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                "data-ocid": "wallet.amount_input",
                type: "number",
                min: "10",
                placeholder: "Custom amount",
                value: amount,
                onChange: (e) => setAmount(e.target.value),
                className: "w-full bg-secondary border border-border rounded-xl pl-9 pr-3 py-2.5 text-sm font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-smooth"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            NeonButton,
            {
              onClick: handleAddBalance,
              isLoading: addBalance.isPending,
              "data-ocid": "wallet.add_balance_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                " Add"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed bg-secondary/40 rounded-lg px-3 py-2 border border-border/60", children: "After adding balance you will receive payment instructions to complete the top-up via EasyPaisa / JazzCash." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold text-foreground mb-3 flex items-center gap-2", children: [
          "Transaction History",
          transactions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono text-muted-foreground font-normal", children: [
            "(",
            transactions.length,
            ")"
          ] })
        ] }),
        txLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          LoadingSpinner,
          {
            size: "sm",
            className: "py-8",
            "data-ocid": "wallet.transactions_loading_state"
          }
        ) : txWithBalance.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": "wallet.transactions_empty_state",
            className: "rounded-2xl bg-card border border-dashed border-border p-10 flex flex-col items-center gap-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-6 h-6 text-muted-foreground/40" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-semibold text-muted-foreground", children: "No transactions yet" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/60 mt-0.5", children: "Add balance to get started" })
              ] })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: txWithBalance.map((tx, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            "data-ocid": `wallet.transaction.item.${i + 1}`,
            initial: { opacity: 0, y: 6 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: i * 0.04 },
            className: "flex items-center gap-3 rounded-xl bg-card border border-border px-4 py-3 hover:border-border/80 transition-smooth",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${tx.txType === "credit" ? "bg-green-500/10" : "bg-destructive/10"}`,
                  children: tx.txType === "credit" ? /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4 text-green-400" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { className: "w-4 h-4 text-destructive" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 mb-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-display font-semibold text-foreground truncate", children: tx.description }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TxBadge, { type: tx.txType }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-muted-foreground", children: new Date(tx.createdAt).toLocaleDateString("en-PK", {
                    day: "numeric",
                    month: "short",
                    year: "numeric"
                  }) })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    className: `font-mono font-bold text-sm ${tx.txType === "credit" ? "text-green-400" : "text-destructive"}`,
                    children: [
                      tx.txType === "credit" ? "+" : "-",
                      "Rs.",
                      " ",
                      tx.amount.toLocaleString()
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-xs text-muted-foreground", children: [
                  "Bal: Rs. ",
                  tx.runningBalance.toLocaleString()
                ] })
              ] })
            ]
          },
          tx.id
        )) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showInstructions && /* @__PURE__ */ jsxRuntimeExports.jsx(
      PaymentInstructionsModal,
      {
        amount: confirmedAmount,
        onClose: () => setShowInstructions(false)
      }
    ) })
  ] });
}
export {
  WalletPage as default
};
