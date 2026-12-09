import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { RelatedWork } from "@/components/RelatedWork";
import { site } from "@/data/site";
import { AutoBuddyGallery } from "./AutoBuddyGallery";
import styles from "./page.module.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "AutoBuddy product and UX case study",
  description:
    "How Sammy Mati turned independent auto-garage workflows into a usability-tested product prototype.",
  alternates: {
    canonical: `${site.url}/work/autobuddy`,
  },
};

const evidence = [
  ["6", "Garage professionals interviewed"],
  ["Survey", "Garage operations and workflows"],
  ["Competitive analysis", "Existing garage-management solutions"],
  ["Field insights", "Customers, mechanics, and owners"],
];

const workflows = [
  {
    number: "01",
    title: "Repair Orders",
    copy: "Track jobs from intake to completion.",
  },
  {
    number: "02",
    title: "Inventory",
    copy: "Tie parts and stock to the work.",
  },
  {
    number: "03",
    title: "Popular Services",
    copy: "Reuse common service packages.",
  },
  {
    number: "04",
    title: "Business Overview",
    copy: "See the whole operation at a glance.",
  },
];

const taskTimes = [
  ["Create account", "98s"],
  ["Create repair order", "115s"],
  ["Create counter sale order", "102s"],
  ["Book new inventory", "75s"],
];

const lessons = [
  {
    title: "Start with workflow, not screen",
    copy: "Map how tasks connect before designing any one screen.",
  },
  {
    title: "Test product, not assumptions",
    copy: "Tasks passed; observation still changed the model.",
  },
  {
    title: "Reduce repeated decisions",
    copy: "Make recurring work reusable setup.",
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
              AutoBuddy · Product / UX case study
            </p>
            <h1 className={`display ${styles.heroTitle}`}>
              Turning garage workflows into a tested prototype.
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
            I researched how independent garages handle customers, vehicles,
            repairs, inventory, and payments, then scoped, prototyped, and
            tested one connected workspace. I owned it end to end.
          </p>
        </div>
        <dl className={styles.metadataStrip}>
          <div>
            <dt>Shape</dt>
            <dd>0 → 1 concept and prototype</dd>
          </div>
          <div>
            <dt>Practice</dt>
            <dd>Field research, scoping, prototyping, testing</dd>
          </div>
          <div>
            <dt>Question</dt>
            <dd>How might running a garage be simpler?</dd>
          </div>
        </dl>
      </header>

      <section className={`site-shell ${styles.section}`}>
        <SectionHeader
          eyebrow="01 · Listening"
          title="What actually happens inside a garage."
        />
        <div className={styles.sectionBody}>
          <p className={styles.lead}>
            Customers, mechanics, owners, and records were linked by manual,
            disconnected processes.
          </p>
        </div>
        <dl className={styles.evidenceGrid}>
          {evidence.map(([label, copy]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{copy}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={`site-shell ${styles.section}`}>
        <SectionHeader
          eyebrow="02 · Scoping"
          title="Connect the work, don’t just digitize tasks."
        />
        <p className={`${styles.lead} ${styles.narrowCopy}`}>
          Four workflows had to connect. I scoped them as one mobile-first
          progressive web app that also works on desktop.
        </p>
        <div className={styles.workflowGrid}>
          {workflows.map((workflow) => (
            <article key={workflow.title}>
              <span>{workflow.number}</span>
              <h3>{workflow.title}</h3>
              <p>{workflow.copy}</p>
            </article>
          ))}
        </div>
        <AutoBuddyGallery />
      </section>

      <section className={`site-shell ${styles.section}`}>
        <SectionHeader
          eyebrow="03 · Testing"
          title="Testing changed the design."
        />
        <div className={styles.testIntro}>
          <p className={styles.lead}>
            Three people with recent garage experience completed a remote,
            moderated think-aloud test.
          </p>
          <p>
            All key tasks were completed. Usability was rated “good”; no
            numeric score was reported.
          </p>
        </div>
        <dl className={styles.timeGrid}>
          {taskTimes.map(([task, time]) => (
            <div key={task}>
              <dt>{task}</dt>
              <dd>{time}</dd>
            </div>
          ))}
        </dl>
        <div className={styles.learningChain}>
          <div>
            <span>Observation</span>
            <p>Garages repeat common services.</p>
          </div>
          <div>
            <span>Insight</span>
            <p>Common work should be reusable.</p>
          </div>
          <div>
            <span>Product response</span>
            <p>Popular Services.</p>
          </div>
          <div>
            <span>New flow</span>
            <p>Service → configured repair order.</p>
          </div>
        </div>
        <div className={styles.iterationCopy}>
          <p>
            Popular Services preconfigures pricing, taxes, parts, and labor.
            Other fixes:
          </p>
          <ul>
            <li>Clearer task progress.</li>
            <li>Safer floating create-order action.</li>
            <li>Easier access to help.</li>
          </ul>
        </div>
      </section>

      <section className={`site-shell ${styles.section}`}>
        <SectionHeader eyebrow="04 · Lessons" title="What I carried forward." />
        <div className={styles.lessonGrid}>
          {lessons.map((lesson, index) => (
            <article key={lesson.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{lesson.title}</h3>
              <p>{lesson.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={`site-shell ${styles.closing}`}>
        <div>
          <p className="eyebrow">Original case study</p>
          <h2 className={`display ${styles.closingTitle}`}>
            The full research and design process.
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
