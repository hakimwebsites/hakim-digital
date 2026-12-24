import { NEWSLETTER_ENABLED } from "../config/integrations";
import { NAV_LINKS, SITE } from "../config/site";
import { NewsletterForm } from "./form/NewsletterForm";
import { Logo } from "./Logo";

export function Footer() {
  const linkStyle = "inline-block py-1 text-mist-200 underline-offset-4 transition-colors hover:text-white hover:underline";
  return (
    <footer className="border-t border-white/8 bg-ink-950">
      <div className="shell pt-20 pb-24 sm:pb-12">
        <div className="flex flex-wrap items-start justify-between gap-x-16 gap-y-12">
          <div>
            <Logo />
            <p className="mt-5 text-[1.12rem] text-mist-50">{SITE.tagline}</p>
            <p className="mt-2 text-[0.98rem]">{SITE.markets.join(", ")}</p>
            {SITE.email && (
              <a href={`mailto:${SITE.email}`} className={`${linkStyle} mt-3`}>
                {SITE.email}
              </a>
            )}
          </div>
          {NEWSLETTER_ENABLED && <NewsletterForm />}
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-x-10 gap-y-6 border-t border-white/10 pt-8 sm:pr-20">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-7 gap-y-1">
              {[...NAV_LINKS, { id: "contact", label: "Contact" }].map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className={linkStyle}>
                    {link.label}
                  </a>
                </li>
              ))}
              {SITE.socialLinks.map((link) => (
                <li key={link.url}>
                  <a href={link.url} target="_blank" rel="noopener noreferrer" className={linkStyle}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-[0.95rem]" suppressHydrationWarning>
            © {new Date().getFullYear()} {SITE.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
