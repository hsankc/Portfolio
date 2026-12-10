import type { Metadata } from "next";
import { GalleryPage } from "@/components/gallery-page";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  locale: "en",
  title: "Gallery",
  description: "Photos from the hackathons and events Hasan Kaşıkcı has attended.",
  path: "/gallery"
});

export default function Page() {
  return <GalleryPage locale="en" />;
}
