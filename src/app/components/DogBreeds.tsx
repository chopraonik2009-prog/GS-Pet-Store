"use client";

import Image from "next/image";
import { useState } from "react";

const breeds = [
  { name: "Alaskan Malamute", type: "Companion breed", image: "/images/Alaskan Malamute.jpg" },
  { name: "Beagle", type: "Companion breed", image: "/images/Beagle.jpg" },
  { name: "Black Pug", type: "Toy breed", image: "/images/Black Pug.jpg" },
  { name: "Boxer", type: "Guard dog", image: "/images/Boxer.jpg" },
  { name: "Cane Corso", type: "Guard dog", image: "/images/Cane Corso.jpg" },
  { name: "Cocker Spaniel", type: "Companion breed", image: "/images/Cocker Spaniel.jpg" },
  { name: "Doberman Pinscher", type: "Guard dog", image: "/images/Doberman Pinscher.jpg" },
  { name: "Dogo Argentino", type: "Guard dog", image: "/images/Dogo Argentino.jpg" },
  { name: "English Mastiff", type: "Guard dog", image: "/images/English Matiff.jpg" },
  { name: "French Bulldog", type: "Companion breed", image: "/images/French Bulldog.jpg" },
  { name: "German Shepherd", type: "Guard dog", image: "/images/German Shepherd.png" },
  { name: "Golden Retriever", type: "Companion breed", image: "/images/Golden Retriever.png" },
  { name: "Labrador Retriever", type: "Companion breed", image: "/images/Labrador Retriever.jpg" },
  { name: "Maltese", type: "Toy breed", image: "/images/Maltese.jpg" },
  { name: "Maltipoo", type: "Toy breed", image: "/images/Maltipoo.jpg" },
  { name: "Neapolitan Mastiff", type: "Guard dog", image: "/images/Neapolitan Matiff.jpg" },
  { name: "Poodle", type: "Companion breed", image: "/images/poodle.jpg" },
  { name: "Pug", type: "Toy breed", image: "/images/Pug.jpg" },
  { name: "Rottweiler", type: "Guard dog", image: "/images/Rottweiler.jpg" },
  { name: "Shih Tzu", type: "Toy breed", image: "/images/Shih Tzu.jpg" },
  { name: "Siberian Husky", type: "Companion breed", image: "/images/Siberian Husky.jpg" },
  { name: "Tibetan Mastiff", type: "Guard dog", image: "/images/Tibetan Mastiff.jpg" },
  { name: "Toy Pomeranian", type: "Toy breed", image: "/images/Toy Pomeranian.jpg" },
] as const;

const imagePositions: Partial<Record<(typeof breeds)[number]["name"], string>> = {
  "Black Pug": "center 35%",
  Boxer: "center 35%",
  "Cane Corso": "center 35%",
  "English Mastiff": "center 35%",
  "French Bulldog": "center 35%",
  "German Shepherd": "center 35%",
  "Golden Retriever": "center 35%",
  Pug: "center 35%",
  Rottweiler: "center 35%",
};

const filters = ["All breeds", "Toy breeds", "Guard dogs"] as const;
type BreedFilter = (typeof filters)[number];

const whatsappNumber = "917814341311";

export default function DogBreeds() {
  const [activeFilter, setActiveFilter] = useState<BreedFilter>("All breeds");
  const [search, setSearch] = useState("");

  const normalizedSearch = search.trim().toLowerCase();
  const visibleBreeds = breeds.filter((breed) => {
    const matchesFilter =
      activeFilter === "All breeds" ||
      (activeFilter === "Toy breeds" && breed.type === "Toy breed") ||
      (activeFilter === "Guard dogs" && breed.type === "Guard dog");
    return (
      matchesFilter && breed.name.toLowerCase().includes(normalizedSearch)
    );
  });

  return (
    <section className="dog-breed-catalog" id="dog-breeds">
      <div className="dog-breed-heading" data-reveal="up">
        <p className="eyebrow">FIND YOUR NEW BEST FRIEND</p>
        <h2>Explore our breeds</h2>
        <p>Browse our available breed categories and ask us about a puppy.</p>
      </div>
      <div className="breed-toolbar" data-reveal="left">
        <div
          className="breed-filters"
          role="group"
          aria-label="Filter dog breeds"
        >
          {filters.map((filter) => (
            <button
              aria-pressed={activeFilter === filter}
              className={
                activeFilter === filter
                  ? "breed-filter is-active"
                  : "breed-filter"
              }
              key={filter}
              onClick={() => setActiveFilter(filter)}
              type="button"
            >
              {filter}
            </button>
          ))}
        </div>
        <label className="breed-search">
          <input
            aria-label="Search dog breeds"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search breeds"
            type="search"
            value={search}
          />
          <span aria-hidden="true">⌕</span>
        </label>
      </div>
      <p className="breed-result-count" aria-live="polite">
        {visibleBreeds.length}{" "}
        {visibleBreeds.length === 1 ? "breed" : "breeds"}
      </p>
      {visibleBreeds.length > 0 ? (
        <div className="breed-grid">
          {visibleBreeds.map((breed, index) => {
            const message = `Hello, I am interested in the ${breed.name} breed. Please share more details.`;
            const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

            return (
              <article
                className="breed-card"
                data-reveal={index % 2 === 0 ? "left" : "right"}
                key={breed.name}
                style={{ transitionDelay: `${(index % 4) * 70}ms` }}
              >
                <div className="breed-photo">
                  <div className="breed-photo-inner">
                    <Image
                      src={breed.image}
                      alt={`${breed.name} puppy`}
                      fill
                      sizes="(max-width: 760px) 50vw, (max-width: 980px) 33vw, 25vw"
                      style={{
                        objectPosition: imagePositions[breed.name] ?? "center",
                      }}
                    />
                  </div>
                </div>
                <div className="breed-card-copy">
                  <p className="breed-type">{breed.type}</p>
                  <h3>{breed.name}</h3>
                  <a
                    className="breed-whatsapp"
                    href={whatsappHref}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    WhatsApp inquiry <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <p className="breed-empty-state">
          No breeds match your search. Try another name or category.
        </p>
      )}
    </section>
  );
}
