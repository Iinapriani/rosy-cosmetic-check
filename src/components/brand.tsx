import { format } from "date-fns";
import { id as localeId } from "date-fns/locale";
import { AlertTriangle, ShieldAlert, ShieldCheck } from "lucide-react";
import { LEVEL_LABEL, type Level } from "@/lib/kosmetik";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 64 64" className="size-9 shrink-0" aria-hidden="true">
        <rect width="64" height="64" rx="18" className="fill-primary" />
        <path d="M32 12c8 9 13 15.500 13 23a13 13 0 0 1-26 0c0-7.500 5-14 13-23z" className="fill-primary-foreground" />
        <path d="M26 35.500l4.500 4.500 8-9" fill="none" className="stroke-primary" strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="font-display text-xl font-semibold tracking-tight text-foreground">KosmetikCheck</span>
    </span>
  );
}

const LEVEL_STYLE: Record<Level, string> = {
  aman: "bg-success-soft text-success",
  perhatian: "bg-warning-soft text-warning",
  berbahaya: "bg-danger-soft text-destructive",
};

const LEVEL_ICON = { aman: ShieldCheck, perhatian: AlertTriangle, berbahaya: ShieldAlert };

export function LevelBadge({ level, className }: { level: Level; className?: string }) {
  const Icon = LEVEL_ICON[level];
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap", LEVEL_STYLE[level], className)}>
      <Icon className="size-3.5" aria-hidden="true" />
      {LEVEL_LABEL[level]}
    </span>
  );
}

export function formatDate(iso: string) {
  return format(new Date(iso), "d MMM yyyy", { locale: localeId });
}

export function PageHeader({ title, description, children }: { title: string; description: string; children?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <h1 className="text-3xl font-semibold text-foreground sm:text-4xl">{title}</h1>
        <p className="mt-1.5 text-sm text-muted-foreground">{description}</p>
      </div>
      {children}
    </div>
  );
}
