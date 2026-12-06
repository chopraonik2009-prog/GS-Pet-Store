import type { NextRequest } from "next/server";

const homepageMarkdown = `# GS Pet Store

> Puppies, kittens, pet food and accessories in Zirakpur, near Chandigarh.

GS Pet Store is led by owner Krishan Kumar and has more than 15 years of
experience caring for pets and their people. The store also has its own kennel
farm.

## Explore

- [Dogs](https://gspetstore.com/dogs): Puppy breeds and information.
- [Kittens](https://gspetstore.com/kittens): Kitten information.
- [Pet food](https://gspetstore.com/pet-food): Dog and cat food and treats.
- [Accessories](https://gspetstore.com/accessories): Everyday pet accessories.
- [About GS Pet Store](https://gspetstore.com/about): Store background and location.
- [Contact](https://gspetstore.com/contact): Phone, email and directions.
- [Terms and Conditions](https://gspetstore.com/terms-and-conditions)
- [Privacy Policy](https://gspetstore.com/privacy-policy)

## Visit and contact

Shop No. 25, AKS Colony, near Punjab and Sind Bank, Patiala Road, Zirakpur,
District Mohali, Punjab, PIN 140603, India.

- Phone: +91 78143 41311
- Email: gspetstore000@gmail.com
`;

export function proxy(request: NextRequest) {
  const accept = request.headers.get("accept")?.toLowerCase() ?? "";

  if (accept.includes("text/markdown")) {
    return new Response(homepageMarkdown, {
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        Vary: "Accept",
      },
    });
  }
}

export const config = {
  matcher: "/",
};
