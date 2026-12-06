import type { MetadataRoute } from "next";

const siteUrl = "https://gspetstore.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const paths = [
    "/",
    "/about",
    "/accessories",
    "/contact",
    "/dogs",
    "/kittens",
    "/pet-food",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  return paths.map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified,
  }));
}
