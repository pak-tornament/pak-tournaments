import { BottomNav } from "@/components/BottomNav";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { NeonButton } from "@/components/NeonButton";
import { WalletBadge } from "@/components/WalletBadge";
import { useAuth } from "@/hooks/useAuth";
import { useWalletBalance } from "@/hooks/useBackend";
import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";
import { LogIn, LogOut, Settings } from "lucide-react";
import type { ReactNode } from "react";

interface AppLayoutProps {
  children: ReactNode;
  className?: string;
  hideNav?: boolean;
}

function Header() {
  const { isAuthenticated, isLoading, login, logout } = useAuth();
  const { data: balance = 0 } = useWalletBalance();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 bg-card border-b border-border shadow-neon-sm">
      <div className="flex items-center justify-between px-4 h-14 max-w-lg mx-auto w-full">
        {/* Logo */}
        <button
          type="button"
          data-ocid="header.logo_button"
          onClick={() => navigate({ to: "/" })}
          className="flex items-center gap-2 transition-smooth hover:opacity-80"
        >
          <div className="w-7 h-7 rounded-lg border-glow flex items-center justify-center bg-primary/10">
            <span className="font-display font-black text-primary text-xs text-glow">
              PT
            </span>
          </div>
          <span className="font-display font-bold text-foreground text-sm tracking-wide leading-tight">
            Pak <span className="text-primary text-glow">Tournaments</span>
          </span>
        </button>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {isLoading ? (
            <LoadingSpinner size="sm" />
          ) : isAuthenticated ? (
            <>
              <WalletBadge
                balance={balance}
                onClick={() => navigate({ to: "/wallet" })}
              />
              <button
                type="button"
                data-ocid="header.settings_button"
                onClick={() => navigate({ to: "/dashboard" })}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-primary transition-smooth"
                aria-label="Dashboard"
              >
                <Settings className="w-4 h-4" />
              </button>
              <button
                type="button"
                data-ocid="header.logout_button"
                onClick={logout}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive transition-smooth"
                aria-label="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <NeonButton
              size="sm"
              onClick={login}
              data-ocid="header.login_button"
            >
              <LogIn className="w-3.5 h-3.5" />
              Login
            </NeonButton>
          )}
        </div>
      </div>
    </header>
  );
}

export function AppLayout({
  children,
  className,
  hideNav = false,
}: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main
        className={cn(
          "flex-1 w-full max-w-lg mx-auto px-4 py-4",
          !hideNav && "pb-24",
          className,
        )}
      >
        {children}
      </main>
      {!hideNav && <BottomNav />}
      <footer className="hidden">
        <p>
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
