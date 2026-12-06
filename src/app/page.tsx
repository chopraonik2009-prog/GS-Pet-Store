import Image from "next/image";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "./components/SiteShell";
import { Testimonials } from "./components/Testimonials";

export const metadata = {
  alternates: {
    canonical: "https://gspetstore.com/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "LocalBusiness", "PetStore"],
      "@id": "https://gspetstore.com/#organization",
      name: "GS Pet Store",
      url: "https://gspetstore.com/",
      telephone: "+91 78143 41311",
      email: "gspetstore000@gmail.com",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Shop No. 25, AKS Colony, near Punjab and Sind Bank, Patiala Road",
        addressLocality: "Zirakpur",
        addressRegion: "Punjab",
        postalCode: "140603",
        addressCountry: "IN",
      },
      sameAs: ["https://www.instagram.com/gspetstore_/"],
    },
    {
      "@type": "WebSite",
      "@id": "https://gspetstore.com/#website",
      url: "https://gspetstore.com/",
      name: "GS Pet Store",
      publisher: { "@id": "https://gspetstore.com/#organization" },
    },
    {
      "@type": "WebPage",
      "@id": "https://gspetstore.com/#webpage",
      url: "https://gspetstore.com/",
      name: "GS Pet Store & Kennel Chandigarh",
      isPartOf: { "@id": "https://gspetstore.com/#website" },
      about: { "@id": "https://gspetstore.com/#organization" },
    },
  ],
};

const categories = [
  {
    title: "Dogs",
    cta: "Explore Dog",
    description: "Good dogs. Great taste.",
    href: "/dogs",
    image: "/images/Maltipoo_puppy_with_background_b64abaeb.png",
    imagePosition: "center",
    number: "01",
  },
  {
    title: "Kittens",
    cta: "Explore Kittens",
    description: "Their world. Their rules.",
    href: "/kittens",
    image: "/images/Generate_little_cat_background_12180b0b.png",
    imagePosition: "center",
    number: "02",
  },
  {
    title: "Pet food",
    cta: "Explore Pet Food",
    description: "A little nourishment, a lot of love.",
    href: "/pet-food",
    image: "/images/dogg-food-new.jpg",
    imagePosition: "center",
    number: "03",
  },
  {
    title: "Accessories",
    cta: "Explore Accessories",
    description: "Everyday things, made special.",
    href: "/accessories",
    image: "/images/dog-cat-accessories-new.jpg",
    imagePosition: "center",
    number: "04",
  },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteHeader />
      <main>
        <section className="hero">
          <div className="hero-copy" data-reveal="left">
            <p className="eyebrow">GS PET STORE · CHANDIGARH</p>
            <h1>
              For their
              <br />
              <em>very best life.</em>
            </h1>
            <p className="hero-description">
              Explore puppies, kittens, quality pet food and accessories at GS
              Pet Store in Chandigarh, backed by 15 years of experience.
            </p>
            <div className="hero-actions">
              <Link
                className="button button-primary hero-button"
                href="#explore"
              >
                Explore our store <span aria-hidden="true">↗</span>
              </Link>
              <Link className="button hero-button-secondary" href="/dogs">
                Meet our puppies <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <p className="hero-note">
              <strong>15 years</strong> of pet care
              <span aria-hidden="true">·</span>
              Chandigarh, Punjab
            </p>
          </div>
          <div className="hero-visual" data-reveal="right">
            <div className="hero-photo">
              <Image
                src="/images/hero1.png"
                alt="A white cat cuddles a fluffy puppy outdoors"
                fill
                priority
                sizes="(max-width: 760px) 100vw, 52vw"
                className="hero-image"
              />
            </div>
            <span className="image-note">
              Puppies <span aria-hidden="true">·</span> Kittens{" "}
              <span aria-hidden="true">·</span> Pet essentials
            </span>
          </div>
        </section>

        <section className="explore-section" id="explore">
          <div className="section-heading" data-reveal="up">
            <h2>
              Everything for <em>every paw.</em>
            </h2>
          </div>
          <div className="category-grid">
            {categories.map((category, index) => (
              <Link
                className="category-card"
                data-reveal={index % 2 === 0 ? "left" : "right"}
                href={category.href}
                key={category.title}
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <div className="category-image">
                  <div className="category-image-photo">
                    <Image
                      src={category.image}
                      alt=""
                      fill
                      sizes="(max-width: 620px) 100vw, (max-width: 980px) 50vw, 25vw"
                      style={{ objectPosition: category.imagePosition }}
                    />
                  </div>
                  <span className="category-number">{category.number}</span>
                </div>
                <div className="category-copy">
                  <div>
                    <h3>{category.title}</h3>
                    <p>{category.description}</p>
                  </div>
                  <span className="button button-primary category-cta">
                    {category.cta}
                    <span aria-hidden="true">↗</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="story-banner offer-banner">
          <div className="offer-content" data-reveal="left">
            <p className="eyebrow">A LITTLE THANK-YOU FROM GS PET STORE</p>
            <div className="offer-grid">
              <article className="offer-card" data-reveal="up">
                <p>FIRST IN-STORE VISIT</p>
                <h2>
                  Save <em>15%.</em>
                </h2>
              </article>
              <article className="offer-card" data-reveal="scale">
                <p>PRIVATE FEEDBACK</p>
                <h2>
                  Save <em>20%.</em>
                </h2>
                <p className="offer-when">Next in-store visit</p>
              </article>
            </div>
            <p className="offer-terms">
              In-store offers. Ask our team for details.
            </p>
          </div>
          <Link
            className="button button-light"
            data-reveal="right"
            href="/contact"
          >
            Plan your visit <span aria-hidden="true">↗</span>
          </Link>
        </section>

        <section className="why-choose-section">
          <div className="section-heading" data-reveal="left">
            <p className="eyebrow">A LITTLE MORE ABOUT US</p>
            <h2>
              Why Choose <em>GS Pet Store?</em>
            </h2>
          </div>
          <aside
            className="google-rating"
            aria-label="Google five-star rating"
            data-reveal="scale"
          >
            <span className="google-wordmark" aria-label="Google">
              <span>G</span>
              <span>o</span>
              <span>o</span>
              <span>g</span>
              <span>l</span>
              <span>e</span>
            </span>
            <span className="google-score">5.0</span>
            <span className="google-stars" aria-label="5 out of 5 stars">
              ★★★★★
            </span>
            <span className="google-caption">Customer rating</span>
          </aside>
          <div className="why-choose-intro" data-reveal="right">
            <p className="why-post-label">OUR STORY</p>
            <h3>More than 15 years of care for pets and their people.</h3>
            <p>
              Led by owner Krishan Kumar in Chandigarh, GS Pet Store brings
              together pets, food and accessories, with our kennel farm at the
              heart of what we do.
            </p>
            <p className="why-choose-offerings">
              Pets <span aria-hidden="true">·</span> Food{" "}
              <span aria-hidden="true">·</span> Accessories{" "}
              <span aria-hidden="true">·</span> Kennel farm
            </p>
          </div>
        </section>

        <Testimonials />
      </main>
      <SiteFooter />
    </>
  );
}
