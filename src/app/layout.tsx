
import type { Metadata } from "next";
import { GoogleTagManager } from "@next/third-parties/google";
import ScrollRevealObserver from "./components/ScrollRevealObserver";
import WebMCPTools from "./components/WebMCPTools";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://gspetstore.com"),
  title: "GS Pet Store & Kennel Chandigarh | Puppies, Kittens, Food & Accessories",
  description:
    "Explore puppies, kittens, pet food and accessories at GS Pet Store in Chandigarh. With 15 years of experience and our own kennel farm, we care for pets and their people.",
  keywords: [
    "pet store in Chandigarh",
    "puppies in Chandigarh",
    "kittens in Chandigarh",
    "pet food",
    "pet accessories",
    "dog breeds",
    "kennel farm",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <GoogleTagManager gtmId="GTM-NW3XRNZK" />
      <body>
        <ScrollRevealObserver />
        <WebMCPTools />
        {children}
      </body>
    </html>
  );
}
