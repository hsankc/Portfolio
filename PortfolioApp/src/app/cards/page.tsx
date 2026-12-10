import type { Metadata } from "next";
import { CardsPage } from "@/components/cards-page";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  locale: "tr",
  title: "Yaka kartları",
  description: "Hasan Kaşıkcı'nın katıldığı hackathon ve etkinliklerin yaka kartları.",
  path: "/cards"
});

export default function Page() {
  return <CardsPage locale="tr" />;
}
