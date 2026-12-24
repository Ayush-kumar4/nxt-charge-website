import type { Metadata, Viewport } from "next";
import { Kaushan_Script, Mona_Sans } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { contact, socials } from "@/lib/contact";
import { JsonLd, abs, menuProducts, pageMeta } from "@/lib/seo";
import { googleVerification, site } from "@/lib/site";
import "./globals.css";

/** One variable family: normal width for text, expanded width for headings and product names. */
const mona = Mona_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--font-mona" });
/** Cursive accent for one or two words in a heading, like a badge on a car. */
const script = Kaushan_Script({ subsets: ["latin"], weight: "400", variable: "--font-script" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...pageMeta({ fullTitle: "EV chargers from 3.3 to 480 kW and charging hubs | NXT CHARGE", description: site.description, path: "/" }),
  alternates: undefined, // each page names its own address
  applicationName: site.name,
  formatDetection: { telephone: false },
  ...(googleVerification && { verification: { google: googleVerification } }),
};
export const viewport: Viewport = { themeColor: "#0b0b10" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const org = {
    "@type": "Organization", "@id": abs("/#organization"), name: site.name, url: site.url, logo: abs("/icon-512.png"), description: site.description,
    ...(contact.email && { email: contact.email }), ...(contact.phone && { telephone: contact.phone }), ...(contact.address && { address: contact.address }),
    ...(socials.length && { sameAs: socials.map(([, href]) => href) }),
  };
  return (
    <html lang="en-IN" className={`${mona.variable} ${script.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header products={menuProducts} />
        <main id="main">{children}</main>
        <Footer />
        <aside className="floats" aria-label="Quick help">
          <WhatsAppButton />
        </aside>
        <JsonLd data={org} />
      </body>
    </html>
  );
}
