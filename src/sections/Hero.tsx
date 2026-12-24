import { ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";
import { ButtonLink } from "../components/Button";
import { LeadFlow } from "../components/flow/LeadFlow";
import { InquiryLink } from "../components/InquiryLink";
import { SignalBackground } from "../components/SignalBackground";

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <SignalBackground />
      <div className="shell grid items-center gap-x-14 gap-y-14 pt-32 pb-20 lg:min-h-svh lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:pt-28 lg:pb-16">
        <div>
          <h1 className="text-hero">
            {["We Build", "Smarter", "Businesses."].map((line, i) => (
              <span key={line} className="hero-line">
                <span style={delay(i * 90)}>{line} </span>
              </span>
            ))}
          </h1>
          <p className="hero-fade mt-7 max-w-[34rem] text-[1.1rem] text-mist-200 sm:text-[1.2rem]" style={delay(320)}>
            From intelligent AI automation to high-converting websites, we help businesses work
            smarter, capture more opportunities and grow with technology.
          </p>
          <div className="hero-fade mt-9 flex flex-wrap gap-3" style={delay(420)}>
            <InquiryLink>
              Start a Project
              <ArrowRight className="size-[1.15em] transition-transform group-hover/button:translate-x-1" aria-hidden="true" />
            </InquiryLink>
            <ButtonLink href="#work" variant="outline">
              Explore Our Work
            </ButtonLink>
          </div>
          {/* Each separator sits left of its item, so one that starts a new line is clipped away. */}
          <div className="hero-fade mt-10 overflow-hidden" style={delay(520)}>
            <p className="-ml-6 flex flex-wrap text-[0.95rem] text-mist-300">
              {["AI Automation", "Web Development", "Business Solutions"].map((item) => (
                <span key={item} className="whitespace-nowrap">
                  <span aria-hidden="true" className="inline-block w-6 text-center text-electric-400">
                    |
                  </span>
                  {item}
                </span>
              ))}
            </p>
          </div>
        </div>
        <div className="hero-fade min-w-0" style={delay(260)}>
          <LeadFlow />
        </div>
      </div>
    </section>
  );
}
