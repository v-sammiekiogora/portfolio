import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send Sammy Mati a message.",
  alternates: {
    canonical: `${site.url}/contact`,
  },
};

export default function ContactPage() {
  return (
    <main id="main">
      <PageHeader
        eyebrow="Contact"
        title="Say hello"
        intro="A workflow worth fixing, a product question, or a thoughtful introduction."
      />
      <section className="site-shell pb-16 sm:pb-24">
        {site.formspreeFormId ? (
          <ContactForm formId={site.formspreeFormId} />
        ) : (
          <p className="max-w-2xl border-l-2 border-accent bg-soft px-5 py-4 text-lg">
            The contact form isn’t live yet. Email me at{" "}
            <a className="text-link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            .
          </p>
        )}
      </section>
    </main>
  );
}
