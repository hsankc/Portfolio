import type { Locale } from "@/types/content";
import { dictionary } from "@/lib/i18n";
import { projects } from "@/lib/content";
import { byNewest } from "@/lib/dates";
import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";

export function ProjectsPage({ locale }: { locale: Locale }) {
  const copy = dictionary[locale];
  const featured = projects
    .filter((project) => project.featuredRank)
    .sort((a, b) => Number(a.featuredRank) - Number(b.featuredRank));
  const rest = projects.filter((project) => !project.featuredRank).sort(byNewest);
  const ordered = [...featured, ...rest];

  return (
    <AppShell locale={locale}>
      <main>
        <PageHeader title={copy.pages.projectsTitle} lead={copy.pages.projectsLead} />
        <section className="mx-auto grid w-full max-w-7xl gap-5 px-5 pb-16 sm:px-8 md:grid-cols-2 xl:grid-cols-3">
          {ordered.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 6) * 0.025}>
              <ProjectCard project={project} locale={locale} compact />
            </Reveal>
          ))}
        </section>
      </main>
    </AppShell>
  );
}
