import { contactLinks } from "../../lib/contacts";
import type { PageData } from "../../lib/types";

export function Contact({ data }: { data: PageData }) {
  const links = contactLinks(data);
  const title = data.x.contact?.title ?? "Связаться";
  return (
    <section id="contact" className="contact-section">
      <div className="contact">
        <div>
          <h2>{title}</h2>
          {data.x.contact?.text && <p>{data.x.contact.text}</p>}
        </div>
        {links.length > 0 && (
          <div className="cta">
            {links.map((link, i) => (
              <a key={link.href} className={`btn${i === 0 ? " primary" : ""}`} href={link.href} rel="noopener">
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
