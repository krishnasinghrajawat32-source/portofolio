import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { PERSONAL_INFO } from "@/data/portfolio";
import { PageShell } from "@/components/PageShell";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Navbar } from "@/components/Navbar";
import { BackToTop } from "@/components/BackToTop";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#080F1C",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  title: `${PERSONAL_INFO.fullName} | ${PERSONAL_INFO.title}`,
  description: PERSONAL_INFO.summary,
  keywords: [
    "Krishna Singh",
    "Full Stack Developer",
    "Backend Focused Developer",
    "Apna Ghar",
    "JavaScript",
    "React",
    "Next.js",
    "NestJS",
    "Node.js",
    "MongoDB",
    "Redis",
    "Three.js",
    "React Three Fiber",
    "Amity University Gwalior",
  ],
  authors: [{ name: PERSONAL_INFO.fullName }],
  creator: PERSONAL_INFO.fullName,
  openGraph: {
    type: "website",
    title: `${PERSONAL_INFO.fullName} — ${PERSONAL_INFO.title}`,
    description: `${PERSONAL_INFO.heroTagline} Featuring Apna Ghar — Har Shehar Apna Ghar.`,
    siteName: `${PERSONAL_INFO.fullName} 3D Portfolio`,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PERSONAL_INFO.fullName} — ${PERSONAL_INFO.title}`,
    description: PERSONAL_INFO.summary,
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-obsidian font-sans text-surface-light">
        <a
          href="#main-content"
          className="sr-only fixed left-4 top-4 z-[60] rounded-lg bg-gold-500 px-4 py-2 text-sm font-bold text-obsidian shadow-cinematic focus:not-sr-only"
        >
          Skip to main content
        </a>

        <PageShell>
          <ScrollProgress />
          <Navbar />
          <main id="main-content" className="relative z-20">
            {children}
          </main>
          <BackToTop />
        </PageShell>
      </body>
    </html>
  );
}
