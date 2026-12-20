import { Link, createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Plus, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { LevelBadge, PageHeader } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useAppStore } from "@/lib/app-store";
import { CATEGORIES, INGREDIENTS, LEVEL_LABEL, assessProduct, type Level } from "@/lib/kosmetik";

type Filters = { q?: string; kategori?: string; status?: string };

export const Route = createFileRoute("/_authenticated/produk")({
  validateSearch: (search: Record<string, unknown>): Filters => {
    const out: Filters = {};
    const q = search["q"];
    const kategori = search["kategori"];
    const status = search["status"];
    if (typeof q === "string" && q) out.q = q;
    if (typeof kategori === "string" && kategori) out.kategori = kategori;
    if (typeof status === "string" && status) out.status = status;
    return out;
  },
  head: () => ({
    meta: [
      { title: "Katalog Produk — KosmetikCheck" },
      { name: "description", content: "Daftar kosmetik beserta status keamanan, kategori, dan nomor izin edarnya." },
      { property: "og:title", content: "Katalog Produk — KosmetikCheck" },
      { property: "og:description", content: "Daftar kosmetik beserta status keamanan, kategori, dan nomor izin edarnya." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CatalogPage,
});

const LEVELS: Level[] = ["aman", "perhatian", "berbahaya"];
const ALL = "semua";

function CatalogPage() {
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  const { user, products, removeProduct } = useAppStore();
  const isAdmin = user?.role === "admin";

  function setFilter(key: keyof Filters, value: string) {
    void navigate({
      to: ".",
      replace: true,
      search: (prev) => {
        const next = { ...prev };
        if (value && value !== ALL) next[key] = value;
        else delete next[key];
        return next;
      },
    });
  }

  const q = (filters.q ?? "").toLowerCase();
  const shown = products.filter(
    (p) =>
      (!q || `${p.name} ${p.brand} ${p.bpom}`.toLowerCase().includes(q)) &&
      (!filters.kategori || p.category === filters.kategori) &&
      (!filters.status || assessProduct(p) === filters.status),
  );

  return (
    <>
      <PageHeader title="Katalog Produk" description={`${shown.length} dari ${products.length} produk ditampilkan.`}>
        {isAdmin ? <AddProductDialog /> : null}
      </PageHeader>

      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_11rem_11rem]">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input aria-label="Cari produk" value={filters.q ?? ""} onChange={(e) => setFilter("q", e.target.value)} placeholder="Cari nama, merek, atau nomor izin edar" className="h-11 rounded-full bg-card pl-11" />
        </div>
        <Select value={filters.kategori ?? ALL} onValueChange={(v) => setFilter("kategori", v)}>
          <SelectTrigger aria-label="Kategori" className="h-11 w-full rounded-full bg-card">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>Semua kategori</SelectItem>
            {CATEGORIES.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={filters.status ?? ALL} onValueChange={(v) => setFilter("status", v)}>
          <SelectTrigger aria-label="Status" className="h-11 w-full rounded-full bg-card">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>Semua status</SelectItem>
            {LEVELS.map((l) => (
              <SelectItem key={l} value={l}>
                {LEVEL_LABEL[l]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <ul className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map((product) => (
          <li key={product.id} className="flex flex-col rounded-3xl bg-card p-5 shadow-soft">
            <div className="flex items-start justify-between gap-2">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-blush font-display text-xl font-semibold text-primary">
                {product.brand.charAt(0)}
              </span>
              <LevelBadge level={assessProduct(product)} />
            </div>
            <h2 className="mt-4 text-lg leading-snug font-semibold text-foreground">{product.name}</h2>
            <p className="text-sm text-muted-foreground">
              {product.brand} · {product.category}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">Izin edar: {product.registered ? product.bpom : "tidak ada"}</p>
            <div className="mt-auto flex items-center gap-2 pt-4">
              <Button asChild variant="secondary" size="sm" className="flex-1 rounded-full">
                <Link to="/cek-produk" search={{ q: product.name }}>
                  Lihat detail
                </Link>
              </Button>
              {isAdmin ? (
                <Button
                  variant="outline"
                  size="icon"
                  className="size-9 shrink-0 rounded-full text-destructive"
                  aria-label={`Hapus ${product.name}`}
                  onClick={() => {
                    removeProduct(product.id);
                    toast.success("Produk dihapus dari katalog.");
                  }}
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                </Button>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
      {shown.length === 0 ? <p className="mt-10 text-center text-sm text-muted-foreground">Tidak ada produk yang cocok dengan pencarian.</p> : null}
    </>
  );
}

function AddProductDialog() {
  const { addProduct } = useAppStore();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0] ?? "Serum");
  const [bpom, setBpom] = useState("");
  const [registered, setRegistered] = useState(true);
  const [picked, setPicked] = useState<string[]>([]);

  function submit(event: FormEvent) {
    event.preventDefault();
    addProduct({ name: name.trim(), brand: brand.trim(), category, bpom: registered ? bpom.trim() : "-", registered, ingredientIds: picked });
    toast.success("Produk ditambahkan ke katalog.");
    setOpen(false);
    setName("");
    setBrand("");
    setBpom("");
    setPicked([]);
    setRegistered(true);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="rounded-full">
          <Plus className="size-4" aria-hidden="true" />
          Tambah produk
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Tambah produk</DialogTitle>
          <DialogDescription>Status keamanan dihitung otomatis dari izin edar dan kandungan.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="p-name">Nama produk</Label>
            <Input id="p-name" required value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="p-brand">Merek</Label>
              <Input id="p-brand" required value={brand} onChange={(e) => setBrand(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="p-category">Kategori</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger id="p-category" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex items-center justify-between gap-3 rounded-xl bg-muted px-4 py-3">
            <Label htmlFor="p-registered">Punya izin edar</Label>
            <Switch id="p-registered" checked={registered} onCheckedChange={setRegistered} />
          </div>
          {registered ? (
            <div className="space-y-2">
              <Label htmlFor="p-bpom">Nomor izin edar</Label>
              <Input id="p-bpom" required value={bpom} onChange={(e) => setBpom(e.target.value)} placeholder="NA18210100123" />
            </div>
          ) : null}
          <fieldset>
            <legend className="text-sm font-medium">Kandungan</legend>
            <div className="mt-2 grid max-h-44 gap-2 overflow-y-auto rounded-xl border border-border p-3 sm:grid-cols-2">
              {INGREDIENTS.map((item) => (
                <label key={item.id} className="flex items-center gap-2 text-sm">
                  <Checkbox
                    checked={picked.includes(item.id)}
                    onCheckedChange={(on) => setPicked((list) => (on === true ? [...list, item.id] : list.filter((i) => i !== item.id)))}
                  />
                  {item.name}
                </label>
              ))}
            </div>
          </fieldset>
          <DialogFooter>
            <Button type="submit" className="rounded-full">
              Simpan produk
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
