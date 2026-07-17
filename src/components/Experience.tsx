import { motion } from "framer-motion";
import { experience } from "../data";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 sm:py-36">
      <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <SectionLabel index="04">Career</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="section-title mt-6 max-w-sm">
              Where I've <span className="marked">grown</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-sm text-ink-600">
              4+ years across startups, product companies, and volunteer work —
              fintech, GovTech, EdTech, and food delivery.
            </p>
          </Reveal>
        </div>

        <ol className="relative border-l border-ink-200 pl-8">
          {experience.map((job, i) => (
            <Reveal as="li" key={job.company} delay={i * 0.08} className="relative pb-12 last:pb-0">
              <span className="absolute -left-[2.6rem] top-1.5 grid h-4 w-4 place-items-center">
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 300, delay: i * 0.08 + 0.2 }}
                  className="h-2.5 w-2.5 rounded-full bg-ink-950 ring-4 ring-paper"
                />
              </span>

              <div className="border-b border-ink-200 pb-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold text-ink-950">
                    {job.role}
                  </h3>
                  <span className="font-mono text-xs text-ink-600">
                    {job.period}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-label text-ink-600">
                  {job.company}
                </p>
                <p className="mt-4 leading-relaxed text-ink-600">{job.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {job.stack.map((s) => (
                    <li
                      key={s}
                      className="rounded-md border border-ink-100 px-2.5 py-1 text-xs text-ink-600"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
