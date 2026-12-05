"use client";

import Image from "next/image";
import { useState } from "react";

const whatsappNumber = "917814341311";

type KittenCategory = "All cats" | "Short coat" | "Long coat";

const categories: KittenCategory[] = ["All cats", "Short coat", "Long coat"];

const kittens = [
  {
    name: "Ginger Tabby",
    category: "Short coat",
    image: "/images/Generate_little_cat_background_12180b0b.png",
    alt: "A ginger kitten sitting in a flower meadow",
    note: "THE LITTLE EXPLORER",
    description:
      "Bright-eyed, playful and always ready to turn a quiet moment into an adventure.",
    inquiry: "ginger tabby kittens",
    cta: "Ask about kittens",
    objectPosition: "center 40%",
  },
  {
    name: "Bengal",
    category: "Short coat",
    image: "/images/Bengal Cat.jpg",
    alt: "Bengal cat with a richly patterned coat",
    note: "THE SPOTTED BEAUTY",
    description:
      "Known for a striking patterned coat, an inquisitive nature and plenty of energy.",
    inquiry: "Bengal kittens",
    cta: "Ask about this breed",
    objectPosition: "center 38%",
  },
  {
    name: "Bombay",
    category: "Short coat",
    image: "/images/Bombay Cat.jpg",
    alt: "Black Bombay cat",
    note: "THE MINIATURE PANTHER",
    description:
      "A sleek, glossy-coated cat with a confident look and an affectionate side.",
    inquiry: "Bombay kittens",
    cta: "Ask about this breed",
    objectPosition: "center 40%",
  },
  {
    name: "British Shorthair",
    category: "Short coat",
    image: "/images/British Shorthair.jpg",
    alt: "British Shorthair cat with a plush coat",
    note: "THE PLUSH COMPANION",
    description:
      "Recognisable for a plush coat and round features, with a calm, easygoing presence.",
    inquiry: "British Shorthair kittens",
    cta: "Ask about this breed",
    objectPosition: "center 38%",
  },
  {
    name: "Himalayan",
    category: "Long coat",
    image: "/images/Himalayan Cat.jpg",
    alt: "Himalayan cat with a long coat and blue eyes",
    note: "THE GENTLE SOUL",
    description:
      "A long-haired, blue-eyed beauty known for a gentle and affectionate nature.",
    inquiry: "Himalayan kittens",
    cta: "Ask about this breed",
    objectPosition: "center 38%",
  },
  {
    name: "Maine Coon",
    category: "Long coat",
    image: "/images/Maine Coon.jpg",
    alt: "Maine Coon cat with a thick coat and ear tufts",
    note: "THE MAJESTIC ONE",
    description:
      "A sociable, long-haired cat with a striking silhouette and a big presence.",
    inquiry: "Maine Coon kittens",
    cta: "Ask about this breed",
    objectPosition: "center 38%",
  },
  {
    name: "Persian",
    category: "Long coat",
    image: "/images/Persian cat.jpg",
    alt: "Persian cat with a long, soft coat",
    note: "THE TIMELESS CLASSIC",
    description:
      "A graceful long-haired companion with a relaxed pace and a lovely coat.",
    inquiry: "Persian kittens",
    cta: "Ask about this breed",
    objectPosition: "center 38%",
  },
  {
    name: "Ragdoll",
    category: "Long coat",
    image: "/images/Ragdoll.jpg",
    alt: "Ragdoll cat with a soft coat and blue eyes",
    note: "THE SOFT-HEARTED",
    description:
      "Often admired for a soft coat, blue eyes and a people-loving temperament.",
    inquiry: "Ragdoll kittens",
    cta: "Ask about this breed",
    objectPosition: "center 40%",
  },
  {
    name: "Russian Blue",
    category: "Short coat",
    image: "/images/Russian blue cat.jpg",
    alt: "Russian Blue cat with a silver-blue coat",
    note: "THE SILVER ELEGANCE",
    description:
      "An elegant cat with a blue-grey coat, bright eyes and a thoughtful nature.",
    inquiry: "Russian Blue kittens",
    cta: "Ask about this breed",
    objectPosition: "center 38%",
  },
  {
    name: "Scottish Fold",
    category: "Short coat",
    image: "/images/Scottish fold.jpg",
    alt: "Scottish Fold cat with a rounded face",
    note: "THE CURIOUS CHARMER",
    description:
      "Loved for a rounded look and a curious, gentle personality.",
    inquiry: "Scottish Fold kittens",
    cta: "Ask about this breed",
    objectPosition: "center 38%",
  },
  {
    name: "Siamese",
    category: "Short coat",
    image: "/images/Siamese Cat.png",
    alt: "Siamese cat with blue eyes and a light coat",
    note: "THE SOCIAL STAR",
    description:
      "A distinctive, social cat known for vivid blue eyes and a chatty nature.",
    inquiry: "Siamese kittens",
    cta: "Ask about this breed",
    objectPosition: "center 38%",
  },
  {
    name: "American Shorthair",
    category: "Short coat",
    image: "/images/American Shorthair.jpg",
    alt: "Silver tabby American Shorthair cat",
    note: "THE EVERYDAY ICON",
    description:
      "A confident, easygoing companion with a short coat in many colours and patterns.",
    inquiry: "American Shorthair kittens",
    cta: "Ask about this breed",
    objectPosition: "center 38%",
  },
];

export default function KittensShowcase() {
  const [activeCategory, setActiveCategory] =
    useState<KittenCategory>("All cats");
  const [searchQuery, setSearchQuery] = useState("");
  const normalizedSearch = searchQuery.trim().toLowerCase();
  const filteredKittens = kittens.filter((kitten) => {
    const matchesCategory =
      activeCategory === "All cats" || kitten.category === activeCategory;
    const matchesSearch =
      !normalizedSearch ||
      `${kitten.name} ${kitten.note} ${kitten.description}`
        .toLowerCase()
        .includes(normalizedSearch);

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="kitten-showcase" id="kitten-breeds">
      <header className="kitten-showcase-heading" data-reveal="up">
        <p className="eyebrow">THE LITTLE ROYALS</p>
        <h1>A softer kind of royalty.</h1>
        <p>
          Meet beloved cat breeds, each with a personality all their own.
          Explore the portraits, then ask our team about kittens and their care.
        </p>
      </header>
      <div className="kitten-showcase-toolbar" data-reveal="right">
        <div
          className="kitten-category-filters"
          role="group"
          aria-label="Filter cats by coat length"
        >
          {categories.map((category) => (
            <button
              className={
                activeCategory === category
                  ? "kitten-category-filter is-active"
                  : "kitten-category-filter"
              }
              type="button"
              key={category}
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <label className="kitten-breed-search">
          <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 4.2 4.2" />
          </svg>
          <input
            type="search"
            aria-label="Search cat breeds"
            placeholder="Search cat breeds..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />
        </label>
      </div>
      <p className="kitten-result-count" aria-live="polite">
        Showing {filteredKittens.length}{" "}
        {filteredKittens.length === 1 ? "portrait" : "portraits"}
      </p>
      {filteredKittens.length > 0 ? (
        <div className="kitten-showcase-grid">
          {filteredKittens.map((kitten, index) => {
            const message = `Hi! I'd love to know more about ${kitten.inquiry}.`;
            const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
              message,
            )}`;

            return (
              <article
                className="kitten-showcase-card"
                data-reveal={index % 2 === 0 ? "left" : "right"}
                key={kitten.name}
                style={{ transitionDelay: `${(index % 4) * 70}ms` }}
              >
                <div className="kitten-photo-frame">
                  <div className="kitten-photo">
                    <Image
                      src={kitten.image}
                      alt={kitten.alt}
                      fill
                      sizes="(max-width: 560px) 44vw, (max-width: 900px) 30vw, 22vw"
                      style={{ objectPosition: kitten.objectPosition }}
                    />
                  </div>
                  <span className="kitten-photo-number" aria-hidden="true">
                    {String(kittens.indexOf(kitten) + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="kitten-showcase-copy">
                  <p className="kitten-showcase-note">{kitten.note}</p>
                  <h2>{kitten.name}</h2>
                  <p className="kitten-showcase-description">
                    {kitten.description}
                  </p>
                  <a
                    className="kitten-showcase-link"
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {kitten.cta} <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="kitten-showcase-empty" role="status">
          <p>No cats match your search. Try another name or clear the filters.</p>
          <button
            className="kitten-empty-reset"
            type="button"
            onClick={() => {
              setActiveCategory("All cats");
              setSearchQuery("");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
      <p className="kitten-showcase-footnote">
        Breed portraits may show adult cats. Contact us for current kitten
        availability and care details.
      </p>
    </section>
  );
}
