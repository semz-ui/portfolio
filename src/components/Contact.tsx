import { ArrowUpRight, Mail } from "lucide-react";
import { profile } from "../data";
import { Github, Linkedin, Twitter } from "./BrandIcons";
import MagneticButton from "./MagneticButton";
import Reveal from "./Reveal";

const channels = [
  { icon: Github, label: "GitHub", href: profile.socials.github },
  { icon: Linkedin, label: "LinkedIn", href: profile.socials.linkedin },
  { icon: Twitter, label: "Twitter", href: profile.socials.twitter },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 sm:py-36">
      <div className="container-x">
        {/* Inverted panel — the one full-black surface on the page. */}
        <div className="relative overflow-hidden bg-ink-950 px-8 py-16 text-center sm:px-16 sm:py-24">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.6]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
              maskImage:
                "radial-gradient(40rem 30rem at 50% 50%, black, transparent 75%)",
            }}
          />

          <div className="relative">
            <Reveal>
              <span className="inline-flex items-center gap-3 font-mono text-[0.7rem] font-medium uppercase tracking-label text-ink-400">
                <span className="h-px w-8 bg-ink-700" />
                Let's build something
              </span>
            </Reveal>

            <Reveal delay={0.05}>
              <h2 className="mx-auto mt-8 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-paper-pure sm:text-6xl">
                Have a project in mind?{" "}
                <span className="text-ink-500">Let's make it move.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mx-auto mt-6 max-w-xl text-lg text-ink-400">
                I'm currently open to frontend roles and select freelance work.
                Drop me a line and I'll get back within a day.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-10 flex justify-center">
                <MagneticButton
                  href={`mailto:${profile.email}`}
                  className="group flex items-center gap-3 rounded-full bg-paper-pure px-8 py-4 text-base font-medium text-ink-950 sm:text-lg"
                >
                  <Mail size={20} />
                  {profile.email}
                  <ArrowUpRight
                    size={20}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </MagneticButton>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 flex items-center justify-center gap-3">
                {channels.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="grid h-12 w-12 place-items-center rounded-full border border-ink-700 text-ink-400 transition-all hover:scale-110 hover:border-paper-pure hover:text-paper-pure"
                    data-cursor="hover"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
