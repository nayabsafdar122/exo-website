import type { Metadata } from "next";
import { PageHero } from "@/components/sections/Shared";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and conditions for using the ${site.name} website.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms &" highlight="Conditions" text="Last updated: November 2026" />
      <section className="container-x py-8">
        <div className="glass prose-exo mx-auto max-w-3xl rounded-[28px] p-7 sm:p-12">
          <p>
            These terms govern your use of the website operated by {site.legalName}. By using this website you agree to them.{" "}
            <strong>This template should be reviewed by a qualified legal advisor before publication.</strong>
          </p>
          <h2>1. Use of the website</h2>
          <p>You may use this website for lawful purposes only. You must not attempt to disrupt, damage or gain unauthorised access to it.</p>
          <h2>2. Information & quotes</h2>
          <p>
            Content on this website is provided for general information. Quotes, timelines and estimates are not binding until confirmed in a
            written agreement signed by both parties.
          </p>
          <h2>3. AI assistant</h2>
          <p>
            Responses from our AI assistant are generated automatically and may contain errors. They do not constitute an offer, contract or
            professional advice.
          </p>
          <h2>4. Intellectual property</h2>
          <p>
            All content, branding, logos and designs on this website belong to {site.legalName} unless stated otherwise. Client work is shown only
            with permission.
          </p>
          <h2>5. Third-party links</h2>
          <p>We are not responsible for the content or practices of external websites linked from this site.</p>
          <h2>6. Limitation of liability</h2>
          <p>To the extent permitted by law, we are not liable for any indirect or consequential loss arising from use of this website.</p>
          <h2>7. Governing law</h2>
          <p>These terms are governed by the laws of Pakistan, unless otherwise agreed in a client contract.</p>
          <h2>8. Contact</h2>
          <p>
            Questions? Email <a href={`mailto:${site.emails.info}`}>{site.emails.info}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
