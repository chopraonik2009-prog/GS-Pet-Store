import Link from "next/link";
import { SiteFooter, SiteHeader } from "../components/SiteShell";

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="contact-page">
        <p className="eyebrow" data-reveal="left">
          WE’RE ALL EARS (AND A FEW PAWS)
        </p>
        <h1 data-reveal="up">
          Come say <em>hello.</em>
        </h1>
        <p className="contact-intro" data-reveal="right">
          Looking for a new best friend or a little something special? We’d
          love to help you find just the right thing.
        </p>
        <div className="contact-card" data-reveal="scale">
          <div>
            <p className="footer-label">GIVE US A CALL</p>
            <a href="tel:+917814341311">+91 78143 41311</a>
          </div>
          <div>
            <p className="footer-label">EMAIL US</p>
            <a href="mailto:gspetstore000@gmail.com">
              gspetstore000@gmail.com
            </a>
          </div>
          <div>
            <p className="footer-label">COME FIND US</p>
            <p>Zirakpur, Punjab, India</p>
          </div>
          <div>
            <p className="footer-label">EXPLORE THE STORE</p>
            <Link href="/#explore">Find their new favourite</Link>
          </div>
        </div>
        <section
          className="contact-location"
          aria-labelledby="contact-location-title"
        >
          <div className="contact-location-heading" data-reveal="left">
            <div>
              <p className="footer-label">PLAN YOUR VISIT</p>
              <h2 id="contact-location-title">Find us on the map</h2>
            </div>
            <a
              className="contact-directions"
              data-reveal="right"
              href="https://maps.app.goo.gl/cyQeQvBKRqFQ4QNa6"
              target="_blank"
              rel="noreferrer"
            >
              Get directions <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="contact-map" data-reveal="up">
            <iframe
              title="GS Pet Store location on Google Maps"
              src="https://maps.google.com/maps?q=30.6511288%2C76.8133545&z=15&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
        <Link className="button button-primary" href="/#explore">
          Explore our store <span aria-hidden="true">↗</span>
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
