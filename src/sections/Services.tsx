import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { AssistantChat } from "../components/illustrations/AssistantChat";
import { ResponsiveSite } from "../components/illustrations/ResponsiveSite";
import { RunLog } from "../components/illustrations/RunLog";
import { InquiryLink } from "../components/InquiryLink";
import { PortList } from "../components/PortList";
import { Reveal } from "../components/Reveal";
import { SERVICES, type Service } from "../config/services";

const cardStyle =
  "group/card surface h-full overflow-hidden rounded-card transition-[border-color,background-color,transform] duration-500 ease-settle hover:-translate-y-1 hover:border-electric-400/60 hover:bg-[#0a142d]";

function ServiceText({ service, columns = false }: { service: Service; columns?: boolean }) {
  return (
    <div className="flex h-full flex-col">
      <h3 className="text-subtitle">{service.title}</h3>
      <p className="mt-3 max-w-[36rem]">{service.description}</p>
      <PortList
        items={service.features}
        className={`mt-7 mb-9 grid gap-x-8 gap-y-2.5 ${columns ? "sm:grid-cols-2" : ""}`}
      />
      <InquiryLink service={service.service} variant="outline" className="mt-auto self-start">
        {service.cta}
        <ArrowRight className="size-[1.1em] transition-transform group-hover/card:translate-x-1" aria-hidden="true" />
      </InquiryLink>
    </div>
  );
}

function StackedCard({ service, columns, children }: { service: Service; columns?: boolean; children: ReactNode }) {
  return (
    <article className={`${cardStyle} flex flex-col`}>
      <div className="border-b border-white/8 bg-ink-800/60 p-6 sm:p-9">{children}</div>
      <div className="flex-1 p-6 sm:p-9">
        <ServiceText service={service} columns={columns} />
      </div>
    </article>
  );
}

export function Services() {
  return (
    <section id="services" className="shell pt-14 pb-20 sm:pt-20 sm:pb-28">
      <Reveal className="max-w-[52rem]">
        <h2 className="text-title">Automation, websites, and the systems that connect them.</h2>
        <p className="mt-5 max-w-[38rem] text-[1.12rem]">
          Start with one of these or combine them. Each is built around the work you already do.
        </p>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Reveal className="lg:col-span-12">
          <article className={`${cardStyle} grid grid-cols-1 lg:grid-cols-2`}>
            <div className="p-6 sm:p-9 lg:p-12">
              <ServiceText service={SERVICES.automation} />
            </div>
            <div className="flex items-center border-t border-white/8 bg-ink-800/60 p-4 sm:p-9 lg:border-t-0 lg:border-l lg:p-12">
              <RunLog />
            </div>
          </article>
        </Reveal>
        <Reveal className="lg:col-span-7">
          <StackedCard service={SERVICES.websites} columns>
            <ResponsiveSite />
          </StackedCard>
        </Reveal>
        <Reveal className="lg:col-span-5" delay={0.1}>
          <StackedCard service={SERVICES.systems}>
            <AssistantChat />
          </StackedCard>
        </Reveal>
      </div>
    </section>
  );
}
