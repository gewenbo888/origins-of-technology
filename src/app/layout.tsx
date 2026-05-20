import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { LangProvider } from "@/lib/i18n";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://origins-of-technology.psyverse.fun"),
  title: "The Origins of Technology · 技术的起源",
  description:
    "Technology has no single origin — it has eight, all at once. A bilingual atlas of where technology comes from: the biological, material, cognitive, mythic, philosophical, combinatorial, economic, and cosmic roots of the made world, from the first struck stone to the present.",
  keywords: [
    "origins of technology", "philosophy of technology", "history of technology", "technē", "Heidegger technology",
    "Lewis Mumford", "André Leroi-Gourhan", "Bernard Stiegler", "Kevin Kelly technium", "W. Brian Arthur",
    "stone tools", "control of fire", "Oldowan", "Lomekwi", "Neolithic revolution", "Prometheus", "combinatorial evolution",
    "技术的起源", "技术哲学", "技术史", "燧人氏", "普罗米修斯", "石器", "用火", "组合进化",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: { canonical: "/", languages: { en: "/", "zh-CN": "/", "x-default": "/" } },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "The Origins of Technology · 技术的起源" }],
    title: "The Origins of Technology · 技术的起源",
    description: "Eight simultaneous origins of the made world, from the first struck stone to the present.",
    url: "https://origins-of-technology.psyverse.fun/",
    siteName: "Psyverse", type: "website",
    locale: "en_US", alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "The Origins of Technology",
    description: "Eight simultaneous origins of the made world — biological, material, cognitive, mythic, philosophical, combinatorial, economic, cosmic.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#0b0a08" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..500&family=Hanken+Grotesk:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&family=Noto+Serif+SC:wght@400;500;600;700&family=Noto+Sans+SC:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "The Origins of Technology",
              description:
                "A bilingual atlas of the eight simultaneous origins of technology — biological, material, cognitive, mythic, philosophical, combinatorial, economic, and cosmic.",
              url: "https://origins-of-technology.psyverse.fun/",
              inLanguage: ["en", "zh-CN"],
              author: { "@type": "Person", name: "Gewenbo", url: "https://psyverse.fun/" },
              publisher: { "@type": "Organization", name: "Psyverse", url: "https://psyverse.fun/" },
            }),
          }}
        />
      </head>
      <body className="relative min-h-screen overflow-x-hidden">
        <LangProvider>
          <div className="relative z-10 flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </LangProvider>
        <Script src="https://analytics-dashboard-two-blue.vercel.app/tracker.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
