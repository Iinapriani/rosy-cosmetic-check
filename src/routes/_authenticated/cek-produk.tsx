import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { Flag, ScanSearch, SearchX } from "lucide-react";
import { toast } from "sonner";
import { LevelBadge, PageHeader } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAppStore } from "@/lib/app-store";
import { assessProduct, findProduct, ingredientsOf, type Level } from "@/lib/kosmetik";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/cek-produk")({
  validateSearch: (search: Record<string, unknown>): { q?: string } => {
    const q = search["q"];
    return typeof q === "string" && q.trim() ? { q } : {};
  },
  head: () => ({
    meta: [
      { title: "Cek Produk — KosmetikCheck" },
      { name: "description", content: "Masukkan nama produk atau nomor izin edar untuk melihat status keamanan dan kandungannya." },
      { property: "og:title", content: "Cek Produk — KosmetikCheck" },
      { property: "og:description", content: "Masukkan nama produk atau nomor izin edar untuk melihat status keamanan dan kandungannya." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CheckPage,
});

const VERDICT: Record<Level, { box: string; text: string }> = {
  aman: { box: "bg-success-soft", text: "Produk terdaftar dan tidak mengandung bahan yang perlu diwaspadai." },
  perhatian: { box: "bg-warning-soft", text: "Produk terdaftar, tetapi ada kandungan yang perlu diwaspadai untuk kulit sensitif." },
  berbahaya: { box: "bg-danger-soft", text: "Jangan dipakai. Produk tidak punya izin edar atau mengandung bahan terlarang." },
};

function CheckPage() {
  const { q } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { products, recordCheck, addReport } = useAppStore();
  const [text, setText] = useState(q ?? "");

  useEffect(() => {
    setText(q ?? "");
  }, [q]);

  const product = q ? findProduct(products, q) : null;
  const level = product ? assessProduct(product) : null;

  function submit(event: FormEvent) {
    event.preventDefault();
    const query = text.trim();
    if (!query) return;
    recordCheck(query, findProduct(products, query)?.id ?? null);
    void navigate({ to: ".", search: { q: query } });
  }

  return (
    <>
      <PageHeader title="Cek Produk" description="Masukkan nama produk atau nomor izin edar yang tertera di kemasan." />

      <form onSubmit={submit} className="grid gap-3 rounded-3xl bg-gradient-blush p-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:p-7">
        <Input
          aria-label="Nama produk atau nomor izin edar"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Contoh: Glow Dew Serum atau NA18210100123"
          className="h-12 rounded-full bg-card px-5"
        />
        <Button type="submit" className="h-12 rounded-full px-7">
          <ScanSearch className="size-4" aria-hidden="true" />
          Cek sekarang
        </Button>
        <div className="flex flex-wrap gap-2 sm:col-span-2">
          <span className="py-1 text-xs text-muted-foreground">Coba:</span>
          {products.slice(0, 4).map((p) => (
            <button key={p.id} type="button" onClick={() => setText(p.name)} className="rounded-full bg-card px-3 py-1 text-xs font-medium text-secondary-foreground hover:bg-accent">
              {p.name}
            </button>
          ))}
        </div>
      </form>

      {q && product && level ? (
        <section className="mt-6 rounded-3xl bg-card p-6 shadow-soft sm:p-8" aria-label="Hasil pengecekan">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm text-muted-foreground">
                {product.brand} · {product.category}
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-foreground">{product.name}</h2>
            </div>
            <LevelBadge level={level} className="px-3.5 py-1.5 text-sm" />
          </div>
          <p className={cn("mt-5 rounded-2xl px-4 py-3 text-sm text-foreground", VERDICT[level].box)}>{VERDICT[level].text}</p>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Nomor izin edar</dt>
              <dd className="mt-1 font-medium text-foreground">{product.registered ? product.bpom : "Tidak ada"}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Status izin edar</dt>
              <dd className="mt-1 font-medium text-foreground">{product.registered ? "Terdaftar" : "Tidak terdaftar"}</dd>
            </div>
          </dl>
          <h3 className="mt-7 text-lg font-semibold">Kandungan</h3>
          <ul className="mt-3 divide-y divide-border">
            {ingredientsOf(product).map((item) => (
              <li key={item.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3">
                <div className="min-w-0">
                  <p className="font-medium text-foreground">{item.name}</p>
                  <p className="text-sm text-muted-foreground">{item.note}</p>
                </div>
                <LevelBadge level={item.level} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {q && !product ? (
        <section className="mt-6 rounded-3xl bg-card p-8 text-center shadow-soft" aria-label="Hasil pengecekan">
          <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-accent text-primary">
            <SearchX className="size-7" aria-hidden="true" />
          </span>
          <h2 className="mt-4 text-2xl font-semibold">Produk tidak ditemukan</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            “{q}” belum ada di data kami. Periksa lagi nomor izin edarnya, atau laporkan agar ditinjau admin.
          </p>
          <Button
            variant="secondary"
            className="mt-5 rounded-full"
            onClick={() => {
              addReport(q, "Produk tidak ditemukan saat pengecekan.");
              toast.success("Laporan terkirim ke admin.");
            }}
          >
            <Flag className="size-4" aria-hidden="true" />
            Laporkan produk ini
          </Button>
        </section>
      ) : null}
    </>
  );
}
