
export type StoreItem = {
  id: string;
  name: string;
  category: string;
  pet: "Dogs" | "Cats" | "Both";
  description: string;
  price: null;
  availability: "Contact store to confirm";
};

const makeItem = (
  name: string,
  category: string,
  pet: StoreItem["pet"],
  description: string,
): StoreItem => ({
  id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
  name,
  category,
  pet,
  description,
  price: null,
  availability: "Contact store to confirm",
});

const dogBreeds = [
  "Alaskan Malamute", "Beagle", "Black Pug", "Boxer", "Cane Corso",
  "Cocker Spaniel", "Doberman Pinscher", "Dogo Argentino",
  "English Mastiff", "French Bulldog", "German Shepherd",
  "Golden Retriever", "Labrador Retriever", "Maltese", "Maltipoo",
  "Neapolitan Mastiff", "Poodle", "Pug", "Rottweiler", "Shih Tzu",
  "Siberian Husky", "Tibetan Mastiff", "Toy Pomeranian",
];

const catBreeds = [
  "Ginger Tabby", "Bengal", "Bombay", "British Shorthair",
  "Himalayan", "Maine Coon", "Persian", "Ragdoll",
  "Russian Blue", "Scottish Fold", "Siamese", "American Shorthair",
];

const foodItems = [
  ["Adult Cat Chicken Food", "Dry food", "Cats", "Adult cat chicken food from Royal Canin."],
  ["Drools Puppy Nutrition", "Puppy food", "Dogs", "Drools nutrition formula for growing puppies."],
  ["Golden Retriever Puppy Food", "Breed-specific food", "Dogs", "Royal Canin puppy food for Golden Retrievers."],
  ["Hairball Care Cat Food", "Dry food", "Cats", "Royal Canin Hairball Care cat food."],
  ["Milk-Bone Dog Biscuits", "Treats", "Dogs", "Crunchy Milk-Bone dog biscuits."],
  ["Persian Adult Cat Food", "Breed-specific food", "Cats", "Royal Canin adult food for Persian cats."],
  ["Mother & Baby Dog Starter", "Puppy food", "Dogs", "Royal Canin starter food for mother dogs and puppies."],
  ["Babycat Milk", "Kitten milk", "Cats", "Royal Canin milk formula for young kittens."],
  ["Babydog Milk", "Puppy milk", "Dogs", "Royal Canin milk formula for young puppies."],
  ["Mother & Baby Dog Wet Food", "Wet food", "Dogs", "Royal Canin starter wet food for mother dogs and puppies."],
  ["Large Bone Dog Biscuits", "Treats", "Dogs", "Large bone-shaped dog biscuits."],
  ["Whiskas Chicken Cat Food", "Dry food", "Cats", "Whiskas chicken dry food for cats over one year."],
  ["Cat Skin & Coat Chews", "Cat supplement", "Cats", "Cat chews labelled for skin and coat support."],
  ["Whiskas Cat Sticks", "Treats", "Cats", "Whiskas stick treats for cats."],
  ["Beef Strip Dog Treats", "Treats", "Dogs", "Trixie beef strips for dogs."],
  ["Drools Diced Chicken Treats", "Treats", "Dogs", "Drools diced chicken dog treats."],
  ["Dog Treat Bites", "Treats", "Dogs", "A pouch of bite-sized dog treats."],
  ["Intense Beauty Cat Food", "Wet food", "Cats", "Royal Canin Intense Beauty wet food."],
  ["Pedigree Puppy Food", "Puppy food", "Dogs", "Pedigree puppy food with poultry and vegetables."],
] as const;

const accessories = [
  ["Donut Bed", "Rest & comfort", "Both", "A soft, round bed for pets."],
  ["Dog Shampoo", "Grooming", "Dogs", "Dog shampoo for bath days and coat care."],
  ["Rope Tug Toy", "Toys & chews", "Dogs", "A braided rope toy for interactive play."],
  ["Rope Toy", "Toys & chews", "Dogs", "A colourful rope toy for dogs."],
  ["Wooden Cat Brushes", "Grooming", "Cats", "Wooden brushes for cat grooming."],
  ["Olive Walk Set", "Walk essentials", "Dogs", "An olive harness, collar, leash and waste-bag holder set."],
  ["Dog Bone Toy", "Toys & chews", "Dogs", "A bone-shaped chew toy."],
  ["Senior Cat Shampoo", "Grooming", "Cats", "A shampoo option for senior cats."],
  ["Teal Walk Set", "Walk essentials", "Dogs", "A harness and leash set for walks."],
  ["Puppy Shampoo", "Grooming", "Dogs", "Puppy shampoo for bath routines."],
  ["Dog Grooming Brush", "Grooming", "Dogs", "A brush for everyday coat care."],
  ["Cat Deshedding Brush", "Grooming", "Cats", "A brush for managing loose cat fur."],
  ["Feeding Bowl", "Feeding", "Both", "A sturdy bowl for everyday meals."],
  ["Cat Treat Mat", "Enrichment", "Cats", "A treat mat for engaging snack time."],
  ["Cat Rope Toy", "Toys & chews", "Cats", "A braided toy for cat play."],
  ["Dog Comb", "Grooming", "Dogs", "A grooming comb for loose fur."],
  ["Long-Hair Cat Shampoo", "Grooming", "Cats", "A shampoo option for long-haired cats."],
  ["Blue Cat Collar", "Walk essentials", "Cats", "A blue collar with a decorative heart-shaped tag."],
  ["Dog Chew Bone", "Toys & chews", "Dogs", "A classic bone-shaped chew."],
  ["Branch Chew Toy", "Toys & chews", "Dogs", "A branch-shaped chew toy for dogs."],
] as const;

export const storeCatalogue: StoreItem[] = [
  ...dogBreeds.map((name) =>
    makeItem(name, "Dog breeds", "Dogs",
      "Dog breed listed on the GS Pet Store website. Contact the store to confirm current availability and individual details."),
  ),
  ...catBreeds.map((name) =>
    makeItem(name, "Cat breeds", "Cats",
      "Cat breed listed on the GS Pet Store website. Contact the store to confirm current kitten availability and details."),
  ),
  ...foodItems.map(([name, category, pet, description]) =>
    makeItem(name, category, pet, description),
  ),
  ...accessories.map(([name, category, pet, description]) =>
    makeItem(name, category, pet, description),
  ),
];

export const storeInfo = {
  name: "GS Pet Store",
  website: "https://gspetstore.com",
  address:
    "Shop No. 25, AKS Colony, near Punjab and Sind Bank, Patiala Road, Zirakpur, District Mohali, Punjab, PIN 140603, India.",
  phone: "+91 78143 41311",
  email: "gspetstore000@gmail.com",
  experience: "More than 15 years",
  owner: "Krishan Kumar",
  whatsapp: "https://wa.me/917814341311",
};

export const storeFaqs = [
  {
    question: "Where is GS Pet Store located?",
    answer: storeInfo.address,
  },
  {
    question: "How can I contact the store?",
    answer: `Call ${storeInfo.phone} or email ${storeInfo.email}.`,
  },
  {
    question: "Are all listed pets currently available?",
    answer:
      "Website listings do not guarantee current availability. Contact the store to confirm details about a specific pet.",
  },
  {
    question: "Can I check product prices?",
    answer:
      "Prices are not published in the online catalogue. Contact the store for current prices.",
  },
  {
    question: "Does the website offer online checkout?",
    answer:
      "The website currently provides catalogue information and enquiries, not online checkout.",
  },
  {
    question: "Does GS Pet Store administer vaccinations?",
    answer:
      "The store's published terms state that it does not administer vaccinations. Ask for the records for the specific pet and consult a licensed veterinarian.",
  },
  {
    question: "What is the store's refund policy?",
    answer:
      "The published terms state that cash refunds are not offered. Replacement or exchange requests may be considered case by case, subject to applicable law.",
  },
];
