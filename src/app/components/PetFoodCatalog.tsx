"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type PetFoodItem = {
  name: string;
  image: string;
  pet: "Dogs" | "Cats";
  stage: "Adult" | "Puppy" | "Kitten";
  category: string;
  description: string;
};

const products: readonly PetFoodItem[] = [
  {
    name: "Adult Cat Chicken Food",
    image: "/images/Adult cat chckn.jpg",
    pet: "Cats",
    stage: "Adult",
    category: "Dry food",
    description: "An adult cat food with chicken from Royal Canin.",
  },
  {
    name: "Drools Puppy Nutrition",
    image: "/images/Drools ppy nutri.jpg",
    pet: "Dogs",
    stage: "Puppy",
    category: "Puppy food",
    description: "A Drools nutrition formula for growing puppies.",
  },
  {
    name: "Golden Retriever Puppy Food",
    image: "/images/Golden retriver nutri.jpg",
    pet: "Dogs",
    stage: "Puppy",
    category: "Breed-specific food",
    description: "Royal Canin puppy food made for Golden Retrievers.",
  },
  {
    name: "Hairball Care Cat Food",
    image: "/images/Hairball feed.jpg",
    pet: "Cats",
    stage: "Adult",
    category: "Dry food",
    description: "Royal Canin cat food from its Hairball Care range.",
  },
  {
    name: "Milk-Bone Dog Biscuits",
    image: "/images/Milk bone.jpg",
    pet: "Dogs",
    stage: "Adult",
    category: "Treats",
    description: "Crunchy Milk-Bone biscuits for treat time.",
  },
  {
    name: "Persian Adult Cat Food",
    image: "/images/Persian Cat adult.jpg",
    pet: "Cats",
    stage: "Adult",
    category: "Breed-specific food",
    description: "Royal Canin adult cat food for Persian cats.",
  },
  {
    name: "Mother & Baby Dog Starter",
    image: "/images/R.K bby dog.jpg",
    pet: "Dogs",
    stage: "Puppy",
    category: "Puppy food",
    description: "Royal Canin starter food for mother dogs and puppies.",
  },
  {
    name: "Babycat Milk",
    image: "/images/bby cat milk.jpg",
    pet: "Cats",
    stage: "Kitten",
    category: "Kitten milk",
    description: "Royal Canin milk formula for young kittens.",
  },
  {
    name: "Babydog Milk",
    image: "/images/bby dog milk.jpg",
    pet: "Dogs",
    stage: "Puppy",
    category: "Puppy milk",
    description: "Royal Canin milk formula for young puppies.",
  },
  {
    name: "Mother & Baby Dog Wet Food",
    image: "/images/bby dog.jpg",
    pet: "Dogs",
    stage: "Puppy",
    category: "Wet food",
    description: "Royal Canin starter wet food for mother dogs and puppies.",
  },
  {
    name: "Large Bone Dog Biscuits",
    image: "/images/bone biscuitt.jpg",
    pet: "Dogs",
    stage: "Adult",
    category: "Treats",
    description: "A pack of large bone-shaped dog biscuits.",
  },
  {
    name: "Whiskas Chicken Cat Food",
    image: "/images/cat chicken.jpg",
    pet: "Cats",
    stage: "Adult",
    category: "Dry food",
    description: "Whiskas dry cat food with chicken for cats over one year.",
  },
  {
    name: "Cat Skin & Coat Chews",
    image: "/images/cat health.jpg",
    pet: "Cats",
    stage: "Adult",
    category: "Cat supplement",
    description: "Soft cat chews labelled for skin and coat support.",
  },
  {
    name: "Whiskas Cat Sticks",
    image: "/images/cat sticks.jpg",
    pet: "Cats",
    stage: "Adult",
    category: "Treats",
    description: "Whiskas stick treats for cats.",
  },
  {
    name: "Beef Strip Dog Treats",
    image: "/images/chckn sticks.jpg",
    pet: "Dogs",
    stage: "Adult",
    category: "Treats",
    description: "Trixie beef strips for a savoury snack.",
  },
  {
    name: "Drools Diced Chicken Treats",
    image: "/images/drools chicken ppy.jpg",
    pet: "Dogs",
    stage: "Puppy",
    category: "Treats",
    description: "Drools diced chicken dog treats.",
  },
  {
    name: "Dog Treat Bites",
    image: "/images/food hero.jpg",
    pet: "Dogs",
    stage: "Adult",
    category: "Treats",
    description: "A handy pouch of bite-sized dog treats.",
  },
  {
    name: "Intense Beauty Cat Food",
    image: "/images/intense beauty.jpg",
    pet: "Cats",
    stage: "Adult",
    category: "Wet food",
    description: "Royal Canin Intense Beauty wet food for cats.",
  },
  {
    name: "Pedigree Puppy Food",
    image: "/images/pedgiri.jpg",
    pet: "Dogs",
    stage: "Puppy",
    category: "Puppy food",
    description: "Pedigree puppy food with poultry and vegetables.",
  },
];

const filters = [
  "All favourites",
  "For dogs",
  "For cats",
  "Puppies & kittens",
  "Treats",
] as const;

type FoodFilter = (typeof filters)[number];

export default function PetFoodCatalog() {
  const [activeFilter, setActiveFilter] =
    useState<FoodFilter>("All favourites");

  const visibleProducts = products.filter((product) => {
    switch (activeFilter) {
      case "For dogs":
        return product.pet === "Dogs";
      case "For cats":
        return product.pet === "Cats";
      case "Puppies & kittens":
        return product.stage === "Puppy" || product.stage === "Kitten";
      case "Treats":
        return product.category === "Treats";
      default:
        return true;
    }
  });

  return (
    <section
      className="pet-food-catalog"
      id="pet-food-catalog"
      aria-labelledby="pet-food-title"
    >
      <div className="pet-food-heading" data-reveal="up">
        <p className="eyebrow">
          DOG FOOD · CAT FOOD · PUPPY & KITTEN NUTRITION
        </p>
        <h1 id="pet-food-title">A little goodness in every bowl.</h1>
        <p>
          Find trusted dog and cat food for every age and appetite. Explore
          puppy and kitten nutrition, everyday meals and tasty treats. Ask our
          team what’s available and which options suit your pet.
        </p>
      </div>

      <div className="pet-food-toolbar" data-reveal="left">
        <div
          aria-label="Filter pet food"
          className="pet-food-filters"
          role="group"
        >
          {filters.map((filter) => (
            <button
              aria-pressed={activeFilter === filter}
              className={
                activeFilter === filter
                  ? "pet-food-filter is-active"
                  : "pet-food-filter"
              }
              key={filter}
              onClick={() => setActiveFilter(filter)}
              type="button"
            >
              {filter}
            </button>
          ))}
        </div>
        <p className="pet-food-count" aria-live="polite">
          {visibleProducts.length}{" "}
          {visibleProducts.length === 1 ? "favourite" : "favourites"}
        </p>
      </div>

      <div className="pet-food-grid">
        {visibleProducts.map((product, index) => (
          <article
            className="pet-food-card"
            data-reveal={index % 2 === 0 ? "left" : "right"}
            key={product.name}
            style={{ transitionDelay: `${(index % 4) * 70}ms` }}
          >
            <div className="pet-food-card-frame">
              <div className="pet-food-photo">
                <Image
                  alt={`${product.name} package`}
                  fill
                  sizes="(max-width: 760px) 50vw, (max-width: 980px) 33vw, 25vw"
                  src={product.image}
                />
                <span className="pet-food-photo-index">
                  {String(products.indexOf(product) + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="pet-food-card-copy">
                <p className="pet-food-card-category">
                  {product.pet} <span aria-hidden="true">·</span>{" "}
                  {product.category}
                </p>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
              </div>
              <Link className="pet-food-card-action" href="/#explore">
                Explore Our Store <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
