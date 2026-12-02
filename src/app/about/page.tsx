import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About MERIDIAN",
  description:
    "Editorial mission behind MERIDIAN — an independent visual atlas for global Chinese web fiction readers.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
      <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold">
        EDITORIAL MISSION
      </span>
      <h1 className="mt-3 font-cinzel text-3xl font-bold text-metallic-gold sm:text-4xl">
        About MERIDIAN Atlas
      </h1>
      <div className="surface-plate mt-8 space-y-5 rounded-2xl p-6 text-sm leading-relaxed text-[#B6BAC9] sm:p-8">
        <p>
          MERIDIAN is an independent digital curation project dedicated to
          making Chinese web fiction’s most intricate worlds approachable for
          international readers.
        </p>
        <p>
          Great series like <em>Lord of the Mysteries</em> and{" "}
          <em>Reverend Insanity</em> boast staggering world-building—hundreds of
          abilities, historical epochs, and philosophical parables—yet newcomers
          often bounce off confusing translations or get spoiled on wikis.
        </p>
        <p>
          Every MERIDIAN exhibition combines original interactive SVG diagrams,
          spoiler-shielded lore entries, and cultural commentary rooted in how
          Chinese readers actually experience these stories.
        </p>
      </div>
      <div className="mt-10">
        <Link
          href="/"
          className="font-mono text-xs uppercase tracking-widest text-gold hover:underline"
        >
          ← Back to Exhibition Gallery
        </Link>
      </div>
    </div>
  );
}
