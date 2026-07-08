import "~/styles/globals.css";

import { Geist, Geist_Mono } from "next/font/google";
import { type Metadata } from "next";
import { Providers } from "~/providers";
import { ScrollProgress } from "~/components/misc/scroll-progress";
import { Navbar } from "~/components/layout/navbar";
import { Footer } from "~/components/layout/footer";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "maarcus reniero l",
  jobTitle: "full-stack software engineer",
  url: "https://maarcus.dev",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chennai",
    addressCountry: "IN",
  },
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "notes.maarcus.dev",
    template: "%s | notes.maarcus.dev",
  },
  description:
    "technologies, DSA notes, problems, roadmaps, cheatsheets, and searchable technical references by maarcus reniero l.",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

// Nearly every route reads live content from the DB (admin edits should show
// up immediately, and no DB is reachable during a Docker image build), so
// render everything per-request instead of prerendering at build time.
export const dynamic = "force-dynamic";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen font-mono antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Providers>
          <ScrollProgress />

          <Navbar />

          <div className="border-border/55 bg-background/90 mx-auto flex min-h-screen w-full max-w-5xl flex-col border-x px-5 py-5 shadow-[0_0_80px_rgba(0,0,0,0.18)] backdrop-blur md:px-10 md:py-8">
            <main className="flex flex-1 pt-2 pb-12 md:pt-3 md:pb-16">
              {children}
            </main>

            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
