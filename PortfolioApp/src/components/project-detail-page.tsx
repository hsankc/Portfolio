import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import type { Locale, Project } from "@/types/content";
import { dictionary, routeFor } from "@/lib/i18n";
import { text } from "@/lib/content";
import { formatDate } from "@/lib/dates";
import { AppShell } from "@/components/app-shell";
import { Reveal } from "@/components/reveal";
import { AwardPill, StatusPill } from "@/components/status-pill";

type ProjectDetailPageProps = {
  locale: Locale;
  project: Project;
};

export function ProjectDetailPage({ locale, project }: ProjectDetailPageProps) {
  const copy = dictionary[locale];
  const tr = locale === "tr";
  const detailBlocks = [
    { title: tr ? "Sorun" : "Problem", body: project.problem },
    { title: tr ? "Nasıl çalışıyor" : "How it works", body: project.solution },
    { title: tr ? "Sonuç" : "Outcome", body: project.impact }
  ].filter((block): block is { title: string; body: NonNullable<Project["problem"]> } => Boolean(block.body));

  const facts = [
    { label: tr ? "Rol" : "Role", value: text(project.role, locale) },
    { label: tr ? "Tarih" : "Date", value: formatDate(project.date, locale) },
    project.eventName ? { label: tr ? "Etkinlik" : "Event", value: text(project.eventName, locale) } : null,
    project.award ? { label: tr ? "Derece" : "Result", value: text(project.award, locale) } : null,
    { label: tr ? "Teknolojiler" : "Stack", value: project.techStack.join(", ") }
  ].filter((fact): fact is { label: string; value: string } => Boolean(fact));

  return (
    <AppShell locale={locale}>
      <main className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8">
        <Link
          href={routeFor(locale, "/projects")}
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-cyan-200"
        >
          <ArrowLeft className="h-4 w-4" />
          {copy.actions.backProjects}
        </Link>
        <section className="grid gap-10 py-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <Reveal>
              {project.award || project.status.length ? (
                <div className="mb-5 flex flex-wrap gap-2">
                  {project.award ? <AwardPill label={text(project.award, locale)} /> : null}
                  {project.status.map((status) => (
                    <StatusPill key={status} status={status} locale={locale} />
                  ))}
                </div>
              ) : null}
              <p className="text-sm font-bold text-slate-500 dark:text-slate-400">{text(project.category, locale)}</p>
              <h1 className="mt-3 text-5xl font-black leading-[1] text-slate-950 sm:text-7xl dark:text-white">{project.title}</h1>
              <p className="mt-6 max-w-3xl text-lg leading-9 text-slate-600 dark:text-slate-300">{text(project.summary, locale)}</p>
            </Reveal>
            {project.versions?.length ? (
              <Reveal delay={0.14}>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {project.versions.map((version) => (
                    <a
                      key={version.label}
                      href={version.url}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg border border-slate-200 bg-white/82 p-4 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 dark:border-white/10 dark:bg-slate-950/70 dark:hover:border-cyan-300"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <h2 className="text-xl font-black text-slate-950 dark:text-white">
                          {project.title} {version.label}
                        </h2>
                        <ArrowUpRight className="h-5 w-5 text-blue-600 dark:text-cyan-200" />
                      </div>
                      <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{text(version.note, locale)}</p>
                    </a>
                  ))}
                </div>
              </Reveal>
            ) : null}
            <Reveal delay={0.1}>
              <div className="mt-8 flex flex-wrap gap-3">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-black text-white transition hover:bg-blue-600 dark:bg-white dark:text-slate-950 dark:hover:bg-cyan-200"
                  >
                    {project.liveLabel ? text(project.liveLabel, locale) : copy.actions.viewLive}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : null}
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-5 py-3 text-sm font-black text-slate-800 transition hover:border-blue-300 hover:text-blue-600 dark:border-white/10 dark:bg-slate-950/70 dark:text-white dark:hover:border-cyan-300 dark:hover:text-cyan-200"
                  >
                    <Github className="h-4 w-4" />
                    {copy.actions.source}
                  </a>
                ) : null}
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.08}>
            <aside className="rounded-lg border border-slate-200 bg-white/82 p-5 shadow-soft dark:border-white/10 dark:bg-slate-950/70">
              {project.media || project.cover ? (
                <Image
                  src={project.media?.src ?? project.cover ?? ""}
                  alt={project.media?.alt ?? project.title}
                  width={760}
                  height={480}
                  className="mb-5 aspect-[16/10] w-full rounded-md object-cover"
                />
              ) : null}
              <dl className="space-y-4 text-sm">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-black text-slate-950 dark:text-white">{fact.label}</dt>
                    <dd className="mt-1 text-slate-600 dark:text-slate-300">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </Reveal>
        </section>
        {detailBlocks.length ? (
          <section className={`grid gap-5 ${detailBlocks.length === 3 ? "md:grid-cols-3" : detailBlocks.length === 2 ? "md:grid-cols-2" : ""}`}>
            {detailBlocks.map((block, index) => (
              <Reveal delay={index * 0.04} key={block.title}>
                <article className="h-full rounded-lg border border-slate-200 bg-white/78 p-5 shadow-sm dark:border-white/10 dark:bg-slate-950/68">
                  <h2 className="text-xl font-black text-slate-950 dark:text-white">{block.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{text(block.body, locale)}</p>
                </article>
              </Reveal>
            ))}
          </section>
        ) : null}
      </main>
    </AppShell>
  );
}
