import office from "../assets/photos/office-1100.webp";
import { ButtonLink } from "../components/Button";
import { ProjectInquiryForm } from "../components/form/ProjectInquiryForm";
import { WhatsAppIcon } from "../components/WhatsAppIcon";
import { SITE } from "../config/site";
import { isWhatsAppConfigured, whatsAppLink } from "../lib/whatsapp";

export function Contact() {
  return (
    <section id="contact" className="border-t border-white/8 bg-ink-900/60">
      <div className="shell grid gap-x-16 gap-y-12 py-20 sm:py-28 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="text-title">Tell us about your project.</h2>
          <p className="mt-5 max-w-[30rem] text-[1.12rem]">
            Describe what you want to build or the task you want off your hands. A rough idea is
            enough to start.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 empty:hidden">
            {isWhatsAppConfigured && (
              <ButtonLink href={whatsAppLink()} target="_blank" rel="noopener noreferrer" variant="outline">
                <WhatsAppIcon className="size-5" /> Chat on WhatsApp
              </ButtonLink>
            )}
            {SITE.email && (
              <a href={`mailto:${SITE.email}`} className="text-mist-50 underline decoration-electric-400 underline-offset-4">
                {SITE.email}
              </a>
            )}
          </div>
          <img
            src={office}
            alt="Quiet meeting room with a wooden table and floor-to-ceiling windows"
            width={1100}
            height={734}
            loading="lazy"
            className="mt-10 hidden aspect-[4/3] rounded-card object-cover lg:block"
          />
        </div>
        <div className="surface rounded-card p-5 sm:p-9 lg:p-11">
          <ProjectInquiryForm />
        </div>
      </div>
    </section>
  );
}
