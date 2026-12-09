import Image from "next/image";
import Link from "next/link";
import { RelatedWork } from "./RelatedWork";
import styles from "./WowziCaseStudy.module.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const scale = [
  ["200K+", "Creators onboarded"],
  ["$6M+", "Earned by African influencers"],
  ["$3M+", "Funding raised"],
  ["Global brands", "Coca-Cola · WPP · Mastercard · Netflix · P&G"],
];

const initiatives = [
  {
    number: "01",
    title: "Design-system foundation",
    problem: "Inconsistent patterns slowed design and engineering.",
    contribution:
      "Set product direction with UX for a reusable foundation across mobile and web.",
  },
  {
    number: "02",
    title: "Creator experience",
    problem: "Creators struggled to find, understand, and join campaigns.",
    contribution:
      "Turned interviews into journeys and priorities, then shipped with Engineering and QA.",
  },
  {
    number: "03",
    title: "Advertiser experience",
    problem: "Brands needed simpler campaign creation and management.",
    contribution:
      "Mapped advertiser workflows and led delivery of the web platform.",
  },
];

const outcomes = [
  "A reusable design foundation",
  "More consistent creator and advertiser experiences",
  "Research built into product decisions",
  "Clearer UX and QA ownership as delivery moved in-house",
];

const creatorScreens = [
  {
    src: "/work/wowzi/creator-verification.png",
    alt: "Wowzi creator app identity-verification flow",
    caption: "Creator verification",
    height: 1315,
  },
  {
    src: "/work/wowzi/creator-socials.png",
    alt: "Wowzi creator app screen for linking social profiles",
    caption: "Social profile setup",
    height: 1314,
  },
  {
    src: "/work/wowzi/creator-jobs.png",
    alt: "Wowzi creator app showing available campaign opportunities",
    caption: "Campaign discovery",
    height: 1314,
  },
];

const advertiserScreens = [
  {
    src: "/work/wowzi/advertiser-campaign-creation.jpg",
    alt: "Wowzi advertiser platform showing creator discovery and selection for a new campaign",
    caption: "Creator discovery and campaign setup",
    width: 1600,
    height: 1194,
  },
  {
    src: "/work/wowzi/advertiser-campaign-reporting.jpg",
    alt: "Wowzi advertiser platform campaign reporting interface",
    caption: "Campaign reporting and creator performance",
    width: 1600,
    height: 1341,
  },
];

function SectionHeader({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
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
            Turning creator and brand workflows into product.
          </h1>
          <div className={styles.heroCopy}>
            <p>
              Wowzi connects African creators and brands. I turned what
              creators and advertisers told us into scoped product decisions,
              then delivered them alongside engineers, UX, and QA.
            </p>
          </div>
        </div>
        <dl className={styles.metadata}>
          <div>
            <dt>Role</dt>
            <dd>Lead Product Manager, reporting to the CEO, then CTO</dd>
          </div>
          <div>
            <dt>Product</dt>
            <dd>Creator mobile app + advertiser web platform</dd>
          </div>
          <div>
            <dt>Team</dt>
            <dd>3 UX · 2 QA; Engineering and Data as partners</dd>
          </div>
        </dl>
      </header>

      <section className={`site-shell ${styles.scaleSection}`}>
        <div className={styles.scaleIntro}>
          <p className="eyebrow">Wowzi at scale</p>
          <p>Company-level figures, not personal outcomes.</p>
        </div>
        <dl className={styles.scaleGrid}>
          {scale.map(([value, label]) => (
            <div key={value}>
              <dt>{value}</dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={`site-shell ${styles.section}`}>
        <SectionHeader
          eyebrow="01 · Listening and scoping"
          title="Start with what users were struggling with."
        />
        <div className={styles.challengeGrid}>
          <article>
            <p className="eyebrow">Inputs</p>
            <h3>Interviews, usability feedback, competitive research, and product data.</h3>
          </article>
          <article>
            <p className="eyebrow">Constraint</p>
            <h3>Delivery moving from a consultancy to an internal team.</h3>
          </article>
        </div>
      </section>

      <section className={`site-shell ${styles.section}`}>
        <SectionHeader
          eyebrow="02 · The workflows"
          title="Two sides, one connected product."
        />
        <div className={styles.marketplace}>
          <article>
            <p className="eyebrow">Creators</p>
            <h3>Discover → Apply → Participate → Submit → Earn</h3>
          </article>
          <div aria-hidden="true">
            <span>Wowzi</span>
            <small>Marketplace</small>
          </div>
          <article>
            <p className="eyebrow">Brands</p>
            <h3>Create → Select → Manage → Review → Measure</h3>
          </article>
        </div>
        <div className={styles.productSurfaces}>
          <div className={styles.surfaceHeader}>
            <p className="eyebrow">Creator mobile app</p>
            <h3>Onboarding to the next campaign.</h3>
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
                <figcaption>{screen.caption}</figcaption>
              </figure>
            ))}
          </div>
          <div className={styles.surfaceHeader}>
            <p className="eyebrow">Advertiser web platform</p>
            <h3>Setup, selection, and reporting in one place.</h3>
          </div>
          <div className={styles.advertiserScreens}>
            {advertiserScreens.map((screen) => (
              <figure key={screen.src}>
                <Image
                  alt={screen.alt}
                  height={screen.height}
                  sizes="(min-width: 850px) 45vw, calc(100vw - 2rem)"
                  src={`${basePath}${screen.src}`}
                  width={screen.width}
                />
                <figcaption>{screen.caption}</figcaption>
              </figure>
            ))}
          </div>
          <p className={styles.screenNote}>
            Sample campaign content is interface context, not a claimed
            outcome.
          </p>
        </div>
      </section>

      <section className={`site-shell ${styles.section}`}>
        <SectionHeader
          eyebrow="03 · Decisions and delivery"
          title="What we built."
        />
        <div className={styles.initiativeGrid}>
          {initiatives.map((initiative) => (
            <article key={initiative.title}>
              <span>{initiative.number}</span>
              <h3>{initiative.title}</h3>
              <div>
                <strong>Problem</strong>
                <p>{initiative.problem}</p>
              </div>
              <div>
                <strong>My part</strong>
                <p>{initiative.contribution}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={`site-shell ${styles.section}`}>
        <SectionHeader
          eyebrow="04 · Results"
          title="Stronger foundations."
        />
        <ul className={styles.outcomeGrid}>
          {outcomes.map((outcome) => (
            <li key={outcome}>{outcome}</li>
          ))}
        </ul>
        <p className={styles.impactNote}>
          Qualitative outcomes; no individual metrics are claimed.
        </p>
      </section>

      <RelatedWork currentSlug="creator-commerce" />
    </main>
  );
}
