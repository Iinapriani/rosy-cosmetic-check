import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { toast } from "sonner";
import { LevelBadge, PageHeader, formatDate } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useAppStore } from "@/lib/app-store";
import { REPORT_LABEL, assessProduct, type ReportState } from "@/lib/kosmetik";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/laporan")({
  head: () => ({
    meta: [
      { title: "Riwayat & Laporan — KosmetikCheck" },
      { name: "description", content: "Riwayat pengecekan kosmetik dan laporan produk mencurigakan." },
      { property: "og:title", content: "Riwayat & Laporan — KosmetikCheck" },
      { property: "og:description", content: "Riwayat pengecekan kosmetik dan laporan produk mencurigakan." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ReportsPage,
});

const STATES: ReportState[] = ["baru", "ditinjau", "selesai"];
const STATE_STYLE: Record<ReportState, string> = {
  baru: "bg-accent text-accent-foreground",
  ditinjau: "bg-warning-soft text-warning",
  selesai: "bg-success-soft text-success",
};

function ReportsPage() {
  const { user, products, checks, reports, addReport, setReportState } = useAppStore();
  const [productName, setProductName] = useState("");
  const [note, setNote] = useState("");
  if (!user) return null;
  const isAdmin = user.role === "admin";
  const byId = new Map(products.map((p) => [p.id, p]));
  const shownChecks = isAdmin ? checks : checks.filter((c) => c.userEmail === user.email);
  const shownReports = isAdmin ? reports : reports.filter((r) => r.userEmail === user.email);

  function submit(event: FormEvent) {
    event.preventDefault();
    addReport(productName.trim(), note.trim());
    toast.success("Laporan terkirim ke admin.");
    setProductName("");
    setNote("");
  }

  return (
    <>
      <PageHeader
        title={isAdmin ? "Laporan & Pengecekan" : "Riwayat & Laporan"}
        description={isAdmin ? "Tinjau laporan pengguna dan lihat semua pengecekan." : "Lihat pengecekan Anda dan laporkan produk mencurigakan."}
      />

      <Tabs defaultValue={isAdmin ? "laporan" : "riwayat"}>
        <TabsList className="rounded-full">
          <TabsTrigger value="riwayat" className="rounded-full px-5">
            {isAdmin ? "Semua pengecekan" : "Riwayat pengecekan"}
          </TabsTrigger>
          <TabsTrigger value="laporan" className="rounded-full px-5">
            {isAdmin ? "Laporan pengguna" : "Laporan saya"}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="riwayat" className="mt-5">
          <ul className="divide-y divide-border rounded-3xl bg-card px-5 shadow-soft sm:px-7">
            {shownChecks.map((check) => {
              const product = check.productId ? byId.get(check.productId) : undefined;
              return (
                <li key={check.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-4">
                  <div className="min-w-0">
                    <p className="truncate font-medium text-foreground">{check.query}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {isAdmin ? `${check.userName} · ` : ""}
                      {formatDate(check.date)}
                    </p>
                  </div>
                  {product ? (
                    <LevelBadge level={assessProduct(product)} />
                  ) : (
                    <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">Tidak ditemukan</span>
                  )}
                </li>
              );
            })}
            {shownChecks.length === 0 ? <li className="py-8 text-center text-sm text-muted-foreground">Belum ada pengecekan.</li> : null}
          </ul>
        </TabsContent>

        <TabsContent value="laporan" className="mt-5">
          <div className={cn("grid gap-6", !isAdmin && "lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]")}>
            <ul className="space-y-3">
              {shownReports.map((report) => (
                <li key={report.id} className="rounded-3xl bg-card p-5 shadow-soft">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="text-lg font-semibold text-foreground">{report.productName}</h2>
                      <p className="text-xs text-muted-foreground">
                        {isAdmin ? `${report.userName} · ` : ""}
                        {formatDate(report.date)}
                      </p>
                    </div>
                    {isAdmin ? (
                      <Select value={report.state} onValueChange={(v) => setReportState(report.id, v as ReportState)}>
                        <SelectTrigger aria-label={`Status laporan ${report.productName}`} className="h-9 w-36 rounded-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {STATES.map((s) => (
                            <SelectItem key={s} value={s}>
                              {REPORT_LABEL[s]}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    ) : (
                      <span className={cn("rounded-full px-2.5 py-1 text-xs font-semibold", STATE_STYLE[report.state])}>{REPORT_LABEL[report.state]}</span>
                    )}
                  </div>
                  <p className="mt-3 text-sm text-foreground">{report.note}</p>
                </li>
              ))}
              {shownReports.length === 0 ? <li className="rounded-3xl bg-card p-8 text-center text-sm text-muted-foreground shadow-soft">Belum ada laporan.</li> : null}
            </ul>

            {!isAdmin ? (
              <form onSubmit={submit} className="h-fit space-y-4 rounded-3xl bg-gradient-blush p-6">
                <h2 className="text-xl font-semibold">Buat laporan</h2>
                <div className="space-y-2">
                  <Label htmlFor="r-name">Nama produk</Label>
                  <Input id="r-name" required value={productName} onChange={(e) => setProductName(e.target.value)} className="bg-card" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="r-note">Keterangan</Label>
                  <Textarea id="r-note" required rows={4} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Ceritakan apa yang mencurigakan dari produk ini" className="bg-card" />
                </div>
                <Button type="submit" className="w-full rounded-full">
                  <Send className="size-4" aria-hidden="true" />
                  Kirim laporan
                </Button>
              </form>
            ) : null}
          </div>
        </TabsContent>
      </Tabs>
    </>
  );
}
