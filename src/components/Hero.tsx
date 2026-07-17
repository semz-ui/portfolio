import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { profile, stats } from "../data";
import { Github, Linkedin } from "./BrandIcons";
import { charChild, charContainer } from "../lib/motion";
import MagneticButton from "./MagneticButton";

function AnimatedHeadline({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <motion.span
      variants={charContainer}
      initial="hidden"
      animate="show"
      style={{ perspective: 600 }}
      className={`inline-block ${className}`}
      aria-label={text}
    >
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          variants={charChild}
          className="inline-block"
          style={{ transformOrigin: "bottom" }}
        >
          {char === " " ? " " : char}
        </motion.span>
      ))}
    </motion.span>
  );
}

export default function Hero() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);

  // Pointer-tracked wash — grey, so it reads as paper catching light.
  const mx = useMotionValue(50);
  const my = useMotionValue(30);
  const spotlight = useMotionTemplate`radial-gradient(32rem 32rem at ${mx}% ${my}%, rgba(10,10,10,0.05), transparent 70%)`;

  return (
    <section
      id="top"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 100);
        my.set(((e.clientY - r.top) / r.height) * 100);
      }}
      className="relative flex min-h-screen items-center overflow-hidden pt-28"
    >
      <motion.div
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 -z-10"
      />

      {/* Graph-paper grid, faded out at the edges */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.5]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(10,10,10,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(10,10,10,0.06) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(50rem 40rem at 50% 30%, black, transparent 80%)",
        }}
      />

      <motion.div style={{ opacity }} className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-10 flex flex-wrap items-center gap-x-5 gap-y-2"
        >
          <span className="eyebrow">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink-950 opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ink-950" />
            </span>
            Available for work
          </span>
          <span className="hidden h-px w-12 bg-ink-300 sm:block" />
          <span className="hidden text-sm text-ink-600 sm:inline">
            {profile.location}
          </span>
        </motion.div>

        <h1 className="font-display text-[3.25rem] font-semibold leading-[0.92] tracking-[-0.03em] text-ink-950 sm:text-7xl lg:text-8xl">
          <AnimatedHeadline text="Frontend" />
          <br />
          <span className="inline-flex items-baseline gap-4">
            <AnimatedHeadline text="Engineer." className="text-ink-500" />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="mt-8 max-w-xl border-l border-ink-200 pl-5 text-lg leading-relaxed text-ink-600"
        >
          {profile.blurb}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.05 }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <MagneticButton
            href="#work"
            className="group flex items-center gap-2 rounded-full bg-ink-950 px-7 py-3.5 font-medium text-paper-pure"
          >
            View my work
            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </MagneticButton>

          <MagneticButton
            href={`${import.meta.env.BASE_URL}${profile.resumeUrl}`}
            download="Michael_Olotu_Resume.pdf"
            className="rounded-full border border-ink-300 px-7 py-3.5 font-medium text-ink-950 transition-colors hover:border-ink-950"
          >
            Download CV
          </MagneticButton>

          <div className="ml-1 flex items-center gap-2">
            {[
              { icon: Github, href: profile.socials.github, label: "GitHub" },
              { icon: Linkedin, href: profile.socials.linkedin, label: "LinkedIn" },
            ].map(({ icon: Icon, href, label }) => (
              <MagneticButton
                key={label}
                href={href}
                aria-label={label}
                className="grid h-12 w-12 place-items-center rounded-full border border-ink-200 text-ink-600 transition-colors hover:border-ink-950 hover:text-ink-950"
              >
                <Icon size={18} />
              </MagneticButton>
            ))}
          </div>
        </motion.div>

        {/* Stats — separated by hairlines rather than boxed in cards */}
        <motion.dl
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.2 }}
          className="mt-20 grid max-w-3xl grid-cols-2 border-t border-ink-200 sm:grid-cols-4"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="border-b border-r border-ink-200 py-6 pr-4 last:border-r-0 sm:border-b-0"
            >
              <dt className="font-display text-4xl font-semibold tracking-tight text-ink-950">
                {s.value}
              </dt>
              <dd className="mt-2 font-mono text-[0.65rem] uppercase tracking-label text-ink-600">
                {s.label}
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      <motion.a
        href="#about"
        style={{ opacity }}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ink-500 transition-colors hover:text-ink-950"
        aria-label="Scroll down"
      >
        <ArrowDown size={22} />
      </motion.a>
    </section>
  );
}
