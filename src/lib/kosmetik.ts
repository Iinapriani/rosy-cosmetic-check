export type Level = "aman" | "perhatian" | "berbahaya";
export type Role = "admin" | "client";

export type Ingredient = { id: string; name: string; level: Level; note: string };

export type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  bpom: string;
  registered: boolean;
  ingredientIds: string[];
};

export type Account = { id: string; name: string; email: string; password: string; role: Role };

export type Check = {
  id: string;
  query: string;
  productId: string | null;
  userEmail: string;
  userName: string;
  date: string;
};

export type ReportState = "baru" | "ditinjau" | "selesai";

export type Report = {
  id: string;
  productName: string;
  note: string;
  userEmail: string;
  userName: string;
  date: string;
  state: ReportState;
};

export const LEVEL_LABEL: Record<Level, string> = {
  aman: "Aman",
  perhatian: "Perlu perhatian",
  berbahaya: "Berbahaya",
};

export const REPORT_LABEL: Record<ReportState, string> = {
  baru: "Baru",
  ditinjau: "Ditinjau",
  selesai: "Selesai",
};

export const CATEGORIES = ["Serum", "Pelembap", "Tabir surya", "Bibir", "Pembersih", "Krim malam"];

export const INGREDIENTS: Ingredient[] = [
  { id: "aqua", name: "Aqua", level: "aman", note: "Pelarut dasar." },
  { id: "glycerin", name: "Glycerin", level: "aman", note: "Menjaga kelembapan kulit." },
  { id: "niacinamide", name: "Niacinamide", level: "aman", note: "Membantu meratakan warna kulit." },
  { id: "hyaluronic", name: "Hyaluronic Acid", level: "aman", note: "Mengikat air di kulit." },
  { id: "vitc", name: "Ascorbic Acid", level: "aman", note: "Vitamin C, antioksidan." },
  { id: "ceramide", name: "Ceramide NP", level: "aman", note: "Memperkuat lapisan pelindung kulit." },
  { id: "zinc", name: "Zinc Oxide", level: "aman", note: "Penyaring sinar UV mineral." },
  { id: "shea", name: "Shea Butter", level: "aman", note: "Melembutkan kulit dan bibir." },
  { id: "centella", name: "Centella Asiatica Extract", level: "aman", note: "Menenangkan kulit." },
  { id: "fragrance", name: "Fragrance", level: "perhatian", note: "Dapat memicu iritasi pada kulit sensitif." },
  { id: "alcohol", name: "Alcohol Denat", level: "perhatian", note: "Dapat membuat kulit kering." },
  { id: "paraben", name: "Methylparaben", level: "perhatian", note: "Pengawet, hindari jika kulit sensitif." },
  { id: "sls", name: "Sodium Lauryl Sulfate", level: "perhatian", note: "Pembersih kuat, bisa mengiritasi." },
  { id: "merkuri", name: "Merkuri", level: "berbahaya", note: "Dilarang dalam kosmetik, merusak ginjal dan saraf." },
  { id: "hidrokuinon", name: "Hidrokuinon", level: "berbahaya", note: "Dilarang dalam kosmetik bebas." },
  { id: "retinoat", name: "Asam Retinoat", level: "berbahaya", note: "Hanya boleh dengan resep dokter." },
  { id: "rhodamin", name: "Rhodamin B", level: "berbahaya", note: "Pewarna tekstil, dilarang dalam kosmetik." },
];

export const PRODUCTS: Product[] = [
  { id: "p1", name: "Glow Dew Serum Vitamin C", brand: "Mayra Beauty", category: "Serum", bpom: "NA18210100123", registered: true, ingredientIds: ["aqua", "vitc", "niacinamide", "glycerin", "hyaluronic"] },
  { id: "p2", name: "Rosé Velvet Lip Tint", brand: "Sekar Ayu", category: "Bibir", bpom: "NA18211300456", registered: true, ingredientIds: ["aqua", "glycerin", "shea", "fragrance"] },
  { id: "p3", name: "Krim Putih Kilat 7 Hari", brand: "Cantika Lab", category: "Krim malam", bpom: "-", registered: false, ingredientIds: ["aqua", "merkuri", "hidrokuinon", "fragrance"] },
  { id: "p4", name: "Barrier Calm Moisturizer", brand: "Tirta Skin", category: "Pelembap", bpom: "NA18220100789", registered: true, ingredientIds: ["aqua", "ceramide", "centella", "glycerin"] },
  { id: "p5", name: "Daily Shield SPF 50", brand: "Mayra Beauty", category: "Tabir surya", bpom: "NA18221700234", registered: true, ingredientIds: ["aqua", "zinc", "glycerin", "alcohol"] },
  { id: "p6", name: "Fresh Foam Cleanser", brand: "Lunaria", category: "Pembersih", bpom: "NA18200200567", registered: true, ingredientIds: ["aqua", "sls", "glycerin", "fragrance"] },
  { id: "p7", name: "Night Peel Cream Racikan", brand: "Dara Glow", category: "Krim malam", bpom: "-", registered: false, ingredientIds: ["aqua", "retinoat", "hidrokuinon"] },
  { id: "p8", name: "Hydra Plump Essence", brand: "Tirta Skin", category: "Serum", bpom: "NA18230100345", registered: true, ingredientIds: ["aqua", "hyaluronic", "niacinamide", "centella"] },
  { id: "p9", name: "Cherry Pop Lip Cream", brand: "Pipi Merona", category: "Bibir", bpom: "NA18201300912", registered: true, ingredientIds: ["shea", "rhodamin", "fragrance"] },
  { id: "p10", name: "Soft Cloud Gel Moisturizer", brand: "Lunaria", category: "Pelembap", bpom: "NA18220100678", registered: true, ingredientIds: ["aqua", "glycerin", "hyaluronic", "paraben"] },
  { id: "p11", name: "Mineral Milk Sunscreen SPF 35", brand: "Sekar Ayu", category: "Tabir surya", bpom: "NA18231700101", registered: true, ingredientIds: ["aqua", "zinc", "ceramide", "glycerin"] },
  { id: "p12", name: "Gentle Rice Cleanser", brand: "Mayra Beauty", category: "Pembersih", bpom: "NA18210200222", registered: true, ingredientIds: ["aqua", "glycerin", "centella"] },
];

export const DEMO_ACCOUNTS: Account[] = [
  { id: "u-admin", name: "Admin Rania", email: "admin@kosmetikcheck.id", password: "admin123", role: "admin" },
  { id: "u-client", name: "Sinta Maharani", email: "client@kosmetikcheck.id", password: "client123", role: "client" },
];

export const MEMBERS = [
  { name: "Sinta Maharani", email: "client@kosmetikcheck.id", joined: "2026-09-02", checks: 4 },
  { name: "Dewi Lestari", email: "dewi@contoh.id", joined: "2026-10-11", checks: 9 },
  { name: "Putri Anggraini", email: "putri@contoh.id", joined: "2026-11-05", checks: 3 },
  { name: "Nadia Safitri", email: "nadia@contoh.id", joined: "2026-11-28", checks: 6 },
];

const c = "client@kosmetikcheck.id";
export const INITIAL_CHECKS: Check[] = [
  { id: "c1", query: "Glow Dew Serum Vitamin C", productId: "p1", userEmail: c, userName: "Sinta Maharani", date: "2026-12-18T09:20:00" },
  { id: "c2", query: "Krim Putih Kilat 7 Hari", productId: "p3", userEmail: c, userName: "Sinta Maharani", date: "2026-12-16T19:05:00" },
  { id: "c3", query: "Rosé Velvet Lip Tint", productId: "p2", userEmail: c, userName: "Sinta Maharani", date: "2026-12-12T13:40:00" },
  { id: "c4", query: "Serum Emas 24K", productId: null, userEmail: c, userName: "Sinta Maharani", date: "2026-12-08T08:15:00" },
  { id: "c5", query: "Cherry Pop Lip Cream", productId: "p9", userEmail: "dewi@contoh.id", userName: "Dewi Lestari", date: "2026-12-17T16:30:00" },
  { id: "c6", query: "Daily Shield SPF 50", productId: "p5", userEmail: "nadia@contoh.id", userName: "Nadia Safitri", date: "2026-12-15T10:10:00" },
  { id: "c7", query: "Night Peel Cream Racikan", productId: "p7", userEmail: "putri@contoh.id", userName: "Putri Anggraini", date: "2026-12-14T21:45:00" },
];

export const INITIAL_REPORTS: Report[] = [
  { id: "r1", productName: "Serum Emas 24K", note: "Dijual di marketplace tanpa nomor izin edar, kulit terasa panas setelah dipakai.", userEmail: c, userName: "Sinta Maharani", date: "2026-12-08T08:30:00", state: "ditinjau" },
  { id: "r2", productName: "Krim Putih Kilat 7 Hari", note: "Kemasan tanpa label kandungan dan tanggal kedaluwarsa.", userEmail: "dewi@contoh.id", userName: "Dewi Lestari", date: "2026-12-17T11:00:00", state: "baru" },
  { id: "r3", productName: "Masker Arang Peel Off", note: "Nomor izin edar di kemasan tidak cocok dengan nama produk.", userEmail: "putri@contoh.id", userName: "Putri Anggraini", date: "2026-12-10T15:20:00", state: "selesai" },
];

const ingredientMap = new Map(INGREDIENTS.map((i) => [i.id, i]));

export function ingredientsOf(product: Product): Ingredient[] {
  return product.ingredientIds.flatMap((id) => {
    const found = ingredientMap.get(id);
    return found ? [found] : [];
  });
}

/** Berbahaya: tanpa izin edar atau ada bahan terlarang. Perlu perhatian: ada bahan yang perlu diwaspadai. Selain itu aman. */
export function assessProduct(product: Product): Level {
  const levels = ingredientsOf(product).map((i) => i.level);
  if (!product.registered || levels.includes("berbahaya")) return "berbahaya";
  if (levels.includes("perhatian")) return "perhatian";
  return "aman";
}

export function findProduct(products: Product[], query: string): Product | null {
  const q = query.trim().toLowerCase();
  if (!q) return null;
  return (
    products.find((p) => p.bpom.toLowerCase() === q) ??
    products.find((p) => p.name.toLowerCase() === q) ??
    products.find((p) => `${p.brand} ${p.name}`.toLowerCase().includes(q)) ??
    null
  );
}

export function authenticate(email: string, password: string, role: Role): Account | null {
  const account = DEMO_ACCOUNTS.find(
    (a) => a.email === email.trim().toLowerCase() && a.password === password && a.role === role,
  );
  return account ?? null;
}
