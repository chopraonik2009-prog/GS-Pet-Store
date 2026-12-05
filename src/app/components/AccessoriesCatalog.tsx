"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Pet = "Dogs" | "Cats";

type Accessory = {
  name: string;
  image: string;
  category: string;
  pets: readonly Pet[];
  description: string;
};

const accessories: readonly Accessory[] = [
  {
    name: "Donut Bed",
    image: "/images/donut bed.jpg",
    category: "Rest & comfort",
    pets: ["Dogs", "Cats"],
    description: "A soft, round bed for curling up and getting comfortable.",
  },
  {
    name: "Dog Shampoo",
    image: "/images/dog shampoo.jpg",
    category: "Grooming",
    pets: ["Dogs"],
    description: "A dog shampoo for bath days and coat care.",
  },
  {
    name: "Rope Tug Toy",
    image: "/images/rope.jpg",
    category: "Toys & chews",
    pets: ["Dogs"],
    description: "A braided rope toy for tugging and interactive play.",
  },
  {
    name: "Rope Toy",
    image: "/images/rope toy.jpg",
    category: "Toys & chews",
    pets: ["Dogs"],
    description: "A colourful rope toy for playtime with your dog.",
  },
  {
    name: "Wooden Cat Brushes",
    image: "/images/Hair comb.jpg",
    category: "Grooming",
    pets: ["Cats"],
    description: "Wooden brushes for a gentle cat grooming routine.",
  },
  {
    name: "Olive Walk Set",
    image: "/images/walkk set.jpg",
    category: "Walk essentials",
    pets: ["Dogs"],
    description: "An olive harness, collar, leash and waste-bag holder set.",
  },
  {
    name: "Dog Bone Toy",
    image: "/images/ex. bone.jpg",
    category: "Toys & chews",
    pets: ["Dogs"],
    description: "A bone-shaped chew toy for play and treat time.",
  },
  {
    name: "Senior Cat Shampoo",
    image: "/images/senior cat.jpg",
    category: "Grooming",
    pets: ["Cats"],
    description: "A shampoo option made for senior cats.",
  },
  {
    name: "Teal Walk Set",
    image: "/images/Walk set.jpg",
    category: "Walk essentials",
    pets: ["Dogs"],
    description: "A bright harness and leash set for walks with your dog.",
  },
  {
    name: "Puppy Shampoo",
    image: "/images/ppy shampoo.jpg",
    category: "Grooming",
    pets: ["Dogs"],
    description: "A puppy shampoo for your little one's bath routine.",
  },
  {
    name: "Dog Grooming Brush",
    image: "/images/ex. comb.jpg",
    category: "Grooming",
    pets: ["Dogs"],
    description: "A brush for everyday coat care and quiet grooming moments.",
  },
  {
    name: "Cat Deshedding Brush",
    image: "/images/Hairb combb.jpg",
    category: "Grooming",
    pets: ["Cats"],
    description: "A cat brush for keeping loose fur under control.",
  },
  {
    name: "Feeding Bowl",
    image: "/images/feeding bowl.jpg",
    category: "Feeding",
    pets: ["Dogs", "Cats"],
    description: "A sturdy bowl for serving everyday meals.",
  },
  {
    name: "Cat Treat Mat",
    image: "/images/cat pet pam.jpg",
    category: "Enrichment",
    pets: ["Cats"],
    description: "A treat mat to make snack time more engaging for cats.",
  },
  {
    name: "Cat Rope Toy",
    image: "/images/cat rope.jpg",
    category: "Toys & chews",
    pets: ["Cats"],
    description: "A colourful braided toy for batting, pouncing and play.",
  },
  {
    name: "Dog Comb",
    image: "/images/dog comb.jpg",
    category: "Grooming",
    pets: ["Dogs"],
    description: "A grooming brush to help remove loose fur from your dog.",
  },
  {
    name: "Long-Hair Cat Shampoo",
    image: "/images/cat long hair.jpg",
    category: "Grooming",
    pets: ["Cats"],
    description: "A shampoo option for long-haired cats.",
  },
  {
    name: "Blue Cat Collar",
    image: "/images/cat collar.jpg",
    category: "Walk essentials",
    pets: ["Cats"],
    description: "A blue collar with a decorative heart-shaped tag.",
  },
  {
    name: "Dog Chew Bone",
    image: "/images/bones for dog.jpg",
    category: "Toys & chews",
    pets: ["Dogs"],
    description: "A classic bone-shaped chew for dogs.",
  },
  {
    name: "Branch Chew Toy",
    image: "/images/bones dog.jpg",
    category: "Toys & chews",
    pets: ["Dogs"],
    description: "A branch-shaped chew toy for dogs.",
  },
];

const filters = [
  "All accessories",
  "For dogs",
  "For cats",
  "Grooming",
  "Play & walks",
] as const;

type AccessoryFilter = (typeof filters)[number];

const whatsappNumber = "917814341311";

export default function AccessoriesCatalog() {
  const [activeFilter, setActiveFilter] =
    useState<AccessoryFilter>("All accessories");
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogOpen = selectedIndex !== null;

  const normalizedSearch = search.trim().toLowerCase();
  const visibleAccessories = accessories.filter((accessory) => {
    const matchesFilter =
      activeFilter === "All accessories" ||
      (activeFilter === "For dogs" && accessory.pets.includes("Dogs")) ||
      (activeFilter === "For cats" && accessory.pets.includes("Cats")) ||
      (activeFilter === "Grooming" && accessory.category === "Grooming") ||
      (activeFilter === "Play & walks" &&
        ["Enrichment", "Feeding", "Rest & comfort", "Toys & chews", "Walk essentials"].includes(
          accessory.category,
        ));
    const searchableText = [
      accessory.name,
      accessory.category,
      accessory.description,
      ...accessory.pets,
    ]
      .join(" ")
      .toLowerCase();

    return matchesFilter && searchableText.includes(normalizedSearch);
  });

  const selectedAccessory =
    selectedIndex === null ? null : accessories[selectedIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedIndex === null && dialog.open) {
      dialog.close();
    } else if (selectedIndex !== null && !dialog.open) {
      dialog.showModal();
    }
  }, [selectedIndex]);

  useEffect(() => {
    if (!dialogOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setSelectedIndex((current) =>
          current === null ? current : (current + 1) % accessories.length,
        );
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setSelectedIndex((current) =>
          current === null
            ? current
            : (current - 1 + accessories.length) % accessories.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [dialogOpen]);

  const openAccessory = (accessory: Accessory) => {
    setSelectedIndex(accessories.indexOf(accessory));
  };

  const selectAccessory = (index: number) => {
    setSelectedIndex((index + accessories.length) % accessories.length);
  };

  return (
    <section className="accessories-catalog" aria-labelledby="accessories-title">
      <header className="accessory-heading" data-reveal="up">
        <p className="eyebrow">THE LITTLE EXTRAS</p>
        <h2 id="accessories-title">Everyday finds for happy paws.</h2>
        <p>
          Browse useful comforts, grooming favourites, toys and walk-time
          essentials for dogs and cats.
        </p>
      </header>

      <div className="accessory-marquee" aria-label="Featured accessories">
        <div className="accessory-marquee-track">
          {[0, 1].map((copy) => (
            <div
              className="accessory-marquee-group"
              aria-hidden={copy === 1}
              key={copy}
            >
              {accessories.map((accessory) => (
                <button
                  aria-label={`View ${accessory.name}`}
                  className="accessory-marquee-item"
                  key={accessory.name}
                  onClick={() => openAccessory(accessory)}
                  tabIndex={copy === 1 ? -1 : undefined}
                  type="button"
                >
                  <Image
                    alt=""
                    fill
                    sizes="170px"
                    src={accessory.image}
                  />
                  <span>{accessory.name}</span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="accessory-toolbar" data-reveal="right">
        <div
          aria-label="Filter accessories"
          className="accessory-filters"
          role="group"
        >
          {filters.map((filter) => (
            <button
              aria-pressed={activeFilter === filter}
              className={
                activeFilter === filter
                  ? "accessory-filter is-active"
                  : "accessory-filter"
              }
              key={filter}
              onClick={() => setActiveFilter(filter)}
              type="button"
            >
              {filter}
            </button>
          ))}
        </div>
        <label className="accessory-search">
          <span className="sr-only">Search accessories</span>
          <input
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search accessories"
            type="search"
            value={search}
          />
          <span aria-hidden="true">⌕</span>
        </label>
      </div>

      <p className="accessory-result-count" aria-live="polite">
        {visibleAccessories.length}{" "}
        {visibleAccessories.length === 1 ? "item" : "items"}
      </p>

      {visibleAccessories.length > 0 ? (
        <div className="accessory-grid">
          {visibleAccessories.map((accessory, index) => (
            <article
              className="accessory-card"
              data-reveal={index % 2 === 0 ? "left" : "right"}
              key={accessory.name}
              style={{ transitionDelay: `${(index % 4) * 70}ms` }}
            >
              <button
                aria-label={`Enlarge ${accessory.name} photo`}
                className="accessory-card-photo"
                onClick={() => openAccessory(accessory)}
                type="button"
              >
                <Image
                  alt=""
                  fill
                  sizes="(max-width: 760px) 50vw, (max-width: 1100px) 33vw, 25vw"
                  src={accessory.image}
                />
                <span aria-hidden="true">View photo ↗</span>
              </button>
              <div className="accessory-card-copy">
                <p className="accessory-card-meta">
                  {accessory.pets.join(" & ")} <span>·</span>{" "}
                  {accessory.category}
                </p>
                <h3>{accessory.name}</h3>
                <p>{accessory.description}</p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="accessory-empty-state">
          <p>No accessories match that search.</p>
          <button
            className="accessory-filter"
            onClick={() => {
              setActiveFilter("All accessories");
              setSearch("");
            }}
            type="button"
          >
            Show all accessories
          </button>
        </div>
      )}

      <dialog
        aria-labelledby="accessory-lightbox-title"
        className="accessory-lightbox"
        onCancel={(event) => {
          event.preventDefault();
          setSelectedIndex(null);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSelectedIndex(null);
        }}
        onClose={() => setSelectedIndex(null)}
        ref={dialogRef}
      >
        {selectedAccessory && selectedIndex !== null && (
          <div className="accessory-lightbox-layout">
            <div className="accessory-lightbox-visual">
              <div className="accessory-lightbox-photo">
                <Image
                  alt={selectedAccessory.name}
                  fill
                  priority
                  sizes="(max-width: 760px) 100vw, 55vw"
                  src={selectedAccessory.image}
                />
              </div>
              <button
                aria-label="Previous accessory"
                className="accessory-lightbox-arrow is-previous"
                onClick={() =>
                  selectAccessory(
                    (selectedIndex - 1 + accessories.length) %
                      accessories.length,
                  )
                }
                type="button"
              >
                ‹
              </button>
              <button
                aria-label="Next accessory"
                className="accessory-lightbox-arrow is-next"
                onClick={() =>
                  selectAccessory((selectedIndex + 1) % accessories.length)
                }
                type="button"
              >
                ›
              </button>
            </div>
            <div className="accessory-lightbox-info">
              <button
                aria-label="Close accessory gallery"
                className="accessory-lightbox-close"
                onClick={() => setSelectedIndex(null)}
                type="button"
                autoFocus
              >
                ×
              </button>
              <p className="eyebrow">
                {selectedAccessory.pets.join(" & ")} ·{" "}
                {selectedAccessory.category}
              </p>
              <h2 id="accessory-lightbox-title">{selectedAccessory.name}</h2>
              <p>{selectedAccessory.description}</p>
              <p className="accessory-lightbox-count">
                {selectedIndex + 1} of {accessories.length} accessories
              </p>
              <div
                aria-label="All accessory photos"
                className="accessory-thumbnails"
              >
                {accessories.map((accessory, index) => (
                  <button
                    aria-label={`Show ${accessory.name}`}
                    aria-pressed={selectedIndex === index}
                    className={
                      selectedIndex === index
                        ? "accessory-thumbnail is-active"
                        : "accessory-thumbnail"
                    }
                    key={accessory.name}
                    onClick={() => selectAccessory(index)}
                    type="button"
                  >
                    <Image
                      alt=""
                      fill
                      sizes="64px"
                      src={accessory.image}
                    />
                  </button>
                ))}
              </div>
              <a
                className="button button-primary accessory-whatsapp"
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                  `Hello, I'm interested in the ${selectedAccessory.name}. Please share more details.`,
                )}`}
                rel="noopener noreferrer"
                target="_blank"
              >
                Ask about this item on WhatsApp{" "}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
