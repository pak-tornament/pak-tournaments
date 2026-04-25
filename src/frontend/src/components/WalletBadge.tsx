import { cn } from "@/lib/utils";
import { Wallet } from "lucide-react";

interface WalletBadgeProps {
  balance: number;
  className?: string;
  onClick?: () => void;
}

export function WalletBadge({ balance, className, onClick }: WalletBadgeProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-ocid="wallet.badge"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5",
        "border border-primary/40 bg-primary/10 text-primary",
        "transition-smooth hover:bg-primary/20 hover:border-primary/70 hover:glow-cyan",
        "font-mono text-sm font-semibold",
        className,
      )}
    >
      <Wallet className="w-3.5 h-3.5 shrink-0" />
      <span>Rs. {balance.toLocaleString()}</span>
    </button>
  );
}
