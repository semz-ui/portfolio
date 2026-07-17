import { motion } from "framer-motion";
import { profile } from "../data";
import { fadeUp, stagger } from "../lib/motion";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

const principles = [
  {
    n: "01",
    title: "Performance is a feature",
    body: "I treat bundle size and Core Web Vitals as product requirements, not afterthoughts.",
  },
  {
    n: "02",
    title: "Accessible by default",
    body: "Semantic markup, keyboard paths, and reduced-motion support ship with every component.",
  },
  {
    n: "03",
    title: "Motion with meaning",
    body: "Animation should guide attention and explain change — never distract from the task.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.1fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <SectionLabel index="01">About me</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="section-title mt-6 max-w-md">
              Turning ideas into{" "}
              <span className="marked">interfaces</span> people love.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-600">
              For the past four years I've helped startups and studios ship
              polished web apps. I bridge design and engineering — comfortable in
              Figma, fluent in React, and happiest when a hard interaction finally
              feels effortless.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <a
              href={`mailto:${profile.email}`}
              className="link-underline mt-8 inline-block font-mono text-sm"
            >
              {profile.email}
            </a>
          </Reveal>
        </div>

        {/* Numbered list, divided by hairlines — reads like a printed index. */}
        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="border-t border-ink-200"
        >
          {principles.map((p) => (
            <motion.li
              key={p.n}
              variants={fadeUp}
              className="group grid grid-cols-[auto_1fr] gap-6 border-b border-ink-200 py-8 transition-colors hover:bg-paper-sunk"
            >
              <span className="font-mono text-xs text-ink-600 transition-colors group-hover:text-ink-950">
                {p.n}
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold text-ink-950">
                  {p.title}
                </h3>
                <p className="mt-2 max-w-md text-ink-600">{p.body}</p>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
