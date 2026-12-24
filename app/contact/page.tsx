import type { Metadata } from "next";
import { ContactList } from "@/components/ContactList";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageHead } from "@/components/parts";
import { contactRows } from "@/lib/contact";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get a quote",
  description: "Ask NXT CHARGE about EV chargers, charging hubs or NXT Cloud for your site.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      <PageHead here="Get a quote" title={<>Get a <em className="script">quote</em></>} lead="Tell us what you want to charge and where. The more detail you give, the better we can match it." />
      <section className="section wrap contact">
        <EnquiryForm />
        <aside>
          {contactRows.length > 0 && <h2>Contact</h2>}
          <ContactList />
          <h2>Useful to include</h2>
          <ul><li>Vehicle types and how many per day</li><li>Power available at the site</li><li>Indoor or outdoor location</li><li>When you want to open</li></ul>
          <a className="link" href={site.catalogue} download>Product catalogue (PDF, 6 MB)</a>
        </aside>
      </section>
    </>
  );
}
