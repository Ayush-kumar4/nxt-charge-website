import type { Metadata, Viewport } from "next";
import { Lexend, Michroma } from "next/font/google";
import { Footer } from "@/components/Footer";
import { GuideLauncher } from "@/components/GuideLauncher";
import { Header } from "@/components/Header";
import { contact, site } from "@/lib/site";
import "./globals.css";

const lexend = Lexend({ subsets: ["latin"], variable: "--font-lexend" });
const michroma = Michroma({ subsets: ["latin"], weight: "400", variable: "--font-michroma" });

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
  };
  return (
    <html lang="en" className={`${lexend.variable} ${michroma.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <GuideLauncher />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      </body>
    </html>
  );
}
