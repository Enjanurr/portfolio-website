import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SITE_CONFIG, getSiteUrl } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: SITE_CONFIG.fullTitle,
  description: SITE_CONFIG.description,
  openGraph: {
    type: "website",
    title: SITE_CONFIG.fullTitle,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.fullTitle,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.fullTitle,
    description: SITE_CONFIG.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className="bg-zinc-950">
      <body className="bg-zinc-950 text-zinc-100 antialiased">{children}</body>
    </html>
  );
}
