import { contactRows, socials } from "@/lib/contact";

export function ContactList() {
  return (
    <>
      {contactRows.length > 0 && (
        <dl className="contact-list">
          {contactRows.map((r) => {
            const web = r.href?.startsWith("http");
            return (
              <div key={r.label}>
                <dt>{r.label}</dt>
                <dd>{r.href ? <a href={r.href} {...(web && { target: "_blank", rel: "noopener noreferrer" })}>{r.value}</a> : r.value}</dd>
              </div>
            );
          })}
        </dl>
      )}
      {socials.length > 0 && (
        <div className="socials">{socials.map(([name, href]) => <a key={name} href={href} target="_blank" rel="noopener noreferrer">{name}</a>)}</div>
      )}
    </>
  );
}
