import Image from "next/image";
import Link from "next/link";
import AccessoriesCatalog from "./AccessoriesCatalog";
import DogBreeds from "./DogBreeds";
import KittensShowcase from "./KittensShowcase";
import PetFoodCatalog from "./PetFoodCatalog";
import { SiteFooter, SiteHeader } from "./SiteShell";

const collections = {
  dogs: {
    eyebrow: "KCI-REGISTERED PUPPIES",
    title: "Meet your new best friend.",
    description:
      "Explore 23 breeds. Every puppy comes with KCI registration, a health history, three initial vaccinations and a comprehensive lineage report.",
    imagePosition: "72% center",
    cards: [
      ["Meet our dogs", "Find a loyal friend for every kind of family."],
      ["Care, made simple", "Thoughtful everyday essentials for happy pups."],
    ],
  },
  kittens: {
    eyebrow: "FOR THE WINDOW-WATCHERS",
    title: "A little wonder in every whisker.",
    description:
      "For curious kittens, expert nappers and the tiny paws that somehow run the whole house.",
    imagePosition: "25% center",
    cards: [
      ["Meet our kittens", "Small paws, big personalities, endless affection."],
      ["Their little comforts", "Cosy, lovely essentials for life with a cat."],
    ],
  },
  "pet-food": {
    eyebrow: "NOURISH EVERY LITTLE ADVENTURE",
    title: "Pet food for happy days.",
    description:
      "Thoughtfully chosen dog and cat food, puppy and kitten nutrition, and treats in Zirakpur.",
    imagePosition: "58% center",
    cards: [
      ["For dogs", "Wholesome picks for hungry tails and happy walks."],
      ["For cats", "Thoughtful favourites for the most particular paws."],
    ],
  },
  accessories: {
    eyebrow: "THE LITTLE EXTRAS",
    title: "Made for all their little adventures.",
    description:
      "Browse useful comforts, grooming favourites, toys and walk-time essentials for dogs and cats.",
    imagePosition: "center 55%",
    cards: [
      ["Out and about", "Everyday walk-time essentials, chosen with care."],
      ["Home comforts", "Cosy favourites for their very own happy place."],
    ],
  },
} as const;

type StoreCategory = keyof typeof collections;

export function StorePage({ category }: { category: StoreCategory }) {
  const collection = collections[category];

  return (
    <>
      <SiteHeader />
      <main>
        {category !== "pet-food" && category !== "kittens" && (
          <section
            className={
              category === "dogs"
                ? "collection-hero collection-hero-dogs"
                : "collection-hero"
            }
          >
            <div className="collection-copy" data-reveal="left">
              <p className="eyebrow">{collection.eyebrow}</p>
              <h1>{collection.title}</h1>
              <p>{collection.description}</p>
              {category === "dogs" ? (
                <a className="button button-primary" href="#dog-breeds">
                  Find your breed <span aria-hidden="true">↓</span>
                </a>
              ) : (
                <Link className="button button-primary" href="/contact">
                  Let’s find their favourite <span aria-hidden="true">↗</span>
                </Link>
              )}
            </div>
            {category !== "dogs" && (
              <div className="collection-image" data-reveal="right">
                <Image
                  src={
                    category === "accessories"
                      ? "/images/accecrieshero.jpg"
                      : "/images/pets-hero.png"
                  }
                  alt={
                    category === "accessories"
                      ? "A cat and dog playing together with their toys"
                      : "A golden retriever and a ginger kitten sitting together"
                  }
                  fill
                  priority
                  sizes="(max-width: 760px) 100vw, 50vw"
                  style={{ objectPosition: collection.imagePosition }}
                />
              </div>
            )}
          </section>
        )}
        {category === "dogs" ? (
          <DogBreeds />
        ) : category === "accessories" ? (
          <AccessoriesCatalog />
        ) : category === "pet-food" ? (
          <PetFoodCatalog />
        ) : (
          <KittensShowcase />
        )}
        <section
          className={
            category === "pet-food"
              ? "collection-cta collection-cta-pet-food"
              : "collection-cta"
          }
        >
          {category === "pet-food" ? (
            <>
              <div
                className="collection-cta-pet-food-copy"
                data-reveal="left"
              >
                <p className="eyebrow">A LITTLE HELP, RIGHT WHEN YOU NEED IT</p>
                <h2>Let’s find their next favourite.</h2>
                <p>
                  Tell us your pet’s age and what they love. Our Zirakpur team
                  can help you compare dog and cat food and check what’s in
                  stock.
                </p>
              </div>
              <Link
                className="button button-light"
                data-reveal="right"
                href="/contact"
              >
                Ask about pet food <span aria-hidden="true">↗</span>
              </Link>
            </>
          ) : (
            <>
              <h2 data-reveal="left">Good things are better together.</h2>
              <p data-reveal="up">
                Tell us what makes your little one happiest. We’re here to help.
              </p>
              <Link
                className="button button-light"
                data-reveal="right"
                href="/contact"
              >
                Contact us <span aria-hidden="true">↗</span>
              </Link>
            </>
          )}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
