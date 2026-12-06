import Image from "next/image";
import Link from "next/link";

const links = [
  ["Dogs", "/dogs"],
  ["Kittens", "/kittens"],
  ["Pet food", "/pet-food"],
  ["Accessories", "/accessories"],
] as const;

const whatsappHref =
  "https://wa.me/917814341311?text=Hello%20GS%20Pet%20Store!%20I%27d%20like%20to%20know%20more%20about%20your%20pets%20and%20products.";

export function SiteHeader() {
  return (
    <>
      <div className="announcement">
        A little luxury. A lot of love. <span aria-hidden="true">·</span>{" "}
        Thoughtfully chosen for happy pets
      </div>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="GS Pet Store home">
          <Image
            src="/images/gs-pet-store-logo.png"
            alt="GS Pet Store — pets food and accessories"
            width={180}
            height={180}
            priority
          />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/">Home</Link>
          {links.map(([label, href]) => (
            <Link href={href} key={href}>
              {label}
            </Link>
          ))}
          <Link href="/about">About Us</Link>
          <Link href="/contact">Contact Us</Link>
        </nav>
        <div className="header-actions">
          <details className="mobile-menu">
            <summary aria-label="Open navigation menu">
              <span className="menu-icon" aria-hidden="true">
                <span />
              </span>
            </summary>
            <nav className="mobile-menu-panel" aria-label="Store navigation">
              <Link href="/">Home</Link>
              {links.map(([label, href]) => (
                <Link href={href} key={href}>
                  {label}
                </Link>
              ))}
              <Link href="/contact">Contact Us</Link>
            </nav>
          </details>
          <a
            className="whatsapp-link"
            href={whatsappHref}
            rel="noopener noreferrer"
            target="_blank"
            aria-label="Chat with GS Pet Store on WhatsApp"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              focusable="false"
            >
              <path d="M20.5 11.5a8.5 8.5 0 0 1-12.7 7.4L3.2 20l1.2-4.5a8.5 8.5 0 1 1 16.1-4Z" />
              <path d="M8.1 7.7c.2-.3.4-.3.6-.3h.4c.2 0 .4.1.5.4l.7 1.6c.1.2.1.3-.1.5l-.5.6c-.2.2-.2.3 0 .5.3.6.9 1.1 1.5 1.5.2.2.3.2.5 0l.6-.6c.2-.2.3-.2.5-.1l1.6.7c.2.1.3.2.3.4 0 .2-.2.9-.5 1.1-.4.4-.9.5-1.4.4-.6-.1-1.4-.4-2.3-.9-1.1-.6-1.9-1.4-2.5-2.2-.6-.8-.9-1.5-1-2.1-.1-.6 0-1 .4-1.4.3-.3.5-.3.7-.3Z" />
            </svg>
          </a>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-frame">
        <div className="footer-main">
          <div className="footer-brand" data-reveal="left">
            <Link
              className="footer-logo"
              href="/"
              aria-label="GS Pet Store home"
            >
              <Image
                src="/images/gs-pet-store-logo.png"
                alt=""
                width={144}
                height={144}
              />
            </Link>
            <p className="footer-brand-description">
              KCI-registered kennel farm offering premium, healthy dogs and
              cats.
            </p>
            <div className="footer-social-block">
              <p className="footer-label">FOLLOW &amp; CHAT</p>
              <div className="footer-socials">
                <span
                  className="footer-social-icon is-placeholder"
                  role="img"
                  aria-label="Instagram profile link coming soon"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect
                      x="3.5"
                      y="3.5"
                      width="17"
                      height="17"
                      rx="4.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    />
                    <circle cx="17.5" cy="6.8" r="1" fill="currentColor" />
                  </svg>
                </span>
                <span
                  className="footer-social-icon is-placeholder"
                  role="img"
                  aria-label="Facebook profile link coming soon"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.5-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2V10H7.4v3h2.7v8z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                <a
                  className="footer-social-icon"
                  href={whatsappHref}
                  rel="noopener noreferrer"
                  target="_blank"
                  aria-label="Chat with GS Pet Store on WhatsApp"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d="M20.5 11.5a8.5 8.5 0 0 1-12.7 7.4L3.2 20l1.2-4.5a8.5 8.5 0 1 1 16.1-4Z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M8.1 7.7c.2-.3.4-.3.6-.3h.4c.2 0 .4.1.5.4l.7 1.6c.1.2.1.3-.1.5l-.5.6c-.2.2-.2.3 0 .5.3.6.9 1.1 1.5 1.5.2.2.3.2.5 0l.6-.6c.2-.2.3-.2.5-.1l1.6.7c.2.1.3.2.3.4 0 .2-.2.9-.5 1.1-.4.4-.9.5-1.4.4-.6-.1-1.4-.4-2.3-.9-1.1-.6-1.9-1.4-2.5-2.2-.6-.8-.9-1.5-1-2.1-.1-.6 0-1 .4-1.4.3-.3.5-.3.7-.3Z"
                      fill="currentColor"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <nav
            className="footer-links"
            data-reveal="up"
            aria-label="Explore the store"
          >
            <p className="footer-label">EXPLORE</p>
            {links.map(([label, href]) => (
              <Link href={href} key={href}>
                {label}
              </Link>
            ))}
            <Link href="/contact">Contact Us</Link>
          </nav>
          <div className="footer-contact" data-reveal="right">
            <p className="footer-label">VISIT &amp; CONTACT</p>
            <address className="footer-address">
              Shop No. 25, AKS Colony, near Punjab and Sind Bank, Patiala Road,
              Zirakpur, District Mohali, Punjab, PIN code 140603, India (near
              Chandigarh).
            </address>
            <a href="tel:+917814341311">+91 78143 41311</a>
            <a href="mailto:gspetstore000@gmail.com">
              gspetstore000@gmail.com
            </a>
            <a
              className="footer-directions"
              href="https://maps.app.goo.gl/cyQeQvBKRqFQ4QNa6"
              rel="noopener noreferrer"
              target="_blank"
            >
              Get directions <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="footer-bottom" data-reveal="scale">
          <nav className="footer-legal-links" aria-label="Legal information">
            <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
            <Link href="/privacy-policy">Privacy Policy</Link>
          </nav>
          <span>© 2026 GS Pet Store. All paws welcome.</span>
        </div>
      </div>
    </footer>
  );
}
