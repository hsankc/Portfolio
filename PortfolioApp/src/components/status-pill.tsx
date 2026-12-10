import type { Locale, ProjectStatus } from "@/types/content";

const labels: Record<ProjectStatus, { tr: string; en: string }> = {
  live: { tr: "Yayında", en: "Live" },
  team: { tr: "Ekip projesi", en: "Team project" },
  client: { tr: "Müşteri işi", en: "Client work" },
  academic: { tr: "Ders projesi", en: "Course project" },
  pending: { tr: "Sonuç bekleniyor", en: "Result pending" }
};

const neutral = "border-slate-200 bg-slate-50 text-slate-700 dark:border-white/10 dark:bg-white/10 dark:text-slate-200";

export function StatusPill({ status, locale }: { status: ProjectStatus; locale: Locale }) {
  return <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-bold ${neutral}`}>{labels[status][locale]}</span>;
}

export function AwardPill({ label }: { label: string }) {
  return (
    <span className="inline-flex rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-800 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-200">
      {label}
    </span>
  );
}
