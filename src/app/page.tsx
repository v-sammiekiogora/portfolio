import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { site } from "@/data/site";
import { workItems } from "@/data/work";

export const metadata: Metadata = {
  alternates: {
    canonical: `${site.url}/`,
  },
};

const selectedWork = workItems.filter(
  (item) => item.slug === "creator-commerce",
);

export default function Home() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    email: `mailto:${site.email}`,
    homeLocation: {
      "@type": "Place",
      name: site.location,
    },
    sameAs: [site.linkedin, site.github],
    knowsAbout: [
      "Product management",
      "Developer experiences",
      "Data",
      "Artificial intelligence",
      "User experience",
    ],
  };

  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Hero />

      <section className="site-shell section-rule compact-section">
        <div className="compact-intro">
          <div>
            <p className="eyebrow">In brief</p>
            <h2 className="display compact-title">
              From workflow to working solution.
            </h2>
          </div>
          <p className="compact-copy">
            Every project starts with the people doing the work.
          </p>
        </div>
        <dl className="fact-strip">
          <div>
            <dt>10+</dt>
            <dd>years in product and technology</dd>
          </div>
          <div>
            <dt>Now</dt>
            <dd>GitHub Learn</dd>
          </div>
          <div>
            <dt>Range</dt>
            <dd>software, QA, product, data, AI</dd>
          </div>
        </dl>
      </section>

      <section className="site-shell section-rule compact-section">
        <div className="compact-heading">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="display compact-title">Proof, not promises.</h2>
          </div>
          <Link className="text-link compact-link" href="/work">
            View all work →
          </Link>
        </div>
        <div className="work-list">
          {selectedWork.map((item, index) => (
            <article className="work-list-item" key={item.slug}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <p className="eyebrow">{item.eyebrow}</p>
                <h3>
                  <Link href={`/work/${item.slug}`}>{item.title}</Link>
                </h3>
              </div>
              <p>{item.summary}</p>
              <Link
                className="work-list-arrow"
                href={`/work/${item.slug}`}
                aria-label={`View ${item.title}`}
              >
                →
              </Link>
            </article>
          ))}
          <article className="work-list-item">
            <span>02</span>
            <div>
              <p className="eyebrow">Product · Africa</p>
              <h3>
                <Link href="/work/autobuddy">AutoBuddy</Link>
              </h3>
            </div>
            <p>
              Field discovery with garages, shaped into a tested product
              concept.
            </p>
            <Link
              className="work-list-arrow"
              href="/work/autobuddy"
              aria-label="View the AutoBuddy case study"
            >
              →
            </Link>
          </article>
        </div>
      </section>

      <section className="site-shell section-rule compact-section compact-close">
        <div>
          <p className="eyebrow">How I work</p>
          <h2 className="display compact-title">Listen. Scope. Build. Test.</h2>
          <Link className="text-link compact-link" href="/about">
            More about me →
          </Link>
        </div>
        <div>
          <p className="eyebrow">Right now</p>
          <h2 className="display compact-title">GitHub Learn.</h2>
          <p className="compact-copy">
            GitHub’s learning platform for all its products, from Actions and security to Copilot.
          </p>
          <Link className="text-link compact-link" href="/now">
            What I’m up to →
          </Link>
        </div>
      </section>
    </main>
  );
}
