import { profile } from "../data";

export default function Footer() {
  return (
    <footer className="border-t border-ink-200 py-10">
      <div className="container-x flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-ink-600">
          © {2026} {profile.name}. Crafted with React, Tailwind &amp; Framer
          Motion.
        </p>
        <div className="flex items-center gap-6">
          <a
            href={profile.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-ink-600 transition-colors hover:text-ink-950"
          >
            View Source
          </a>
          <a
            href="#top"
            className="text-sm text-ink-600 transition-colors hover:text-ink-950"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
