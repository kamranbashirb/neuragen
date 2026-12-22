import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Sora } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageIntroLoader } from "@/components/PageIntroLoader";
import { JsonLd, organizationSchema, websiteSchema } from "@/components/JsonLd";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SoundExperienceProvider } from "@/components/SoundExperienceProvider";
import { ScrollProgressBeam } from "@/components/TextEffects";
import { CursorAmbientGlow } from "@/components/CursorAmbientGlow";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "NEURAGEN — Intelligence. Engineering. Creative Experiences.",
    template: "%s | NEURAGEN",
  },
  description: SITE_CONFIG.description,
  keywords: SITE_CONFIG.keywords,
  openGraph: {
    type: "website",
    siteName: SITE_CONFIG.name,
    title: "NEURAGEN — Technology, AI, Data & Creative Solutions Studio",
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
  },
  twitter: {
    card: "summary_large_image",
    title: "NEURAGEN — Intelligence. Engineering. Creative Experiences.",
    description: SITE_CONFIG.description,
  },
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "p_M618TZJxIXgfb-x3gkFldlLrBGcUyyH8JrfW8C97E",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="eclipse"
      className={`${sora.variable} ${inter.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--bg-primary)] text-[var(--text-white)] selection:bg-[var(--blue-electric)]/35 selection:text-[var(--text-white)]">
        <ThemeProvider>
          <SoundExperienceProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-[#F5F5F7] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
            >
              Skip to main content
            </a>
            <JsonLd data={organizationSchema()} />
            <JsonLd data={websiteSchema()} />
            <ScrollProgressBeam />
            <CursorAmbientGlow />
            <PageIntroLoader />
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </SoundExperienceProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
