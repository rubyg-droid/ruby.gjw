import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { site } from "@/content/site";

/* Heritage display serif + clean modern sans, self-hosted by Next. */
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-outfit",
  display: "swap",
});

const description =
  "Ruby Gems and Jewellery Works is a wholesale manufacturer of BIS-hallmarked gold jewellery — necklaces, bangles, rings, chains, bridal sets and more — crafted by master goldsmiths for retailers and wholesalers.";

export const metadata: Metadata = {
  // TODO: replace with the live domain when available.
  metadataBase: new URL("https://rubygemsjewellery.example"),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.shortName}`,
  },
  description,
  keywords: [
    "gold jewellery manufacturer",
    "wholesale gold jewellery",
    "jewellery manufacturing",
    "BIS hallmark gold",
    "bridal jewellery wholesale",
    "custom gold jewellery",
    site.name,
  ],
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description,
    siteName: site.name,
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${outfit.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-gold focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-night"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
