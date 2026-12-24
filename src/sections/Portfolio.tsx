import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { ButtonLink } from "../components/Button";
import { FollowUpTimeline } from "../components/illustrations/FollowUpTimeline";
import { LeadWorkflow } from "../components/illustrations/LeadWorkflow";
import { InquiryLink } from "../components/InquiryLink";
import { Reveal } from "../components/Reveal";
import { PROJECTS, type Project } from "../config/portfolio";

/** Shown whenever a project has no screenshot set in src/config/portfolio.ts. */
const BUILT_IN_VISUALS: Partial<Record<Project["id"], ReactNode>> = {
  "lead-management": <LeadWorkflow />,
  "follow-up": <FollowUpTimeline />,
};

const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

function Screenshot({ project, wide }: { project: Project; wide: boolean }) {
  return (
    <div className={`overflow-hidden ${wide ? "aspect-[16/8]" : "h-[22rem] sm:h-full"}`}>
      <img
        src={asset(project.screenshot)}
        alt={project.screenshotAlt}
        loading="lazy"
        className="size-full object-cover object-top transition-[object-position] duration-[4000ms] ease-in-out group-hover/card:object-bottom"
      />
    </div>
  );
}

function ProjectText({ project, wide }: { project: Project; wide: boolean }) {
  return (
    <div
      className={`gap-x-14 gap-y-5 p-6 sm:p-9 ${
        wide ? "grid lg:grid-cols-[1fr_1.25fr] lg:p-12" : "flex h-full flex-col"
      }`}
    >
      <div>
        <p className="text-[0.95rem] text-cyan-400">{project.category}</p>
        <h3 className="text-subtitle mt-2">{project.title}</h3>
      </div>
      <div className="flex flex-1 flex-col gap-6">
        <p>{project.description}</p>
        <p className="text-[0.98rem] text-mist-200">
          <span className="text-mist-400">Built with </span>
          {project.technologies.join(", ")}
        </p>
        <div className="mt-auto flex flex-wrap gap-3">
          {project.demoUrl && (
            <ButtonLink href={project.demoUrl} target="_blank" rel="noopener noreferrer">
              View Demo
              <ArrowUpRight className="size-[1.15em]" aria-hidden="true" />
            </ButtonLink>
          )}
          <InquiryLink service={project.service} variant="outline">
            Ask for something similar
          </InquiryLink>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, wide = false }: { project: Project; wide?: boolean }) {
  return (
    <article className="group/card surface flex h-full flex-col overflow-hidden rounded-card transition-colors duration-500 hover:border-electric-400/50">
      <div className={`border-b border-white/8 bg-ink-800/50 ${wide ? "" : "sm:h-[27rem]"}`}>
        {project.screenshot ? <Screenshot project={project} wide={wide} /> : BUILT_IN_VISUALS[project.id]}
      </div>
      <div className="flex-1">
        <ProjectText project={project} wide={wide} />
      </div>
    </article>
  );
}

export function Portfolio() {
  const [first, ...rest] = PROJECTS;
  return (
    <section id="work" className="shell py-20 sm:py-28">
      <Reveal className="max-w-[46rem]">
        <h2 className="text-title">See how the systems work.</h2>
        <p className="mt-5 text-[1.12rem]">
          These are demonstration projects and prototypes. They run on sample data, not client results.
        </p>
      </Reveal>
      <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-2">
        {first && (
          <Reveal className="lg:col-span-2">
            <ProjectCard project={first} wide />
          </Reveal>
        )}
        {rest.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.1}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
