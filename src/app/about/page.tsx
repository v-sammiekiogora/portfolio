import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { expertise, site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Sammy Mati: product practice, ways of working, and life beyond work.",
  alternates: {
    canonical: `${site.url}/about`,
  },
};

const principles = [
  "Listen first",
  "Scope the real problem",
  "Make trade-offs visible",
  "Build, test, learn",
];

export default function AboutPage() {
  return (
    <main id="main">
      <PageHeader
        eyebrow="About"
        title="A person, not a profile"
        intro="I’m Sammy Mati. I figure out how things work, why they don’t, and how to make them better."
      />

      <section className="site-shell section-rule compact-section about-brief">
        <div className="about-story">
          <p>
            Software, QA, product, UX, data, and AI taught me to see both the
            system and the person using it.
          </p>
          <p>
            Today I work on GitHub Learn, GitHub’s learning platform for all
            its products.
          </p>
          <p>
            I’m also drawn to healthcare innovation and to how people learn
            through digital platforms.
          </p>
        </div>
        <dl className="about-facts">
          <div>
            <dt>Experience</dt>
            <dd>10+ years in product and technology</dd>
          </div>
          <div>
            <dt>Interested in</dt>
            <dd>Customer workflows, developer experiences, data, AI</dd>
          </div>
          <div>
            <dt>Outside work</dt>
            <dd>Farming, football, hiking, travel</dd>
          </div>
        </dl>
      </section>

      <section className="site-shell section-rule compact-section about-columns">
        <div>
          <p className="eyebrow">What I bring</p>
          <ul className="about-tags">
            {expertise.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow">How I work</p>
          <ol className="about-principles">
            {principles.map((principle, index) => (
              <li key={principle}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {principle}
              </li>
            ))}
          </ol>
        </div>
      </section>

    </main>
  );
}
