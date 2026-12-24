/**
 * CONTACT DETAILS: fill these in between the quotes and save.
 * Anything left empty ("") stays hidden on the website.
 */
export const contact = {
  /** Digits only, starting with the country code. Used by the floating WhatsApp button and the quote form. */
  whatsapp: "918889085788",
  whatsappMessage: "Hello NXT CHARGE, I would like to know more about your EV chargers.",

  /** Main email for enquiries, for example "sales@yourdomain.com" */
  email: "",
  /** Second email for service or support */
  supportEmail: "",
  /** Phone number for calls, for example "+91 98765 43210" */
  phone: "",

  /** Office address, and the Google Maps link for it */
  address: "",
  mapUrl: "",
  /** For example "Monday to Saturday, 10 am to 7 pm" */
  hours: "",

  /** Full links, for example "https://www.instagram.com/yourpage" */
  instagram: "",
  facebook: "",
  linkedin: "",
  youtube: "",
  x: "",
};

/* ---- No need to edit below this line ---- */

const digits = contact.whatsapp.replace(/\D/g, "");
export const hasContact = Boolean(contact.email || digits);

export const whatsappUrl = (text = contact.whatsappMessage) =>
  digits ? `https://wa.me/${digits}?text=${encodeURIComponent(text)}` : "";

/** 918889085788 becomes +91 88890 85788 */
const pretty = digits.replace(/^91(\d{5})(\d{5})$/, "+91 $1 $2");

export type ContactRow = { label: string; value: string; href?: string };
const all: ContactRow[] = [
  { label: "WhatsApp", value: digits && (pretty === digits ? `+${digits}` : pretty), href: whatsappUrl() },
  { label: "Phone", value: contact.phone, href: `tel:${contact.phone.replace(/[^\d+]/g, "")}` },
  { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  { label: "Support", value: contact.supportEmail, href: `mailto:${contact.supportEmail}` },
  { label: "Address", value: contact.address, href: contact.mapUrl || undefined },
  { label: "Hours", value: contact.hours },
];
export const contactRows = all.filter((r) => r.value);

export const socials = [
  ["Instagram", contact.instagram], ["Facebook", contact.facebook], ["LinkedIn", contact.linkedin],
  ["YouTube", contact.youtube], ["X", contact.x],
].filter(([, href]) => href);
