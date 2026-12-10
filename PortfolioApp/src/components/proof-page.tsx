import type { Certificate, ClubDocument, Locale } from "@/types/content";
import { dictionary } from "@/lib/i18n";
import { certificateGroupNames, certificates, clubDocuments, text } from "@/lib/content";
import { byNewest, formatDate } from "@/lib/dates";
import { AppShell } from "@/components/app-shell";
import { DocumentGallery } from "@/components/document-gallery";
import { PageHeader } from "@/components/page-header";

const groupOrder: Certificate["group"][] = ["events", "uav", "network", "ai"];
const terms: ClubDocument["term"][] = ["2025-2026", "2024-2025"];

export function ProofPage({ locale }: { locale: Locale }) {
  const copy = dictionary[locale];
  const tr = locale === "tr";

  return (
    <AppShell locale={locale}>
      <main>
        <PageHeader title={copy.pages.proofTitle} lead={copy.pages.proofLead} />

        {groupOrder.map((group) => {
          const items = certificates.filter((certificate) => certificate.group === group).sort(byNewest);
          if (!items.length) return null;

          return (
            <section key={group} className="mx-auto w-full max-w-7xl px-5 pb-12 sm:px-8">
              <h2 className="mb-5 text-2xl font-black text-slate-950 dark:text-white">{text(certificateGroupNames[group], locale)}</h2>
              <DocumentGallery
                locale={locale}
                variant="certificate"
                items={items.map((certificate) => ({
                  src: certificate.document,
                  thumb: certificate.document,
                  title: text(certificate.title, locale),
                  date: formatDate(certificate.date, locale)
                }))}
              />
            </section>
          );
        })}

        <section id="kulup" className="scroll-mt-6 border-y border-slate-200 bg-white/48 py-12 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
            <h2 className="text-3xl font-black text-slate-950 sm:text-5xl dark:text-white">
              {tr ? "ÇOMÜ Havacılık Kulübü teşekkür belgeleri" : "ÇOMÜ Aviation Club certificates of appreciation"}
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600 dark:text-slate-300">
              {tr
                ? "Kulüp başkanıyken düzenlediğimiz ve katıldığımız etkinlikler için kulüpten aldığım teşekkür belgeleri."
                : "Thank-you certificates from the club for the events we organised and joined while I was president."}
            </p>

            {terms.map((term) => {
              const docs = clubDocuments.filter((doc) => doc.term === term).sort(byNewest);
              return (
                <div key={term} className="mt-10">
                  <h3 className="mb-5 text-xl font-black text-slate-950 dark:text-white">
                    {term} <span className="text-base font-bold text-slate-500 dark:text-slate-400">· {docs.length} {tr ? "belge" : "documents"}</span>
                  </h3>
                  <DocumentGallery
                    locale={locale}
                    variant="club"
                    items={docs.map((doc) => ({
                      src: doc.image,
                      thumb: doc.thumb,
                      title: text(doc.title, locale),
                      date: formatDate(doc.date, locale)
                    }))}
                  />
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </AppShell>
  );
}
