import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../components/SiteShell";

export const metadata: Metadata = {
  title: "Privacy Policy | GS Pet Store",
  description:
    "Learn how GS Pet Store handles information shared through website and store enquiries.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <SiteHeader />
      <main className="legal-page">
        <article className="legal-page-card">
          <header className="legal-page-heading" data-reveal="up">
            <p className="eyebrow">YOUR INFORMATION, TREATED WITH CARE</p>
            <h1>Privacy Policy</h1>
            <p className="legal-page-intro">
              This policy explains how GS Pet Store may use information you
              share when browsing our website, contacting us, or visiting our
              store.
            </p>
            <p className="legal-page-updated">Last updated: December 5, 2026</p>
          </header>

          <section className="legal-section" data-reveal="left">
            <h2>1. Information you share</h2>
            <p>
              When you call, email, message us, or visit the store, you may
              choose to provide details such as your name, phone number, email
              address, enquiry, pet or product preferences, and purchase
              information. Our website hosting service may also process basic
              technical information needed to deliver and protect the site.
            </p>
          </section>

          <section className="legal-section" data-reveal="right">
            <h2>2. How we use information</h2>
            <p>We use information to:</p>
            <ul>
              <li>respond to questions and share availability or product details;</li>
              <li>coordinate store visits and purchase-related communication;</li>
              <li>maintain appropriate business records and meet legal duties;</li>
              <li>operate, maintain, and help protect our website and services.</li>
            </ul>
          </section>

          <section className="legal-section" data-reveal="left">
            <h2>3. When information is shared</h2>
            <p>
              We do not sell personal information. We may share information
              with service providers when needed to operate our website or
              respond to you, or when required by law. If you choose to use
              WhatsApp, Meta/WhatsApp handles information under its own
              policies. The map on our Contact page is provided by Google Maps,
              which may process technical information when the map loads.
            </p>
          </section>

          <section className="legal-section" data-reveal="right">
            <h2>4. Online payments and external services</h2>
            <p>
              This website does not currently offer online checkout or ask you
              to enter payment-card details. Do not send card details through
              email or messaging. External services linked from our site,
              including maps and messaging services, are governed by their own
              privacy notices.
            </p>
          </section>

          <section className="legal-section" data-reveal="left">
            <h2>5. Retention and security</h2>
            <p>
              We keep enquiry and business information for as long as reasonably
              needed to respond, manage a purchase, maintain required records,
              or meet legal obligations. We take reasonable steps to protect
              information, but no internet transmission or storage method can
              be guaranteed completely secure.
            </p>
          </section>

          <section className="legal-section" data-reveal="right">
            <h2>6. Your choices and questions</h2>
            <p>
              You may contact us to ask about, correct, or request deletion of
              information you have shared. We may need to retain some records
              where required for legal or business purposes. Email{" "}
              <a href="mailto:gspetstore000@gmail.com">
                gspetstore000@gmail.com
              </a>{" "}
              or call +91 78143 41311.
            </p>
          </section>

          <section className="legal-section" data-reveal="left">
            <h2>7. Changes to this policy</h2>
            <p>
              We may update this policy when our practices or services change.
              The latest version will be posted on this page with its updated
              date.
            </p>
          </section>

          <p className="legal-note" data-reveal="up">
            This policy is a general starting point and should be checked
            against the store&apos;s actual data practices and applicable local
            privacy requirements before publication.
          </p>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
