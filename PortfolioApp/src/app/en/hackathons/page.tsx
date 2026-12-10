import type { Metadata } from "next";
import { HackathonsPage } from "@/components/hackathons-page";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  locale: "en",
  title: "Hackathons and competitions",
  description: "Hackathons and competitions Hasan Kaşıkcı has entered: Monad Blitz, Stellar, Solana, Sui, BTK Akademi, TEKNOFEST and TSAA.",
  path: "/hackathons"
});

export default function Page() {
  return <HackathonsPage locale="en" />;
}
