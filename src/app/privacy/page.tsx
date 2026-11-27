import type { Metadata } from "next";
import { PageHero } from "@/components/sections/Shared";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.legalName} collects, uses and protects your personal information.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy" highlight="Policy" text="Last updated: November 2026" />
      <section className="container-x py-8">
        <div className="glass prose-exo mx-auto max-w-3xl rounded-[28px] p-7 sm:p-12">
          <p>
            This Privacy Policy explains how {site.legalName} (&quot;EXO&quot;, &quot;we&quot;, &quot;us&quot;) collects, uses and protects
            information when you visit {site.url} or contact us. <strong>This template should be reviewed by a qualified legal advisor before publication.</strong>
          </p>
          <h2>1. Information we collect</h2>
          <ul>
            <li>Information you provide through forms: name, email, phone, company, project details, uploaded files and job applications (including CVs).</li>
            <li>Messages you send to our AI assistant.</li>
            <li>Basic usage data collected through privacy-friendly analytics (pages viewed, device type, approximate country). We do not use advertising cookies.</li>
          </ul>
          <h2>2. How we use your information</h2>
          <ul>
            <li>To respond to inquiries, prepare quotes and schedule meetings.</li>
            <li>To assess job and internship applications.</li>
            <li>To send newsletters you subscribed to (you can unsubscribe at any time).</li>
            <li>To improve our website, services and AI assistant.</li>
          </ul>
          <h2>3. AI assistant</h2>
          <p>
            Our chatbot uses third-party AI providers to generate responses. Please do not share sensitive personal data in the chat. Conversations
            in which you share contact details may be stored so our team can follow up.
          </p>
          <h2>4. Sharing</h2>
          <p>
            We do not sell your data. We share information only with trusted service providers (hosting, database, email and AI providers) who
            process it on our behalf, or when required by law.
          </p>
          <h2>5. Data retention & security</h2>
          <p>
            We keep personal data only as long as needed for the purposes above and apply appropriate technical and organisational security
            measures, including encryption in transit and restricted access.
          </p>
          <h2>6. Your rights</h2>
          <p>
            Depending on your location (including the UK, EU, UAE, Australia and US states), you may have rights to access, correct, delete or
            restrict use of your data. Contact us at <a href={`mailto:${site.emails.info}`}>{site.emails.info}</a> to make a request.
          </p>
          <h2>7. Contact</h2>
          <p>
            {site.legalName} · {site.address ?? site.hq} · <a href={`mailto:${site.emails.info}`}>{site.emails.info}</a>
          </p>
        </div>
      </section>
    </>
  );
}
