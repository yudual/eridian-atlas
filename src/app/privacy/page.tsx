import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy & Cookies",
  description:
    "Privacy policy, local storage preferences, and Google AdSense cookie disclosure for MERIDIAN Atlas.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
      <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold">
        PRIVACY &amp; ADVERTISING DISCLOSURE
      </span>
      <h1 className="mt-3 font-cinzel text-3xl font-bold text-metallic-gold sm:text-4xl">
        Privacy Policy
      </h1>
      <div className="surface-plate mt-8 space-y-5 rounded-2xl p-6 text-sm leading-relaxed text-[#B6BAC9] sm:p-8">
        <p>
          MERIDIAN Atlas is a static informational website. We do not require
          user registration, accounts, or personal data submissions to browse
          our exhibitions.
        </p>
        <h2 className="pt-2 font-cinzel text-lg font-semibold text-white">
          1. Local Preferences
        </h2>
        <p>
          Your Spoiler Shield setting (Vol. 1 Safe, Mid-Story, or Full Lore) is
          saved locally inside your browser’s <code>localStorage</code> and is
          never transmitted to external servers.
        </p>
        <h2 className="pt-2 font-cinzel text-lg font-semibold text-white">
          2. Third-Party Advertising (Google AdSense)
        </h2>
        <p>
          When advertising partners such as Google AdSense are active on this
          domain, third-party vendors may use cookies to serve ads based on a
          user’s prior visits to this website or other websites. Users may opt
          out of personalized advertising by visiting Google’s Ads Settings.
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
