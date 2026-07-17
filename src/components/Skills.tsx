import { motion } from "framer-motion";
import { skills } from "../data";
import { fadeUp, stagger } from "../lib/motion";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 sm:py-36">
      <div className="container-x">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Reveal>
              <SectionLabel index="02">Toolkit</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="section-title mt-6 max-w-lg">
                A stack tuned for <span className="marked">speed</span> &amp;
                craft
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-xs text-ink-600">
              The tools I reach for to ship reliable, beautiful frontends — from
              first commit to production.
            </p>
          </Reveal>
        </div>

        {/* Grid built from shared hairlines rather than detached cards. */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-px border border-ink-200 bg-ink-200 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skills.map((group) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.title}
                variants={fadeUp}
                className="group relative bg-paper-pure p-7 transition-colors hover:bg-paper-sunk"
              >
                <div className="mb-5 grid h-11 w-11 place-items-center rounded-full border border-ink-200 text-ink-950 transition-colors duration-300 group-hover:border-ink-950 group-hover:bg-ink-950 group-hover:text-paper-pure">
                  <Icon size={19} />
                </div>
                <h3 className="font-display text-lg font-semibold text-ink-950">
                  {group.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-ink-100 px-2.5 py-1 text-sm text-ink-600 transition-colors group-hover:border-ink-200 group-hover:text-ink-700"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
