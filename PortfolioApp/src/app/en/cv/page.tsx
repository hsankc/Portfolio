import type { Metadata } from "next";
import { CvPage } from "@/components/cv-page";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  locale: "en",
  title: "CV",
  description: "Hasan Kaşıkcı's CV: experience, projects, achievements, education and skills. Available as a PDF.",
  path: "/cv"
});

export default function Page() {
  return <CvPage locale="en" />;
}
