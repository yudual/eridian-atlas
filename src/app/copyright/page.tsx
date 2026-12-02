import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Copyright & DMCA Notice",
  description:
    "Zero-piracy policy, original visual commentary statement, and DMCA contact guidelines for MERIDIAN Atlas.",
};

export default function CopyrightPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
      <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold">
        INTELLECTUAL PROPERTY &amp; FAIR USE
      </span>
      <h1 className="mt-3 font-cinzel text-3xl font-bold text-metallic-gold sm:text-4xl">
        Copyright &amp; DMCA Policy
      </h1>
      <div className="surface-plate mt-8 space-y-5 rounded-2xl p-6 text-sm leading-relaxed text-[#B6BAC9] sm:p-8">
        <p>
          MERIDIAN Atlas strictly respects authors, publishers, and official
          translators.{" "}
          <strong>
            We do not host, mirror, or distribute copyrighted novel chapters,
            EPUB/PDF files, or unauthorized third-party illustrations.
          </strong>
        </p>
        <p>
          All visual diagrams, SVG emblems, animations, summaries, and cultural
          commentary on this site are original educational and transformative
          works created to guide readers toward official, licensed editions.
        </p>
        <p>
          All novel titles, character names, and lore concepts remain the
          intellectual property of their respective authors and rightsholders
          (including China Literature / Yuewen Group and Qidian). If you are a
          rightsholder with a concern regarding any reference, please contact our
          editorial team for prompt review.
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
