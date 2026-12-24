"use client";
import { useEffect, useState } from "react";
import { productBySlug, products } from "@/lib/products";
import { contact, hasContact } from "@/lib/site";

const label = (slug: string) => {
  if (slug === "nxt-hyphen") return "NXT HYPHEN EV Charging Hub";
  if (slug === "nxt-cloud") return "NXT CLOUD";
  const p = productBySlug(slug);
  return p ? `${p.name} ${p.variant}` : "Not sure yet";
};

/** Builds a message and opens it in the visitor's own WhatsApp or email app. Nothing is stored. */
export function EnquiryForm() {
  const [product, setProduct] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    const q = new URLSearchParams(location.search).get("product");
    if (q && (productBySlug(q) || q === "nxt-hyphen" || q === "nxt-cloud")) setProduct(q);
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const via = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value;
    const line = (k: string, name: string) => (f.get(name) ? `${k}: ${f.get(name)}` : "");
    const body = ["Hello NXT CHARGE,", "", String(f.get("message")), "",
      line("Name", "name"), line("Company", "company"), line("Phone", "phone"), line("City", "city"), `Interested in: ${label(product)}`,
    ].filter((l, i) => l || i === 1 || i === 3).join("\n");

    if (via === "whatsapp") {
      window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(body)}`, "_blank", "noopener");
      setNote("WhatsApp should now be open with your message ready to send.");
    } else if (via === "email") {
      location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`Enquiry: ${label(product)}`)}&body=${encodeURIComponent(body)}`;
      setNote("Your email app should now be open with the message ready to send.");
    } else {
      try { await navigator.clipboard.writeText(body); setNote("Enquiry copied."); }
      catch { setNote("Your browser blocked copying. Please select the text and copy it by hand."); }
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      <label>Your name<input name="name" autoComplete="name" required /></label>
      <label>Company <em>optional</em><input name="company" autoComplete="organization" /></label>
      <label>Phone <em>optional</em><input name="phone" type="tel" autoComplete="tel" /></label>
      <label>City<input name="city" autoComplete="address-level2" required /></label>
      <label className="full">Interested in
        <select value={product} onChange={(e) => setProduct(e.target.value)}>
          <option value="">Not sure yet</option>
          {products.map((p) => <option key={p.slug} value={p.slug}>{label(p.slug)}</option>)}
          <option value="nxt-hyphen">{label("nxt-hyphen")}</option>
          <option value="nxt-cloud">{label("nxt-cloud")}</option>
        </select>
      </label>
      <label className="full">What do you need?
        <textarea name="message" rows={5} required placeholder="For example: 2 fast chargers for a fuel station, mostly cars" />
      </label>
      <div className="btns full">
        {contact.whatsapp && <button className="btn btn-lime" value="whatsapp">Continue in WhatsApp</button>}
        {contact.email && <button className="btn btn-dark" value="email">Continue in email</button>}
        {!hasContact && <button className="btn btn-dark" value="copy">Copy enquiry</button>}
      </div>
      <p className="full form-note">
        {hasContact ? "This opens a ready-written message for you to send. We don’t store anything you type here." : "Our contact details will be added here soon. Until then, you can copy your enquiry."}
      </p>
      <p className="full" role="status">{note}</p>
    </form>
  );
}
