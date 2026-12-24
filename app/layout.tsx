import type { Metadata, Viewport } from "next";
import { Kaushan_Script, Mona_Sans } from "next/font/google";
import { Footer } from "@/components/Footer";
import { GlassBackground } from "@/components/GlassBackground";
import { GuideLauncher } from "@/components/GuideLauncher";
import { Header } from "@/components/Header";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { contact, socials } from "@/lib/contact";
import { effects, site } from "@/lib/site";
import "./globals.css";

/** One variable family: normal width for text, expanded width for headings and product names. */
const mona = Mona_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--font-mona" });
/** Cursive accent for one or two words in a heading, like a badge on a car. */
const script = Kaushan_Script({ subsets: ["latin"], weight: "400", variable: "--font-script" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "NXT CHARGE | EV chargers, charging hubs and cloud platform", template: "%s | NXT CHARGE" },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#0b0b10" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const org = {
    "@context": "https://schema.org", "@type": "Organization", name: site.name, url: site.url, description: site.description,
    ...(contact.email && { email: contact.email }), ...(contact.phone && { telephone: contact.phone }),
    ...(socials.length && { sameAs: socials.map(([, href]) => href) }),
  };
  return (
    <html lang="en" className={`${mona.variable} ${script.variable}`}>
      <body>
        {effects.glassBackground && <GlassBackground />}
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <aside className="floats" aria-label="Quick help">
          <GuideLauncher />
          <WhatsAppButton />
        </aside>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      </body>
    </html>
  );
}
