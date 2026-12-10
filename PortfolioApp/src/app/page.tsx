import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  locale: "tr",
  title: "Hasan Kaşıkcı",
  description:
    "ÇOMÜ Bilgisayar Mühendisliği 4. sınıf öğrencisi. InterKey kurucusu, Stellar Ambassador Türkiye, ÇOMÜ Havacılık Kulübü eski başkanı. Projeler, hackathonlar, ödüller ve sertifikalar.",
  path: "/",
  absoluteTitle: true
});

export default function Page() {
  return <HomePage locale="tr" />;
}
