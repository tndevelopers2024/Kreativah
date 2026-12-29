import type { Metadata } from "next";
import { JetBrains_Mono, Sen } from "next/font/google";
import { CustomCursor } from "@/components/custom-cursor";
import { FloatButtons } from "@/components/float-buttons";
import { HomeFooter } from "@/components/home-footer";
import { Header } from "@/components/header";
import { industries } from "@/lib/industries";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { themeScript } from "@/lib/theme";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";

const mono = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });
const sen = Sen({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Kreativah, digital marketing agency", template: "%s | Kreativah" },
  description: site.description,
  openGraph: { siteName: site.name, type: "website" },
};

// Only the names and addresses go to the browser, not everything written about each service.
const links = {
  "/services": services.map((s) => ({ href: `/services/${s.slug}`, label: s.name })),
  "/industries": industries.map((i) => ({ href: `/industries#${i.slug}`, label: i.name })),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The script adds data-theme before React starts, which is why a difference here is expected.
    <html lang="en" suppressHydrationWarning className={`${mono.variable} antialiased`} style={{ "--heading": sen.style.fontFamily, "--heading-weight": 500 } as React.CSSProperties}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col font-sans">
        <a href="#main" className="sr-only z-50 bg-ink p-4 text-paper focus:not-sr-only focus:fixed">
          Skip to content
        </a>
        <SmoothScroll />
        <CustomCursor />
        <Header links={links} />
        <div className="relative isolate flex flex-1 flex-col">
          {/* Starts below the opening, which has its own light. */}
          <div aria-hidden className="page-light absolute inset-x-0 top-[44rem] bottom-0 -z-10" />
          <main id="main" className="flex-1">
            {children}
          </main>
          <HomeFooter />
        </div>
        <FloatButtons />
      </body>
    </html>
  );
}
