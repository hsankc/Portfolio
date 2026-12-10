import type { Metadata } from "next";
import { CardsPage } from "@/components/cards-page";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  locale: "en",
  title: "Event badges",
  description: "Badges from the hackathons and events Hasan Kaşıkcı has attended.",
  path: "/cards"
});

export default function Page() {
  return <CardsPage locale="en" />;
}
