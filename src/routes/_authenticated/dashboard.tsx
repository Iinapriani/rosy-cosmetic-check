import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ClipboardList, Package, ScanSearch, ShieldAlert, ShieldCheck, Users } from "lucide-react";
import { LevelBadge, PageHeader, formatDate } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/lib/app-store";
import { LEVEL_LABEL, MEMBERS, assessProduct, type Level } from "@/lib/kosmetik";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [
      { title: "Beranda — KosmetikCheck" },
      { name: "description", content: "Ringkasan pengecekan kosmetik, peringatan produk, dan laporan terbaru." },
      { property: "og:title", content: "Beranda — KosmetikCheck" },
      { property: "og:description", content: "Ringkasan pengecekan kosmetik, peringatan produk, dan laporan terbaru." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Dashboard,
});

const BAR: Record<Level, string> = { aman: "bg-success", perhatian: "bg-warning", berbahaya: "bg-destructive" };
const LEVELS: Level[] = ["aman", "perhatian", "berbahaya"];

function Dashboard() {
  const { user, products, checks, reports } = useAppStore();
  if (!user) return null;
  const isAdmin = user.role === "admin";
  const byId = new Map(products.map((p) => [p.id, p]));
  const myChecks = isAdmin ? checks : checks.filter((c) => c.userEmail === user.email);
  const myReports = isAdmin ? reports : reports.filter((r) => r.userEmail === user.email);
  const levelOf = (productId: string | null) => {
    const product = productId ? byId.get(productId) : undefined;
    return product ? assessProduct(product) : null;
  };
  const dangerous = products.filter((p) => assessProduct(p) === "berbahaya");

  const stats = isAdmin
    ? [
        { label: "Produk di katalog", value: products.length, icon: Package },
        { label: "Total pengecekan", value: checks.length, icon: ScanSearch },
        { label: "Laporan baru", value: reports.filter((r) => r.state === "baru").length, icon: ClipboardList },
        { label: "Pengguna", value: MEMBERS.length, icon: Users },
      ]
    : [
        { label: "Pengecekan saya", value: myChecks.length, icon: ScanSearch },
        { label: "Produk aman", value: myChecks.filter((c) => levelOf(c.productId) === "aman").length, icon: ShieldCheck },
        { label: "Produk berbahaya", value: myChecks.filter((c) => levelOf(c.productId) === "berbahaya").length, icon: ShieldAlert },
        { label: "Laporan saya", value: myReports.length, icon: ClipboardList },
      ];

  return (
    <>
      <PageHeader
        title={`Halo, ${user.name.split(" ")[0] ?? user.name}`}
        description={isAdmin ? "Pantau katalog, pengecekan, dan laporan pengguna." : "Cek keamanan kosmetik Anda sebelum dipakai."}
      >
        <Button asChild className="rounded-full">
          <Link to="/cek-produk">
            <ScanSearch className="size-4" aria-hidden="true" />
            Cek produk
          </Link>
        </Button>
      </PageHeader>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-3xl bg-card p-5 shadow-soft">
            <span className="flex size-10 items-center justify-center rounded-full bg-accent text-primary">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <p className="mt-4 font-display text-4xl font-semibold text-foreground">{value}</p>
            <p className="text-sm text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <section className="rounded-3xl bg-card p-6 shadow-soft">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-semibold">Pengecekan terbaru</h2>
            <Link to="/laporan" className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-primary">
              Lihat semua <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-border">
            {myChecks.slice(0, 5).map((check) => {
              const level = levelOf(check.productId);
              return (
                <li key={check.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate font-medium text-foreground">{check.query}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {isAdmin ? `${check.userName} · ` : ""}
                      {formatDate(check.date)}
                    </p>
                  </div>
                  {level ? (
                    <LevelBadge level={level} />
                  ) : (
                    <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">Tidak ditemukan</span>
                  )}
                </li>
              );
            })}
            {myChecks.length === 0 ? <li className="py-6 text-sm text-muted-foreground">Belum ada pengecekan.</li> : null}
          </ul>
        </section>

        <div className="space-y-6">
          <section className="rounded-3xl bg-card p-6 shadow-soft">
            <h2 className="text-xl font-semibold">Kondisi katalog</h2>
            <div className="mt-4 space-y-3">
              {LEVELS.map((level) => {
                const count = products.filter((p) => assessProduct(p) === level).length;
                const percent = products.length ? Math.round((count / products.length) * 100) : 0;
                return (
                  <div key={level}>
                    <div className="flex justify-between text-sm">
                      <span className="text-foreground">{LEVEL_LABEL[level]}</span>
                      <span className="text-muted-foreground">{count} produk</span>
                    </div>
                    <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-muted">
                      <div className={`h-full rounded-full ${BAR[level]}`} style={{ width: `${percent}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="rounded-3xl bg-danger-soft p-6">
            <h2 className="flex items-center gap-2 text-xl font-semibold text-destructive">
              <ShieldAlert className="size-5" aria-hidden="true" />
              Peringatan produk
            </h2>
            <ul className="mt-3 space-y-2">
              {dangerous.slice(0, 4).map((product) => (
                <li key={product.id} className="text-sm text-foreground">
                  <span className="font-semibold">{product.name}</span>
                  <span className="text-muted-foreground"> · {product.registered ? "bahan terlarang" : "tanpa izin edar"}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
