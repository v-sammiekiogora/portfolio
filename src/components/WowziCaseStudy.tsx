import Image from "next/image";
import Link from "next/link";
import { RelatedWork } from "./RelatedWork";
import styles from "./WowziCaseStudy.module.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const outcomes = [
  "A reusable design foundation",
  "Consistent experiences on both sides",
  "Research-led product decisions",
];

const decisions = [
  {
    number: "01",
    title: "Foundation before features",
    copy: "One design foundation for both products, for speed and consistency.",
  },
  {
    number: "02",
    title: "Research sets priorities",
    copy: "Creator and advertiser interviews decided what came next.",
  },
  {
    number: "03",
    title: "Clear team ownership",
    copy: "Clear design and QA roles, so the team could deliver on its own.",
  },
];

const creatorScreens = [
  {
    src: "/work/wowzi/creator-verification.png",
    alt: "Wowzi creator app identity-verification flow",
    height: 1315,
  },
  {
    src: "/work/wowzi/creator-socials.png",
    alt: "Wowzi creator app screen for linking social profiles",
    height: 1314,
  },
];

function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className={styles.sectionHeader}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className={`display ${styles.sectionTitle}`}>{title}</h2>
    </div>
  );
}

export function WowziCaseStudy() {
  return (
    <main id="main" className={styles.caseStudy}>
      <header className={`site-shell ${styles.hero}`}>
        <Link className={`text-link ${styles.backLink}`} href="/work">
          ← All work
        </Link>
        <div className={styles.heroKicker}>
          <div className={styles.heroBrand}>
            <Image
              alt=""
              aria-hidden="true"
              height={57}
              priority
              src={`${basePath}/work/wowzi/wowzi-logo.svg`}
              width={59}
            />
            <span>Wowzi</span>
          </div>
          <div className={styles.heroMeta}>
            <p className="eyebrow">Product leadership case study</p>
            <a
              className="text-link"
              href="https://www.wowzi.co/"
              rel="noreferrer"
              target="_blank"
            >
              Visit wowzi.co ↗
            </a>
          </div>
        </div>
        <div className={styles.heroGrid}>
          <h1 className={`display ${styles.heroTitle}`}>
            Leading product for a two-sided marketplace.
          </h1>
          <div className={styles.heroCopy}>
            <p>
              Wowzi connects African creators with brands. I led product across
              its creator app and advertiser platform.
            </p>
          </div>
        </div>
        <dl className={styles.metadata}>
          <div>
            <dt>Role</dt>
            <dd>Lead Product Manager</dd>
          </div>
          <div>
            <dt>Reported to</dt>
            <dd>The founder</dd>
          </div>
        </dl>
      </header>

      <section className={`site-shell ${styles.section}`}>
        <SectionHeader eyebrow="01 · Problem" title="Two sides, one product." />
        <div className={styles.challengeGrid}>
          <article>
            <p className="eyebrow">Creators</p>
            <h3>Struggled to find and join campaigns.</h3>
          </article>
          <article>
            <p className="eyebrow">Brands</p>
            <h3>Needed simpler campaign management.</h3>
          </article>
        </div>
        <div className={styles.creatorScreens}>
          {creatorScreens.map((screen) => (
            <figure key={screen.src}>
              <Image
                alt={screen.alt}
                height={screen.height}
                sizes="(min-width: 850px) 24vw, 65vw"
                src={`${basePath}${screen.src}`}
                width={650}
              />
            </figure>
          ))}
        </div>
      </section>

      <section className={`site-shell ${styles.section}`}>
        <SectionHeader
          eyebrow="02 · Decisions"
          title="Where I set direction."
        />
        <div className={styles.initiativeGrid}>
          {decisions.map((decision) => (
            <article key={decision.title}>
              <span>{decision.number}</span>
              <h3>{decision.title}</h3>
              <p>{decision.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={`site-shell ${styles.section}`}>
        <SectionHeader
          eyebrow="03 · What changed"
          title="Stronger foundations."
        />
        <ul className={styles.outcomeGrid}>
          {outcomes.map((outcome) => (
            <li key={outcome}>{outcome}</li>
          ))}
        </ul>
      </section>

      <RelatedWork currentSlug="creator-commerce" />
    </main>
  );
}
