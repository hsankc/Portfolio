import type { Metadata } from "next";
import { CvPage } from "@/components/cv-page";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  locale: "tr",
  title: "CV",
  description: "Hasan Kaşıkcı'nın özgeçmişi: deneyim, projeler, başarılar, eğitim ve yetenekler. PDF olarak indirilebilir.",
  path: "/cv"
});

export default function Page() {
  return <CvPage locale="tr" />;
}
