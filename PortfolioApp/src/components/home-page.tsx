import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Award as AwardIcon, CalendarDays, Download, Github, Instagram, Linkedin, Mail, MapPin } from "lucide-react";
import type { Locale } from "@/types/content";
import { dictionary, routeFor } from "@/lib/i18n";
import { awards, clubDocuments, cv, featuredProjects, hackathons, roles, site, skills, skillTranslations, stats, text } from "@/lib/content";
import { formatDate } from "@/lib/dates";
import { AppShell } from "@/components/app-shell";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";

function SectionHeading({ title, href, linkLabel }: { title: string; href?: string; linkLabel?: string }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <h2 className="text-3xl font-black text-slate-950 sm:text-4xl dark:text-white">{title}</h2>
      {href && linkLabel ? (
        <Link
          href={href}
          className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-black text-slate-800 transition hover:border-blue-300 hover:text-blue-600 dark:border-white/10 dark:bg-slate-950/70 dark:text-white dark:hover:border-cyan-300 dark:hover:text-cyan-200"
        >
          {linkLabel}
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      ) : null}
    </div>
  );
}

export function HomePage({ locale }: { locale: Locale }) {
  const copy = dictionary[locale];

  return (
    <AppShell locale={locale}>
      <main>
        <section className="mx-auto grid min-h-[calc(100vh-7rem)] w-full max-w-7xl items-center gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <Reveal>
              <h1 className="max-w-4xl text-5xl font-black leading-[0.97] text-slate-950 sm:text-7xl lg:text-8xl dark:text-white">
                {copy.home.title}
              </h1>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-6 max-w-2xl text-lg leading-9 text-slate-600 sm:text-xl dark:text-slate-300">{copy.home.subtitle}</p>
            </Reveal>
            <Reveal delay={0.14}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={routeFor(locale, "/projects")}
                  className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-black text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-blue-600 dark:bg-white dark:text-slate-950 dark:hover:bg-cyan-200"
                >
                  {copy.actions.viewProjects}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href={routeFor(locale, "/contact")}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-5 py-3 text-sm font-black text-slate-800 transition hover:-translate-y-0.5 hover:border-teal-300 hover:text-teal-700 dark:border-white/10 dark:bg-slate-950/70 dark:text-slate-100 dark:hover:border-cyan-300 dark:hover:text-cyan-200"
                >
                  {copy.actions.contact}
                  <Mail className="h-4 w-4" />
                </Link>
                <a
                  href={cv.pdf[locale]}
                  download={locale === "tr" ? "Hasan-Kasikci-CV.pdf" : "Hasan-Kasikci-CV-EN.pdf"}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-5 py-3 text-sm font-black text-slate-800 transition hover:-translate-y-0.5 hover:border-teal-300 hover:text-teal-700 dark:border-white/10 dark:bg-slate-950/70 dark:text-slate-100 dark:hover:border-cyan-300 dark:hover:text-cyan-200"
                >
                  {copy.actions.downloadCv}
                  <Download className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="relative">
            <div className="relative mx-auto w-full max-w-[390px] overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-soft dark:border-white/10 dark:bg-slate-950">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-900">
                <Image src={site.profileImage} alt="Hasan Kaşıkcı" fill priority sizes="(max-width: 768px) 88vw, 370px" className="object-cover" />
              </div>
              <div className="mt-4 px-2 pb-2">
                <p className="text-xl font-black text-slate-950 dark:text-white">Hasan Kaşıkcı</p>
                <p className="mt-1 text-xs font-bold text-slate-500 dark:text-slate-400">{copy.home.profileLine}</p>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="mx-auto w-full max-w-7xl px-5 py-6 sm:px-8">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <Reveal delay={index * 0.04} key={stat.label.tr}>
                <div className="rounded-lg border border-slate-200 bg-white/76 p-5 shadow-sm dark:border-white/10 dark:bg-slate-950/68">
                  <p className="text-4xl font-black text-slate-950 dark:text-white">{stat.value}</p>
                  <p className="mt-1 text-sm font-bold text-slate-500 dark:text-slate-400">{text(stat.label, locale)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8">
          <SectionHeading title={copy.home.featured} href={routeFor(locale, "/projects")} linkLabel={copy.actions.seeAll} />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <Reveal delay={(index % 2) * 0.05} key={project.slug}>
                <ProjectCard project={project} locale={locale} compact />
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8">
          <SectionHeading title={copy.home.awards} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {awards.map((award, index) => (
              <Reveal delay={index * 0.05} key={award.image}>
                <article className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white/82 shadow-sm dark:border-white/10 dark:bg-slate-950/70">
                  <div className="relative aspect-[4/5] w-full bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950">
                    <Image
                      src={award.image}
                      alt={text(award.imageAlt, locale)}
                      fill
                      sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 90vw"
                      className={award.imageStyle === "cutout" ? "object-contain p-6 drop-shadow-xl" : "object-contain p-4"}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="inline-flex w-fit items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-800 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-200">
                      <AwardIcon className="h-3.5 w-3.5" />
                      {text(award.result, locale)}
                    </p>
                    <h3 className="mt-3 text-lg font-black leading-tight text-slate-950 dark:text-white">{text(award.title, locale)}</h3>
                    {award.date ? <p className="mt-1 text-xs font-bold text-slate-500 dark:text-slate-400">{formatDate(award.date, locale)}</p> : null}
                    <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{text(award.summary, locale)}</p>
                    {award.link ? (
                      <a
                        href={award.link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-bold text-blue-600 hover:text-blue-800 dark:text-cyan-200 dark:hover:text-white"
                      >
                        {text(award.link.label, locale)}
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="relative border-y border-slate-200 bg-white/42 py-12 dark:border-white/5 dark:bg-slate-950/20">
          <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
            <SectionHeading title={copy.home.hackathons} href={routeFor(locale, "/hackathons")} linkLabel={copy.actions.seeAll} />
            <div className="-mx-5 overflow-x-auto px-5 pb-3 sm:-mx-8 sm:px-8">
              <ol className="flex gap-3">
                {hackathons.map((event) => {
                  return (
                    <li key={`${event.title}-${event.project}`} className="w-52 shrink-0">
                      <Link
                        href={routeFor(locale, event.projectSlug ? `/projects/${event.projectSlug}` : "/hackathons")}
                        className="group flex h-full flex-col rounded-lg border border-slate-200 bg-white/86 p-4 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 dark:border-white/10 dark:bg-slate-950/72 dark:hover:border-cyan-300"
                      >
                        <p className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                          <CalendarDays className="h-3.5 w-3.5" />
                          {formatDate(event.date, locale)}
                        </p>
                        <h3 className="mt-2 text-sm font-black leading-5 text-slate-950 group-hover:text-blue-600 dark:text-white dark:group-hover:text-cyan-200">
                          {event.title}
                        </h3>
                        <p className="mt-1 text-xs font-semibold text-slate-600 dark:text-slate-300">{event.project}</p>
                        {event.location ? (
                          <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                            <MapPin className="h-3.5 w-3.5" />
                            {text(event.location, locale)}
                          </p>
                        ) : null}
                        {event.outcome ? (
                          <span className="mt-3 inline-flex w-fit rounded-full bg-amber-50 px-2 py-1 text-[11px] font-black text-amber-800 dark:bg-amber-400/10 dark:text-amber-200">
                            {text(event.outcome, locale)}
                          </span>
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8">
          <SectionHeading title={copy.home.roles} />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {roles.filter((role) => role.org.en !== "ÇOMÜ Aviation Club").map((role, index) => (
              <Reveal delay={(index % 3) * 0.04} key={role.org.en}>
                <article className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white/82 shadow-sm dark:border-white/10 dark:bg-slate-950/70">
                  {role.banner ? (
                    <div className="relative aspect-[4/1] w-full bg-slate-900">
                      <Image src={role.banner} alt={text(role.org, locale)} fill sizes="(min-width: 1024px) 400px, 90vw" className="object-cover" />
                    </div>
                  ) : null}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start gap-4">
                      {role.logo ? (
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-white/10">
                          <Image src={role.logo} alt={`${text(role.org, locale)} logo`} fill sizes="48px" className="object-contain p-0.5" />
                        </div>
                      ) : null}
                      <div className="min-w-0">
                        <h3 className="text-lg font-black leading-tight text-slate-950 dark:text-white">{text(role.org, locale)}</h3>
                        <p className="mt-0.5 text-sm font-bold text-slate-600 dark:text-slate-300">{text(role.title, locale)}</p>
                        {role.period ? <p className="mt-0.5 text-xs font-bold text-slate-500 dark:text-slate-400">{text(role.period, locale)}</p> : null}
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">{text(role.summary, locale)}</p>
                    {role.link ? (
                      <a
                        href={role.link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-bold text-blue-600 hover:text-blue-800 dark:text-cyan-200 dark:hover:text-white"
                      >
                        <Instagram className="h-4 w-4" />
                        {role.link.label}
                      </a>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8">
          <Reveal>
            <div className="grid overflow-hidden rounded-xl border border-slate-200 bg-white/82 shadow-soft dark:border-white/10 dark:bg-slate-950/70 lg:grid-cols-[1.35fr_0.65fr]">
              <div className="p-6 sm:p-8">
                <h2 className="text-3xl font-black text-slate-950 sm:text-4xl dark:text-white">{copy.home.club}</h2>
                <p className="mt-2 text-sm font-bold text-slate-500 dark:text-slate-400">{copy.home.clubRole}</p>
                <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">{copy.home.clubText}</p>
                <dl className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { value: locale === "tr" ? "1.000+" : "1,000+", label: copy.home.clubStats.members },
                    { value: String(clubDocuments.length), label: copy.home.clubStats.docs },
                    { value: "2", label: copy.home.clubStats.awards },
                    { value: "2", label: copy.home.clubStats.terms }
                  ].map((item) => (
                    <div key={item.label} className="rounded-lg border border-slate-200 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                      <dt className="sr-only">{item.label}</dt>
                      <dd>
                        <span className="block text-3xl font-black text-slate-950 dark:text-white">{item.value}</span>
                        <span className="mt-1 block text-xs font-bold text-slate-500 dark:text-slate-400">{item.label}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href={`${routeFor(locale, "/proof")}#kulup`}
                    className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-black text-white transition hover:bg-amber-600 dark:bg-white dark:text-slate-950 dark:hover:bg-amber-200"
                  >
                    {copy.home.clubLink}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <a
                    href="https://www.comuhavacilik.com.tr/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-5 py-3 text-sm font-black text-slate-800 transition hover:border-amber-300 hover:text-amber-700 dark:border-white/10 dark:bg-slate-950/70 dark:text-slate-100 dark:hover:border-amber-300 dark:hover:text-amber-200"
                  >
                    {copy.home.clubSite}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
              <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 p-8">
                <Image
                  src="/images/cards/president-badge.webp"
                  alt={locale === "tr" ? "ÇOMÜ Havacılık Kulübü başkan yaka kartı" : "ÇOMÜ Aviation Club president badge"}
                  width={520}
                  height={769}
                  sizes="240px"
                  className="relative w-[200px] -rotate-3 drop-shadow-2xl sm:w-[230px]"
                />
              </div>
            </div>
          </Reveal>
        </section>

        <section className="mx-auto w-full max-w-7xl border-t border-slate-100 px-5 py-16 sm:px-8 dark:border-white/5">
          <SectionHeading title={copy.home.skills} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((group) => (
              <div key={group.category.tr}>
                <h3 className="mb-3 text-sm font-black text-slate-500 dark:text-slate-400">{text(group.category, locale)}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center rounded-lg border border-slate-200 bg-white/70 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                    >
                      {locale === "en" ? skillTranslations[item] ?? item : item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-slate-200 bg-slate-950 p-5 text-white shadow-soft dark:border-white/10">
            <p className="max-w-2xl text-sm leading-7 text-slate-200">{copy.home.contactStrip}</p>
            <div className="flex gap-2">
              <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full bg-white/10 p-3 hover:bg-white/20">
                <Github className="h-5 w-5" />
              </a>
              <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full bg-white/10 p-3 hover:bg-white/20">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href={`mailto:${site.email}`} aria-label="Email" className="rounded-full bg-white/10 p-3 hover:bg-white/20">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </section>
      </main>
    </AppShell>
  );
}
