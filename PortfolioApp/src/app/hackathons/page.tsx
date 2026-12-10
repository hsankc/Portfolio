import type { Metadata } from "next";
import { HackathonsPage } from "@/components/hackathons-page";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  locale: "tr",
  title: "Hackathonlar ve yarışmalar",
  description: "Hasan Kaşıkcı'nın katıldığı hackathonlar ve yarışmalar: Monad Blitz, Stellar, Solana, Sui, BTK Akademi, TEKNOFEST ve TSAA.",
  path: "/hackathons"
});

export default function Page() {
  return <HackathonsPage locale="tr" />;
}
