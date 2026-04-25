import { cn } from "@/lib/utils";
import { useLocation, useNavigate } from "@tanstack/react-router";
import { Home, LayoutDashboard, Shield, Swords } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", icon: Home, path: "/", ocid: "nav.home_tab" },
  { label: "BR", icon: Swords, path: "/br-matches", ocid: "nav.br_tab" },
  { label: "CS", icon: Shield, path: "/cs-matches", ocid: "nav.cs_tab" },
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
    ocid: "nav.dashboard_tab",
  },
];

export function BottomNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 flex items-stretch bg-card border-t border-border">
      {NAV_ITEMS.map((item) => {
        const isActive =
          pathname === item.path ||
          (item.path !== "/" && pathname.startsWith(item.path));
        return (
          <button
            key={item.path}
            type="button"
            data-ocid={item.ocid}
            onClick={() => navigate({ to: item.path })}
            className={cn(
              "flex-1 flex flex-col items-center justify-center gap-1 py-2 transition-smooth",
              "text-xs font-display font-medium tracking-wide",
              isActive
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <item.icon
              className={cn(
                "w-5 h-5 transition-smooth",
                isActive && "drop-shadow-[0_0_6px_oklch(0.7_0.23_195)]",
              )}
            />
            <span className={cn(isActive && "text-glow")}>{item.label}</span>
            {isActive && (
              <span className="absolute -top-[1px] w-8 h-[2px] rounded-full bg-primary glow-cyan" />
            )}
          </button>
        );
      })}
    </nav>
  );
}
