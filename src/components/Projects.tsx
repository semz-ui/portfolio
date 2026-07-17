import { ArrowUpRight } from "lucide-react";
import type { Project } from "../data";
import { projects } from "../data";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

function StoreButtons({ storeLinks }: { storeLinks: NonNullable<Project["storeLinks"]> }) {
  return (
    <div className="mt-5 flex flex-wrap gap-2">
      {storeLinks.playStore && (
        <a
          href={storeLinks.playStore}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="flex items-center gap-1.5 rounded-full border border-ink-300 px-3 py-1.5 text-xs font-medium text-ink-700 transition-colors hover:border-ink-950 hover:bg-ink-950 hover:text-paper-pure"
        >
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
            <path d="M3.18 23.76a1.52 1.52 0 0 0 1.59-.17l.1-.08 8.37-8.37-2.3-2.3-7.76 8.92zM20.2 10.56l-2.72-1.56-2.62 2.62 2.62 2.61 2.74-1.57a1.55 1.55 0 0 0 0-2.1zM4.77.41a1.52 1.52 0 0 0-1.59-.16v23.5a1.52 1.52 0 0 0 1.59-.17l.1-.08 9.37-11.75L4.87.49z" />
          </svg>
          Play Store
        </a>
      )}
      {storeLinks.appStore && (
        <a
          href={storeLinks.appStore}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="flex items-center gap-1.5 rounded-full border border-ink-300 px-3 py-1.5 text-xs font-medium text-ink-700 transition-colors hover:border-ink-950 hover:bg-ink-950 hover:text-paper-pure"
        >
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
          </svg>
          App Store
        </a>
      )}
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const isLinked = project.link !== "#";

  const cardContent = (
    <>
      <div className="flex items-baseline justify-between gap-4 border-b border-ink-200 pb-4">
        <span className="font-mono text-[0.65rem] uppercase tracking-label text-ink-600">
          {project.category}
        </span>
        <span className="font-mono text-xs text-ink-600">{project.year}</span>
      </div>

      {project.image && (
        <div className="mt-6 overflow-hidden border border-ink-200 bg-paper-sunk">
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            className="aspect-[16/9] w-full object-cover grayscale transition-all duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
          />
        </div>
      )}

      <div
        className={`flex items-end justify-between gap-4 ${
          project.image ? "mt-7" : "mt-14 sm:mt-20"
        }`}
      >
        <div>
          <h3 className="font-display text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-3 max-w-md leading-relaxed text-ink-600">
            {project.description}
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <li key={t} className="tag">
                {t}
              </li>
            ))}
          </ul>
          {project.storeLinks && <StoreButtons storeLinks={project.storeLinks} />}
        </div>
        {isLinked && (
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-ink-300 text-ink-950 transition-all duration-300 group-hover:scale-110 group-hover:border-ink-950 group-hover:bg-ink-950 group-hover:text-paper-pure">
            <ArrowUpRight size={20} />
          </div>
        )}
      </div>
    </>
  );

  const shared = {
    className:
      "group block h-full border border-ink-200 bg-paper-pure p-7 transition-colors duration-300 hover:border-ink-400 sm:p-9",
    "data-cursor": "hover",
  } as const;

  return (
    <Reveal as="article" delay={(index % 2) * 0.08}>
      {isLinked ? (
        <a href={project.link} target="_blank" rel="noopener noreferrer" {...shared}>
          {cardContent}
        </a>
      ) : (
        <div {...shared}>{cardContent}</div>
      )}
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id="work" className="relative py-28 sm:py-36">
      <div className="container-x">
        <div className="mb-14 flex items-end justify-between gap-6">
          <div>
            <Reveal>
              <SectionLabel index="03">Selected work</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="section-title mt-6">
                Things I've <span className="marked">shipped</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <span className="hidden font-mono text-sm text-ink-600 sm:block">
              ({String(projects.length).padStart(2, "0")})
            </span>
          </Reveal>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
