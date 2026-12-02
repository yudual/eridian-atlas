import React from "react";
import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";

export function Footer() {
  return (
    <footer className="bg-[#06070A] text-sm text-[#8E93A4]">
      <div className="hairline-divider" />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 md:gap-10">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 font-cinzel text-sm font-semibold tracking-[0.26em] text-[#F4F1EA]">
              <BrandMark theme="gold" size="sm" />
              <span>MERIDIAN</span>
            </div>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#8E93A4]">
              An interactive visual atlas of Chinese web fiction—translating
              complex cultivation systems, power pathways, and Chinese reader
              culture into spoiler-safe diagrams for global readers.
            </p>
          </div>

          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold/80">
              Exhibitions
            </div>
            <ul className="mt-3 space-y-1.5 text-xs">
              <li>
                <Link href="/" className="inline-block py-1 transition hover:text-white">
                  Exhibition Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/novels/lord-of-the-mysteries"
                  className="inline-block py-1 transition hover:text-gold"
                >
                  Lord of the Mysteries (诡秘之主)
                </Link>
              </li>
              <li>
                <Link
                  href="/novels/reverend-insanity"
                  className="inline-block py-1 transition hover:text-cinnabar"
                >
                  Reverend Insanity (蛊真人)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold/80">
              Editorial &amp; Legal
            </div>
            <ul className="mt-3 space-y-1.5 text-xs">
              <li>
                <Link href="/about" className="inline-block py-1 transition hover:text-white">
                  About MERIDIAN
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="inline-block py-1 transition hover:text-white">
                  Privacy Policy &amp; Cookies
                </Link>
              </li>
              <li>
                <Link href="/copyright" className="inline-block py-1 transition hover:text-white">
                  Copyright &amp; DMCA Notice
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-[11px] text-[#666B7E] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} MERIDIAN Atlas. No copyrighted novel
            chapters or unauthorized third-party illustrations are hosted on
            this site.
          </p>
          <p className="font-mono tracking-wider text-[#7A7F94]">
            ORIGINAL INTERACTIVE DIAGRAMS &amp; COMMENTARY
          </p>
        </div>
      </div>
    </footer>
  );
}
