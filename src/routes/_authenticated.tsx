import { Link, Outlet, createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { ClipboardList, LayoutDashboard, LogOut, Package, ScanSearch } from "lucide-react";
import { Logo } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/lib/app-store";

export const Route = createFileRoute("/_authenticated")({
  component: AppLayout,
});

const NAV = [
  { to: "/dashboard", label: "Beranda", icon: LayoutDashboard },
  { to: "/cek-produk", label: "Cek Produk", icon: ScanSearch },
  { to: "/produk", label: "Katalog", icon: Package },
  { to: "/laporan", label: "Laporan", icon: ClipboardList },
] as const;

function AppLayout() {
  const { ready, user, logout } = useAppStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (ready && !user) void navigate({ to: "/" });
  }, [ready, user, navigate]);

  if (!ready || !user) return <div className="min-h-screen bg-background" />;

  return (
    <div className="min-h-screen bg-background lg:grid lg:grid-cols-[17rem_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-screen flex-col border-r border-border bg-card p-6 lg:flex">
        <Logo />
        <nav className="mt-10 flex flex-col gap-1" aria-label="Menu utama">
          {NAV.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className="flex items-center gap-3 rounded-full px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              activeProps={{ className: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground" }}
            >
              <Icon className="size-4.5" aria-hidden="true" />
              {label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto rounded-2xl bg-muted p-4">
          <p className="truncate text-sm font-semibold text-foreground">{user.name}</p>
          <p className="truncate text-xs text-muted-foreground">{user.email}</p>
          <span className="mt-2 inline-block rounded-full bg-card px-2.5 py-0.5 text-xs font-semibold text-primary">
            {user.role === "admin" ? "Admin" : "Client"}
          </span>
          <Button variant="outline" size="sm" className="mt-3 w-full rounded-full" onClick={logout}>
            <LogOut className="size-4" aria-hidden="true" />
            Keluar
          </Button>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-20 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border bg-card/90 px-4 py-3 backdrop-blur lg:hidden">
          <Logo />
          <Button variant="outline" size="sm" className="shrink-0 rounded-full" onClick={logout}>
            <LogOut className="size-4" aria-hidden="true" />
            Keluar
          </Button>
        </header>
        <main className="mx-auto max-w-6xl px-4 pt-6 pb-28 sm:px-8 lg:py-10">
          <Outlet />
        </main>
        <nav className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-4 border-t border-border bg-card lg:hidden" aria-label="Menu utama">
          {NAV.map(({ to, label, icon: Icon }) => (
            <Link key={to} to={to} className="flex flex-col items-center gap-1 py-2.5 text-xs font-medium text-muted-foreground" activeProps={{ className: "text-primary" }}>
              <Icon className="size-5" aria-hidden="true" />
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
