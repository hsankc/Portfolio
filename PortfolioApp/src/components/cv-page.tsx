import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import type { Locale } from "@/types/content";
import { routeFor } from "@/lib/i18n";
import { cv, getProject, roles, site, skills, skillTranslations, text } from "@/lib/content";
import { formatDate } from "@/lib/dates";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-5 print:mt-4">
      <h2 className="border-b border-slate-300 pb-1 text-[11pt] font-black text-slate-950">{title}</h2>
      <div className="mt-2">{children}</div>
    </section>
  );
}

function Entry({ title, org, period, children }: { title: string; org?: string; period?: string; children?: React.ReactNode }) {
  return (
    <div className="mt-2 break-inside-avoid first:mt-0">
      <div className="flex items-baseline justify-between gap-4">
        <p>
          <span className="font-bold text-slate-950">{title}</span>
          {org ? <span className="text-slate-700">, {org}</span> : null}
        </p>
        {period ? <p className="shrink-0 text-slate-500">{period}</p> : null}
      </div>
      {children ? <div className="text-slate-700">{children}</div> : null}
    </div>
  );
}

const firstSentence = (value: string) => value.split(/(?<=\.)\s/)[0];

export function CvPage({ locale }: { locale: Locale }) {
  const tr = locale === "tr";
  const role = (org: string) => roles.find((item) => item.org.en === org);
  const experience = [
    role("InterKey"),
    role("ÇOMÜ Aviation Club"),
    role("Rise In x Stellar"),
    ...cv.extraExperience,
    role("ilion7.web"),
    role("SoleilSky"),
    role("ÇOMÜ Simulation Centre")
  ].filter((item): item is NonNullable<typeof item> => Boolean(item));
  const projects = cv.projects.flatMap(({ slug, note }) => {
    const project = getProject(slug);
    return project ? [{ project, note }] : [];
  });
  const contact = [
    { label: site.email, href: `mailto:${site.email}` },
    { label: "hasankasikci.com.tr", href: site.domain },
    { label: "github.com/hsankc", href: site.github },
    { label: "linkedin.com/in/hasankasikci0", href: site.linkedin }
  ];

  return (
    <div className="min-h-screen bg-slate-200 py-6 print:bg-white print:py-0">
      <style>{"@page { size: A4; margin: 12mm 13mm; } @media print { html, body { background: #fff !important; background-image: none !important; } body::before, body::after { display: none !important; } }"}</style>
      <div className="mx-auto mb-4 flex max-w-[210mm] flex-wrap items-center justify-between gap-3 px-4 print:hidden">
        <Link href={routeFor(locale, "/")} className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-blue-700">
          <ArrowLeft className="h-4 w-4" />
          {tr ? "Siteye dön" : "Back to site"}
        </Link>
        <div className="flex items-center gap-3">
          <Link href={routeFor(tr ? "en" : "tr", "/cv")} className="text-sm font-bold text-slate-700 hover:text-blue-700">
            {tr ? "English" : "Türkçe"}
          </Link>
          <a
            href={cv.pdf[locale]}
            download={tr ? "Hasan-Kasikci-CV.pdf" : "Hasan-Kasikci-CV-EN.pdf"}
            className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-black text-white hover:bg-blue-700"
          >
            <Download className="h-4 w-4" />
            {tr ? "PDF indir" : "Download PDF"}
          </a>
        </div>
      </div>

      <article className="mx-auto max-w-[210mm] bg-white px-[13mm] py-[12mm] text-[9.5pt] leading-[1.45] text-slate-800 shadow-xl print:max-w-none print:p-0 print:shadow-none">
        <header className="flex items-start justify-between gap-6">
          <div>
            <h1 className="text-[22pt] font-black leading-none text-slate-950">Hasan Kaşıkcı</h1>
            <p className="mt-1.5 text-[11pt] font-bold text-slate-700">{text(cv.headline, locale)}</p>
            <p className="mt-2 flex flex-wrap gap-x-4 gap-y-0.5 text-slate-600">
              <span>{text(cv.location, locale)}</span>
              {contact.map((item) => (
                <a key={item.href} href={item.href} className="text-blue-800">
                  {item.label}
                </a>
              ))}
            </p>
          </div>
          <Image src={site.profileImage} alt="Hasan Kaşıkcı" width={160} height={160} className="h-[24mm] w-[24mm] shrink-0 rounded-md object-cover" />
        </header>

        <Section title={tr ? "Özet" : "Summary"}>
          <p>{text(cv.summary, locale)}</p>
        </Section>

        <Section title={tr ? "Başarılar" : "Achievements"}>
          <ul className="list-disc space-y-0.5 pl-4">
            {cv.achievements.map((item) => (
              <li key={item.en}>{text(item, locale)}</li>
            ))}
          </ul>
        </Section>

        <Section title={tr ? "Deneyim" : "Experience"}>
          {experience.map((item) => (
            <Entry key={item.org.en + item.title.en} title={text(item.title, locale)} org={text(item.org, locale)} period={item.period ? text(item.period, locale) : undefined}>
              {text(item.summary, locale)}
            </Entry>
          ))}
        </Section>

        <Section title={tr ? "Projeler" : "Projects"}>
          {projects.map(({ project, note }) => (
            <Entry key={project.slug} title={project.title} org={note ? text(note, locale) : undefined} period={formatDate(project.date, locale)}>
              {firstSentence(text(project.summary, locale))}
              <span className="text-slate-500"> {project.techStack.join(", ")}.</span>
            </Entry>
          ))}
          <p className="mt-2 text-slate-600">
            {tr ? "Tüm projeler, kaynak kodları ve canlı linkler: " : "All projects with source code and live links: "}
            <a href={`${site.domain}/${tr ? "" : "en/"}projects`} className="text-blue-800">
              hasankasikci.com.tr{tr ? "" : "/en"}/projects
            </a>
          </p>
        </Section>

        <div className="grid gap-x-8 sm:grid-cols-2 print:grid-cols-2">
          <Section title={tr ? "Eğitim" : "Education"}>
            <Entry title={text(cv.education.school, locale)} period={text(cv.education.period, locale)}>
              {text(cv.education.degree, locale)}
            </Entry>
          </Section>
          <Section title={tr ? "Yabancı dil" : "Spoken languages"}>
            <p>{text(cv.languages, locale)}</p>
          </Section>
        </div>

        <Section title={tr ? "Lisans, sertifika ve kurslar" : "Licences, certificates and courses"}>
          <ul className="list-disc space-y-0.5 pl-4">
            {cv.courses.map((item) => (
              <li key={item.en}>{text(item, locale)}</li>
            ))}
          </ul>
        </Section>

        <Section title={tr ? "Yetenekler" : "Skills"}>
          <div className="space-y-0.5">
            {skills.map((group) => (
              <p key={group.category.en}>
                <span className="font-bold text-slate-950">{text(group.category, locale)}:</span>{" "}
                {group.items.map((item) => (locale === "en" ? skillTranslations[item] ?? item : item)).join(", ")}
              </p>
            ))}
          </div>
        </Section>

        <Section title={tr ? "Referanslar" : "References"}>
          <p>{tr ? "İstek üzerine paylaşılır." : "Available on request."}</p>
        </Section>
      </article>
    </div>
  );
}
