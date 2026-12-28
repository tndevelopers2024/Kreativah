import type { Metadata } from "next";
import { JetBrains_Mono, Sen } from "next/font/google";
import { HomeFooter } from "@/components/home-footer";
import { Header } from "@/components/header";
import { site } from "@/lib/site";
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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${mono.variable} antialiased`} style={{ "--heading": sen.style.fontFamily, "--heading-weight": 600 } as React.CSSProperties}>
      <body className="flex min-h-dvh flex-col font-sans">
        <a href="#main" className="sr-only z-50 bg-black p-4 text-white focus:not-sr-only focus:fixed">
          Skip to content
        </a>
        <SmoothScroll />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <HomeFooter />
      </body>
    </html>
  );
}
