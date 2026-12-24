import dubaiLarge from "../assets/photos/dubai-1280.webp";
import dubaiSmall from "../assets/photos/dubai-720.webp";
import kampalaLarge from "../assets/photos/kampala-900.webp";
import kampalaSmall from "../assets/photos/kampala-520.webp";
import { LogoMark } from "../components/Logo";
import { Reveal } from "../components/Reveal";
import { SITE } from "../config/site";

export function About() {
  return (
    <section id="about" className="shell grid items-center gap-x-20 gap-y-16 py-20 sm:py-28 lg:grid-cols-[1.05fr_1fr]">
      <Reveal className="grid grid-cols-[1fr_1.28fr] items-end gap-3 sm:gap-5">
        <figure>
          <img
            src={kampalaLarge}
            srcSet={`${kampalaSmall} 520w, ${kampalaLarge} 900w`}
            sizes="(min-width: 1024px) 23vw, 42vw"
            width={900}
            height={1350}
            loading="lazy"
            alt="Kampala skyline and busy city streets seen from above"
            className="aspect-[2/3] rounded-card object-cover"
          />
          <figcaption className="mt-3 text-[0.95rem]">Kampala, Uganda</figcaption>
        </figure>
        <figure>
          <img
            src={dubaiLarge}
            srcSet={`${dubaiSmall} 720w, ${dubaiLarge} 1280w`}
            sizes="(min-width: 1024px) 29vw, 54vw"
            width={1280}
            height={854}
            loading="lazy"
            alt="Dubai at sunset with the Burj Khalifa above a highway interchange"
            className="aspect-square rounded-card object-cover"
          />
          <figcaption className="mt-3 text-[0.95rem]">Dubai, United Arab Emirates</figcaption>
        </figure>
      </Reveal>

      <Reveal delay={0.08}>
        <h2 className="text-title">Technology That Works for Your Business.</h2>
        <div className="mt-7 max-w-[36rem] space-y-5 text-[1.12rem]">
          <p>
            Hakim Digital is focused on helping businesses embrace modern technology through
            professional website development and intelligent automation.
          </p>
          <p>
            Our goal is simple: reduce repetitive work, improve business processes and create digital
            experiences that help businesses grow.
          </p>
        </div>
        <div className="mt-10 flex max-w-[36rem] gap-5 border-t border-white/12 pt-9">
          <LogoMark className="size-12 shrink-0" />
          <p className="text-mist-50">
            Founded by Hakim, Hakim Digital combines web development, workflow automation and
            AI-powered solutions to solve practical business challenges.
          </p>
        </div>
        <p className="mt-9 text-[0.98rem]">
          Working with businesses in {SITE.markets[0]}, the {SITE.markets[1]} and internationally.
        </p>
      </Reveal>
    </section>
  );
}
