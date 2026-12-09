import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { RelatedWork } from "@/components/RelatedWork";
import { site } from "@/data/site";
import styles from "./page.module.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "AutoBuddy product case study",
  description:
    "Field discovery with independent garages, shaped into a product concept and tested with users.",
  alternates: {
    canonical: `${site.url}/work/autobuddy`,
  },
};

function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className={styles.sectionHeader}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className={`display ${styles.sectionTitle}`}>{title}</h2>
    </div>
  );
}

export default function AutoBuddyPage() {
  return (
    <main id="main" className={styles.caseStudy}>
      <header className={`site-shell ${styles.hero}`}>
        <Link className={`text-link ${styles.backLink}`} href="/work">
          ← All work
        </Link>
        <div className={styles.heroLead}>
          <div>
            <p className={`eyebrow ${styles.heroEyebrow}`}>
              AutoBuddy · Product case study
            </p>
            <h1 className={`display ${styles.heroTitle}`}>
              One workspace for independent garages.
            </h1>
          </div>
          <figure className={styles.heroVisual}>
            <Image
              alt="Three AutoBuddy mobile product concepts showing onboarding, the garage dashboard, and vehicle service history"
              height={1896}
              priority
              sizes="(min-width: 900px) 55vw, calc(100vw - 2rem)"
              src={`${basePath}/work/autobuddy/autobuddy-mobile-concept.webp`}
              width={3147}
            />
          </figure>
        </div>
        <div className={styles.heroCopy}>
          <p>
            I spotted a gap in how independent garages run, met customers,
            mechanics, and owners, then shaped and tested a product concept.
          </p>
        </div>
        <dl className={styles.metadataStrip}>
          <div>
            <dt>Stage</dt>
            <dd>Concept, tested with users</dd>
          </div>
          <div>
            <dt>Role</dt>
            <dd>Solo, discovery to testing</dd>
          </div>
        </dl>
      </header>

      <section className={`site-shell ${styles.section}`}>
        <SectionHeader
          eyebrow="01 · Problem"
          title="The work was disconnected."
        />
        <div className={styles.sectionBody}>
          <p className={styles.lead}>
            Six garage professionals described jobs, parts, and payments tracked
            by hand, in separate places.
          </p>
        </div>
      </section>

      <section className={`site-shell ${styles.section}`}>
        <SectionHeader
          eyebrow="02 · Product"
          title="Jobs, parts, and the business in one place."
        />
        <div className={styles.sectionBody}>
          <p className={styles.lead}>
            A mobile-first app linking repair orders, inventory, and a business
            overview.
          </p>
        </div>
        <figure
          className={`${styles.productVisual} ${styles.productVisualWide}`}
        >
          <Image
            alt="Desktop AutoBuddy dashboard showing performance cards, repair-order actions, and Popular Services"
            height={991}
            sizes="(min-width: 900px) 80vw, calc(100vw - 2rem)"
            src={`${basePath}/work/autobuddy/dashboard-popular-services-desktop.png`}
            width={1921}
          />
        </figure>
      </section>

      <section className={`site-shell ${styles.section}`}>
        <SectionHeader eyebrow="03 · Testing" title="What testing changed." />
        <div className={styles.sectionBody}>
          <p className={styles.lead}>
            Three people with garage experience completed every key task.
            Garages repeat the same jobs, so common services became presets.
          </p>
        </div>
      </section>

      <section className={`site-shell ${styles.closing}`}>
        <div>
          <h2 className={`display ${styles.closingTitle}`}>
            The original write-up.
          </h2>
        </div>
        <a
          className="button button-primary"
          href={site.autobuddy}
          target="_blank"
          rel="noreferrer"
        >
          Read it on Medium ↗
        </a>
      </section>
      <RelatedWork currentSlug="autobuddy" />
    </main>
  );
}
