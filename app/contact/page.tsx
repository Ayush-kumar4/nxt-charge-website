import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { ContactList } from "@/components/ContactList";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageHead } from "@/components/parts";
import { contactRows } from "@/lib/contact";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Get a quote for EV chargers",
  description: "Tell NXT CHARGE which vehicles you serve and the power you have, and get a quote for EV chargers, charging hubs or NXT Cloud.",
  path: "/contact"
});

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
