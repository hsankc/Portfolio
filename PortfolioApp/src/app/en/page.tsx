import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  locale: "en",
  title: "Hasan Kaşıkcı",
  description:
    "Fourth-year Computer Engineering student at ÇOMÜ. Founder of InterKey, Stellar Ambassador Türkiye, former president of the ÇOMÜ Aviation Club. Projects, hackathons, awards and certificates.",
  path: "/",
  absoluteTitle: true
});

export default function Page() {
  return <HomePage locale="en" />;
}
