import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageHead } from "@/components/parts";
import { contact, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get a quote",
  description: "Ask NXT CHARGE about EV chargers, charging hubs or NXT Cloud for your site.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      <PageHead title="Get a quote" lead="Tell us what you want to charge and where. The more detail you give, the better we can match it." />
      <section className="section wrap contact">
        <EnquiryForm />
        <aside>
          {(contact.phone || contact.email || contact.address) && <h2>Contact</h2>}
          {contact.phone && <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>}
          {contact.email && <a href={`mailto:${contact.email}`}>{contact.email}</a>}
          {contact.address && <address>{contact.address}</address>}
          <h2>Useful to include</h2>
          <ul><li>Vehicle types and how many per day</li><li>Power available at the site</li><li>Indoor or outdoor location</li><li>When you want to open</li></ul>
          <a className="link" href={site.catalogue} download>Product catalogue (PDF, 6 MB)</a>
        </aside>
      </section>
    </>
  );
}
