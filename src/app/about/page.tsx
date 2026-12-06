import { SiteFooter, SiteHeader } from "../components/SiteShell";

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="legal-page">
        <article className="legal-page-card">
          <header className="legal-page-heading" data-reveal="up">
            <p className="eyebrow">A LITTLE MORE ABOUT US</p>
            <h1>About GS Pet Store</h1>
            <p className="legal-page-intro">
              GS Pet Store brings together puppies, kittens, pet food and
              accessories for pets and their people in Zirakpur, near
              Chandigarh.
            </p>
          </header>
          <section className="legal-section" data-reveal="left">
            <h2>Care for pets and their people</h2>
            <p>
              Led by owner Krishan Kumar, GS Pet Store has more than 15 years
              of experience and its own kennel farm. We help visitors explore
              dogs, kittens, food and everyday accessories, and welcome
              questions about current availability and individual pet details.
            </p>
          </section>
          <section className="legal-section" data-reveal="right">
            <h2>Visit us in Zirakpur</h2>
            <p>
              Find us at Shop No. 25, AKS Colony, near Punjab and Sind Bank,
              Patiala Road, Zirakpur, District Mohali, Punjab, PIN 140603,
              India.
            </p>
            <p>
              Call <a href="tel:+917814341311">+91 78143 41311</a> or email{" "}
              <a href="mailto:gspetstore000@gmail.com">
                gspetstore000@gmail.com
              </a>{" "}
              to get in touch.
            </p>
          </section>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
