import { LoadingSpinner } from "@/components/LoadingSpinner";
import { NeonButton } from "@/components/NeonButton";
import { useAuth } from "@/hooks/useAuth";
import {
  useAddBalance,
  useMyTransactions,
  useWalletBalance,
} from "@/hooks/useBackend";
import type { Transaction } from "@/types";
import {
  ArrowDownLeft,
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Phone,
  Plus,
  TrendingDown,
  TrendingUp,
  Wallet,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const QUICK_AMOUNTS = [50, 100, 200, 500];
const ADMIN_PHONE = "03128737623";
const ADMIN_PHONE_DISPLAY = "0312-8737623";

function BalanceCard({
  balance,
  isLoading,
}: { balance: number; isLoading: boolean }) {
  return (
    <div className="border-glow rounded-2xl bg-card p-6 flex flex-col items-center gap-2 relative overflow-hidden">
      {/* Decorative glow blob */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-30%] left-1/2 -translate-x-1/2 w-48 h-24 rounded-full bg-primary/10 blur-2xl" />
      </div>
      <div className="relative z-10 flex flex-col items-center gap-2">
        <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center">
          <Wallet className="w-6 h-6 text-primary" />
        </div>
        <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
          Wallet Balance
        </p>
        {isLoading ? (
          <LoadingSpinner size="sm" data-ocid="wallet.balance_loading_state" />
        ) : (
          <p className="font-mono font-black text-4xl text-primary text-glow">
            Rs. {balance.toLocaleString()}
          </p>
        )}
      </div>
    </div>
  );
}

function PaymentInstructionsModal({
  amount,
  onClose,
}: {
  amount: number;
  onClose: () => void;
}) {
  const handleCopy = () => {
    navigator.clipboard.writeText(ADMIN_PHONE).catch(() => null);
    toast.success("Phone number copied!");
  };

  return (
    <motion.div
      data-ocid="wallet.payment_instructions.dialog"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
        transition={{ type: "spring", damping: 24, stiffness: 300 }}
        className="w-full max-w-sm rounded-2xl border-glow bg-card p-6 flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5 text-primary" />
          </div>
          <button
            type="button"
            onClick={onClose}
            data-ocid="wallet.payment_instructions.close_button"
            className="text-muted-foreground hover:text-foreground transition-smooth rounded-lg p-1"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div>
          <h3 className="font-display font-bold text-foreground text-lg mb-1">
            Payment Instructions
          </h3>
          <p className="text-sm text-muted-foreground">
            Your add balance request of{" "}
            <span className="font-mono font-bold text-primary">
              Rs. {amount}
            </span>{" "}
            has been submitted.
          </p>
        </div>

        {/* Steps */}
        <div className="bg-secondary/60 rounded-xl border border-border p-4 space-y-3">
          {[
            {
              icon: Phone,
              title: "Contact Admin",
              detail: "Send payment via EasyPaisa / JazzCash",
            },
            {
              icon: ArrowUpRight,
              title: "Send Amount",
              detail: `Transfer Rs. ${amount} to the number below`,
            },
            {
              icon: CheckCircle2,
              title: "Balance Credited",
              detail: "Your wallet will be updated within 24 hours",
            },
          ].map((step) => (
            <div key={step.title} className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center shrink-0 mt-0.5">
                <step.icon className="w-3.5 h-3.5 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-display font-semibold text-foreground">
                  {step.title}
                </p>
                <p className="text-xs text-muted-foreground">{step.detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Phone number */}
        <div className="flex items-center justify-between rounded-xl border border-primary/30 bg-primary/5 px-4 py-3">
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-primary shrink-0" />
            <span className="font-mono font-bold text-primary text-sm">
              {ADMIN_PHONE_DISPLAY}
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            data-ocid="wallet.payment_instructions.copy_button"
            className="text-muted-foreground hover:text-primary transition-smooth rounded p-1"
            aria-label="Copy phone number"
          >
            <Copy className="w-4 h-4" />
          </button>
        </div>

        <NeonButton
          className="w-full"
          onClick={onClose}
          data-ocid="wallet.payment_instructions.confirm_button"
        >
          Got It
        </NeonButton>
      </motion.div>
    </motion.div>
  );
}

function TxBadge({ type }: { type: Transaction["txType"] }) {
  return type === "credit" ? (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-green-500/10 text-green-400 border border-green-500/20">
      <ArrowDownLeft className="w-2.5 h-2.5" /> Credit
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-destructive/10 text-destructive border border-destructive/20">
      <ArrowUpRight className="w-2.5 h-2.5" /> Debit
    </span>
  );
}

export default function WalletPage() {
  const { isAuthenticated, login } = useAuth();
  const { data: balance = 0, isLoading: balanceLoading } = useWalletBalance();
  const { data: transactions = [], isLoading: txLoading } = useMyTransactions();
  const addBalance = useAddBalance();
  const [amount, setAmount] = useState("");
  const [showInstructions, setShowInstructions] = useState(false);
  const [confirmedAmount, setConfirmedAmount] = useState(0);

  const handleAddBalance = async () => {
    const num = Number(amount);
    if (!num || num < 10) {
      toast.error("Minimum top-up is Rs. 10");
      return;
    }
    try {
      await addBalance.mutateAsync(num);
      setConfirmedAmount(num);
      setShowInstructions(true);
      setAmount("");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to add balance");
    }
  };

  // Compute running balance (chronological order — oldest first → running sum)
  const txWithBalance = (() => {
    const sorted = [...transactions].sort((a, b) => a.createdAt - b.createdAt);
    let running = 0;
    const result = sorted.map((tx) => {
      running += tx.txType === "credit" ? tx.amount : -tx.amount;
      return { ...tx, runningBalance: running };
    });
    return result.reverse(); // newest first for display
  })();

  if (!isAuthenticated) {
    return (
      <div
        data-ocid="wallet.empty_state"
        className="flex flex-col items-center justify-center min-h-[60vh] gap-5 text-center px-4"
      >
        <div className="w-20 h-20 rounded-2xl border-glow bg-primary/10 flex items-center justify-center pulse-glow">
          <Wallet className="w-10 h-10 text-primary" />
        </div>
        <div>
          <h2 className="font-display font-bold text-foreground text-xl mb-1">
            Login to Access Wallet
          </h2>
          <p className="text-sm text-muted-foreground max-w-xs">
            Manage your balance, top up funds, and track all your transactions.
          </p>
        </div>
        <NeonButton size="lg" onClick={login} data-ocid="wallet.login_button">
          Login with Internet Identity
        </NeonButton>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col gap-5 py-2 animate-fade-in">
        {/* Balance Card */}
        <BalanceCard balance={balance} isLoading={balanceLoading} />

        {/* Add Balance */}
        <div className="border border-border rounded-2xl bg-card p-4 flex flex-col gap-3">
          <h3 className="font-display font-bold text-foreground flex items-center gap-2">
            <Plus className="w-4 h-4 text-primary" /> Add Balance
          </h3>

          {/* Quick amounts */}
          <div className="grid grid-cols-4 gap-2">
            {QUICK_AMOUNTS.map((amt) => (
              <button
                key={amt}
                type="button"
                data-ocid={`wallet.quick_amount.${amt}`}
                onClick={() => setAmount(String(amt))}
                className={`rounded-xl border py-2.5 text-sm font-mono font-semibold transition-smooth ${
                  amount === String(amt)
                    ? "border-primary bg-primary/10 text-primary glow-cyan"
                    : "border-border bg-secondary text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {amt}
              </button>
            ))}
          </div>

          {/* Custom input + button */}
          <div className="flex gap-2">
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-mono text-xs pointer-events-none">
                Rs.
              </span>
              <input
                data-ocid="wallet.amount_input"
                type="number"
                min="10"
                placeholder="Custom amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-secondary border border-border rounded-xl pl-9 pr-3 py-2.5 text-sm font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-smooth"
              />
            </div>
            <NeonButton
              onClick={handleAddBalance}
              isLoading={addBalance.isPending}
              data-ocid="wallet.add_balance_button"
            >
              <Plus className="w-4 h-4" /> Add
            </NeonButton>
          </div>

          <p className="text-xs text-muted-foreground leading-relaxed bg-secondary/40 rounded-lg px-3 py-2 border border-border/60">
            After adding balance you will receive payment instructions to
            complete the top-up via EasyPaisa / JazzCash.
          </p>
        </div>

        {/* Transaction History */}
        <div>
          <h3 className="font-display font-bold text-foreground mb-3 flex items-center gap-2">
            Transaction History
            {transactions.length > 0 && (
              <span className="text-xs font-mono text-muted-foreground font-normal">
                ({transactions.length})
              </span>
            )}
          </h3>

          {txLoading ? (
            <LoadingSpinner
              size="sm"
              className="py-8"
              data-ocid="wallet.transactions_loading_state"
            />
          ) : txWithBalance.length === 0 ? (
            <div
              data-ocid="wallet.transactions_empty_state"
              className="rounded-2xl bg-card border border-dashed border-border p-10 flex flex-col items-center gap-3"
            >
              <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
                <Wallet className="w-6 h-6 text-muted-foreground/40" />
              </div>
              <div className="text-center">
                <p className="text-sm font-display font-semibold text-muted-foreground">
                  No transactions yet
                </p>
                <p className="text-xs text-muted-foreground/60 mt-0.5">
                  Add balance to get started
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {txWithBalance.map((tx, i) => (
                <motion.div
                  key={tx.id}
                  data-ocid={`wallet.transaction.item.${i + 1}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="flex items-center gap-3 rounded-xl bg-card border border-border px-4 py-3 hover:border-border/80 transition-smooth"
                >
                  {/* Icon */}
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      tx.txType === "credit"
                        ? "bg-green-500/10"
                        : "bg-destructive/10"
                    }`}
                  >
                    {tx.txType === "credit" ? (
                      <TrendingUp className="w-4 h-4 text-green-400" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-destructive" />
                    )}
                  </div>

                  {/* Description + date */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="text-sm font-display font-semibold text-foreground truncate">
                        {tx.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <TxBadge type={tx.txType} />
                      <span className="font-mono text-xs text-muted-foreground">
                        {new Date(tx.createdAt).toLocaleDateString("en-PK", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  </div>

                  {/* Amount + running balance */}
                  <div className="text-right shrink-0">
                    <p
                      className={`font-mono font-bold text-sm ${
                        tx.txType === "credit"
                          ? "text-green-400"
                          : "text-destructive"
                      }`}
                    >
                      {tx.txType === "credit" ? "+" : "-"}Rs.{" "}
                      {tx.amount.toLocaleString()}
                    </p>
                    <p className="font-mono text-xs text-muted-foreground">
                      Bal: Rs. {tx.runningBalance.toLocaleString()}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Payment Instructions Modal */}
      <AnimatePresence>
        {showInstructions && (
          <PaymentInstructionsModal
            amount={confirmedAmount}
            onClose={() => setShowInstructions(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
