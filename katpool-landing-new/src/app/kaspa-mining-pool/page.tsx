import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";

const TITLE = "Kat Pool is closing";
const DESCRIPTION =
  "Kat Pool stops accepting miner shares on December 31, 2026. Connection instructions are no longer published.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/kaspa-mining-pool" },
  robots: { index: false, follow: true },
};

/** The how-to guide is unpublished while the pool is closing. */
export default function KaspaMiningPoolGuide() {
  return (
    <PageShell>
      <article className="space-y-6">
        <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
          <Link href="/" className="transition hover:text-foreground">
            Home
          </Link>
          <span className="px-1.5">/</span>
          <span className="text-foreground">Mining guide</span>
        </nav>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Kat Pool is closing</h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          Setup instructions have been removed. Kat Pool stops accepting shares on December 31, 2026.
          Rewards already earned are paid automatically on the normal cycle. We recommend{" "}
          <a
            href="https://rkstratum.rustykaspa.org/bridges?connect=1"
            className="font-medium text-foreground underline decoration-foreground/30 underline-offset-2 transition hover:decoration-foreground"
            target="_blank"
            rel="noopener noreferrer"
          >
            RKStratum
          </a>{" "}
          for easy solo mining.
        </p>
      </article>
    </PageShell>
  );
}
