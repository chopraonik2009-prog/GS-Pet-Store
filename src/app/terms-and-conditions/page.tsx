import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../components/SiteShell";

export const metadata: Metadata = {
  title: "Terms & Conditions | GS Pet Store",
  description:
    "Read the terms for GS Pet Store website enquiries, pet purchases, and products.",
};

export default function TermsAndConditionsPage() {
  return (
    <>
      <SiteHeader />
      <main className="legal-page">
        <article className="legal-page-card">
          <header className="legal-page-heading" data-reveal="up">
            <p className="eyebrow">GS PET STORE POLICIES</p>
            <h1>Terms &amp; Conditions</h1>
            <p className="legal-page-intro">
              These terms cover use of this website and enquiries or purchases
              made with GS Pet Store. Please confirm pet-specific details with
              our team before making a decision.
            </p>
            <p className="legal-page-updated">Last updated: December 5, 2026</p>
          </header>

          <section className="legal-section" data-reveal="left">
            <h2>1. Store information</h2>
            <p>
              GS Pet Store is located at Shop No. 25, AKS Colony, near Punjab
              and Sind Bank, Patiala Road, Zirakpur, District Mohali, Punjab,
              PIN code 140603, India (near Chandigarh). Contact us at{" "}
              <a href="mailto:gspetstore000@gmail.com">
                gspetstore000@gmail.com
              </a>{" "}
              or +91 78143 41311.
            </p>
          </section>

          <section className="legal-section" data-reveal="right">
            <h2>2. Pets, information, and availability</h2>
            <p>
              Pet availability, pricing, descriptions, and images may change.
              Before purchase, please confirm the specific pet, its available
              records, price, and any agreed arrangements directly with us.
              Website descriptions and photographs are general information and
              should not replace questions about an individual pet.
            </p>
          </section>

          <section className="legal-section" data-reveal="left">
            <h2>3. Health and vaccinations</h2>
            <p>
              GS Pet Store does not administer vaccinations. Do not assume a
              dog or other pet has been vaccinated unless we provide records
              for that specific pet and confirm them with you. Please review
              available records and arrange appropriate vaccination and
              veterinary care with a licensed veterinarian. We do not provide
              veterinary advice. Nothing in these terms removes a right or
              responsibility that cannot legally be excluded.
            </p>
          </section>

          <section className="legal-section" data-reveal="right">
            <h2>4. Products and responsible use</h2>
            <p>
              Read product labels and follow the manufacturer&apos;s directions.
              Check that a product is suitable for your pet, and ask a
              veterinarian for advice about health, diet, or other individual
              needs.
            </p>
          </section>

          <section className="legal-section" data-reveal="left">
            <h2>5. Refunds and replacements</h2>
            <p>
              We do not offer cash refunds. Requests for a replacement or
              exchange may be considered case-by-case and are not automatic.
              Please contact us promptly with your proof of purchase and
              relevant details. Any decision remains subject to applicable
              law, including rights that cannot be limited by these terms.
            </p>
          </section>

          <section className="legal-section" data-reveal="right">
            <h2>6. Website and third-party services</h2>
            <p>
              Website content is provided for general information and may be
              updated. Links to services such as WhatsApp or Google Maps are
              provided for convenience; those services have their own terms
              and privacy practices.
            </p>
          </section>

          <p className="legal-note" data-reveal="up">
            This page is a general policy summary, not legal or veterinary
            advice. Please contact us to confirm current terms, and have these
            policies reviewed by a qualified local professional.
          </p>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
