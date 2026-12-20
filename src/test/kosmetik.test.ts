import { describe, expect, it } from "vitest";
import { assessProduct, authenticate, type Product } from "@/lib/kosmetik";

const base: Product = { id: "x", name: "Uji", brand: "Uji", category: "Serum", bpom: "NA1", registered: true, ingredientIds: ["aqua", "glycerin"] };

describe("penilaian keamanan produk", () => {
  it("aman bila terdaftar dan semua bahan aman", () => {
    expect(assessProduct(base)).toBe("aman");
  });
  it("perlu perhatian bila ada bahan yang perlu diwaspadai", () => {
    expect(assessProduct({ ...base, ingredientIds: ["aqua", "fragrance"] })).toBe("perhatian");
  });
  it("berbahaya bila ada bahan terlarang", () => {
    expect(assessProduct({ ...base, ingredientIds: ["aqua", "fragrance", "merkuri"] })).toBe("berbahaya");
  });
  it("berbahaya bila tidak punya izin edar", () => {
    expect(assessProduct({ ...base, registered: false })).toBe("berbahaya");
  });
});

describe("login akun demo", () => {
  it("menerima akun demo pada peran yang benar", () => {
    expect(authenticate("admin@kosmetikcheck.id", "admin123", "admin")?.role).toBe("admin");
    expect(authenticate("client@kosmetikcheck.id", "client123", "client")?.role).toBe("client");
  });
  it("menolak kata sandi salah atau peran yang tidak cocok", () => {
    expect(authenticate("admin@kosmetikcheck.id", "salah", "admin")).toBeNull();
    expect(authenticate("client@kosmetikcheck.id", "client123", "admin")).toBeNull();
  });
});
