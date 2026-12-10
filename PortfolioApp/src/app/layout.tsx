import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Hasan Kaşıkcı",
    template: "%s | Hasan Kaşıkcı"
  },
  description:
    "ÇOMÜ Bilgisayar Mühendisliği öğrencisi Hasan Kaşıkcı'nın projeleri, hackathonları, ödülleri ve sertifikaları.",
  applicationName: "Hasan Kaşıkcı",
  authors: [{ name: "Hasan Kaşıkcı" }]
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#050816" }
  ]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
