import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { FlaskConical, ScanSearch, ShieldCheck, Sparkles, UserRound } from "lucide-react";
import { Logo } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAppStore } from "@/lib/app-store";
import { DEMO_ACCOUNTS, type Role } from "@/lib/kosmetik";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Masuk — KosmetikCheck" },
      { name: "description", content: "Masuk sebagai admin atau client untuk mengecek izin edar dan kandungan kosmetik." },
      { property: "og:title", content: "Masuk — KosmetikCheck" },
      { property: "og:description", content: "Masuk sebagai admin atau client untuk mengecek izin edar dan kandungan kosmetik." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LoginPage,
});

const ROLES: { role: Role; label: string; icon: typeof UserRound }[] = [
  { role: "client", label: "Client", icon: UserRound },
  { role: "admin", label: "Admin", icon: ShieldCheck },
];

const POINTS = [
  { icon: ScanSearch, text: "Cek nomor izin edar dalam hitungan detik" },
  { icon: FlaskConical, text: "Lihat kandungan yang perlu diwaspadai" },
  { icon: Sparkles, text: "Simpan riwayat dan laporkan produk mencurigakan" },
];

function LoginPage() {
  const { ready, user, login } = useAppStore();
  const navigate = useNavigate();
  const [role, setRole] = useState<Role>("client");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (ready && user) void navigate({ to: "/dashboard" });
  }, [ready, user, navigate]);

  const demo = DEMO_ACCOUNTS.find((a) => a.role === role);

  function submit(event: FormEvent) {
    event.preventDefault();
    if (login(email, password, role)) {
      void navigate({ to: "/dashboard" });
    } else {
      setError(`Email atau kata sandi tidak cocok dengan akun ${role === "admin" ? "admin" : "client"}.`);
    }
  }

  return (
    <main className="grid min-h-screen bg-gradient-blush lg:grid-cols-2">
      <section className="relative hidden overflow-hidden p-12 lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -top-24 -left-24 size-96 rounded-full bg-primary-glow/40 blur-3xl" aria-hidden="true" />
        <div className="absolute right-0 bottom-0 size-80 rounded-full bg-primary/20 blur-3xl" aria-hidden="true" />
        <Logo className="relative" />
        <div className="relative max-w-md">
          <h1 className="text-5xl leading-tight font-semibold text-foreground">Cantik itu aman. Cek dulu sebelum pakai.</h1>
          <ul className="mt-8 space-y-4">
            {POINTS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-foreground">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-card text-primary shadow-soft">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-sm text-muted-foreground">Versi demo dengan data contoh.</p>
      </section>

      <section className="flex items-center justify-center p-5 sm:p-10">
        <div className="w-full max-w-md rounded-3xl bg-card p-7 shadow-soft sm:p-9">
          <Logo className="lg:hidden" />
          <h2 className="mt-6 text-3xl font-semibold text-foreground lg:mt-0">Masuk ke akun</h2>
          <p className="mt-1.5 text-sm text-muted-foreground">Pilih jenis akun, lalu masuk.</p>

          <div className="mt-6 grid grid-cols-2 gap-1 rounded-full bg-muted p-1" role="group" aria-label="Jenis akun">
            {ROLES.map(({ role: r, label, icon: Icon }) => (
              <button
                key={r}
                type="button"
                aria-pressed={role === r}
                onClick={() => {
                  setRole(r);
                  setError("");
                }}
                className={cn(
                  "flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold transition-colors",
                  role === r ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>

          <form onSubmit={submit} className="mt-6 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nama@email.com" className="h-11 rounded-xl" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Kata sandi</Label>
              <Input id="password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="h-11 rounded-xl" />
            </div>
            {error ? (
              <p role="alert" className="rounded-xl bg-danger-soft px-3 py-2 text-sm text-destructive">
                {error}
              </p>
            ) : null}
            <Button type="submit" className="h-11 w-full rounded-full text-base">
              Masuk
            </Button>
          </form>

          {demo ? (
            <div className="mt-6 rounded-2xl border border-dashed border-border bg-muted/60 p-4">
              <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Akun demo {role === "admin" ? "admin" : "client"}</p>
              <div className="mt-2 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                <div className="min-w-0 text-sm text-foreground">
                  <p className="truncate font-medium">{demo.email}</p>
                  <p className="text-muted-foreground">Kata sandi: {demo.password}</p>
                </div>
                <Button
                  type="button"
                  variant="secondary"
                  className="shrink-0 rounded-full"
                  onClick={() => {
                    setEmail(demo.email);
                    setPassword(demo.password);
                    setError("");
                  }}
                >
                  Pakai akun demo
                </Button>
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </main>
  );
}
