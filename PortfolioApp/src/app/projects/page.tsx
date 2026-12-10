import type { Metadata } from "next";
import { ProjectsPage } from "@/components/projects-page";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  locale: "tr",
  title: "Projeler",
  description: "Hasan Kaşıkcı'nın hackathon, müşteri ve ders projeleri.",
  path: "/projects"
});

export default function Page() {
  return <ProjectsPage locale="tr" />;
}
