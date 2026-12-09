export type WorkSection = {
  id:
    | "context"
    | "problem"
    | "role"
    | "approach"
    | "decisions"
    | "collaboration"
    | "change"
    | "results"
    | "lessons";
  title: string;
  body?: string[];
  items?: string[];
  placeholder?: string;
};

export type WorkItem = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  status:
    | "Case study in progress"
    | "Story in progress"
    | "Published case study";
  themes: string[];
  featured: boolean;
  sections: WorkSection[];
};

export const workItems: WorkItem[] = [
  {
    slug: "creator-commerce",
    title: "Wowzi",
    eyebrow: "Lead Product Management · Creator commerce",
    summary:
      "Creator and brand workflows turned into product, delivered with engineers.",
    status: "Published case study",
    themes: [
      "Product strategy",
      "User research",
      "Design systems",
      "Team leadership",
      "Cross-functional delivery",
    ],
    featured: true,
    sections: [],
  },
  {
    slug: "b2b-saas-product-work",
    title: "B2B / SaaS Product Work",
    eyebrow: "Product · Technology platforms",
    summary:
      "Platform product work, to be written up with evidence.",
    status: "Story in progress",
    themes: ["Projects to confirm", "Timeline to add", "Evidence to add"],
    featured: true,
    sections: [],
  },
  {
    slug: "career-product-journey",
    title: "Career / Product Journey",
    eyebrow: "Software · QA · Product · Data · AI",
    summary:
      "How software, QA, product, data, and AI shaped one practice.",
    status: "Story in progress",
    themes: ["Dates to add", "Roles to confirm", "Transitions to document"],
    featured: true,
    sections: [],
  },
];

export function getWorkItem(slug: string) {
  return workItems.find((item) => item.slug === slug);
}
