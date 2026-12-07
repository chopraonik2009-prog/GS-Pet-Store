"use client";

import { useEffect } from "react";
import {
  storeCatalogue,
  storeFaqs,
  storeInfo,
  type StoreItem,
} from "../../lib/store-catalog";

type JsonSchema = {
  type: "object";
  properties: Record<
    string,
    {
      type: string;
      description?: string;
      enum?: string[];
      minimum?: number;
      maximum?: number;
    }
  >;
  additionalProperties?: boolean;
};

type ModelContextAPI = {
  registerTool<Input>(tool: {
    name: string;
    description: string;
    inputSchema: JsonSchema;
    execute: (input: Input) => unknown | Promise<unknown>;
  }): void;
};

type CatalogueSearchInput = {
  query?: string;
  category?: string;
  pet?: StoreItem["pet"];
  limit?: number;
};

type FAQSearchInput = {
  query?: string;
};

let toolsRegistered = false;

export default function WebMCPTools() {
  useEffect(() => {
    const modelContext = (
      navigator as Navigator & { modelContext?: ModelContextAPI }
    ).modelContext;

    if (
      !modelContext ||
      typeof modelContext.registerTool !== "function" ||
      toolsRegistered
    ) {
      return;
    }

    toolsRegistered = true;

    modelContext.registerTool<CatalogueSearchInput>({
      name: "search_store_catalogue",
      description:
        "Search GS Pet Store's listed pets, food, and accessories. Confirm current availability and prices with the store.",
      inputSchema: {
        type: "object",
        properties: {
          query: {
            type: "string",
            description: "Words to match against item names and descriptions.",
          },
          category: {
            type: "string",
            description: "An exact catalogue category to filter by.",
          },
          pet: {
            type: "string",
            enum: ["Dogs", "Cats", "Both"],
            description: "Filter items for dogs, cats, or both.",
          },
          limit: {
            type: "integer",
            minimum: 1,
            maximum: 50,
            description: "Maximum number of matching items to return.",
          },
        },
        additionalProperties: false,
      },
      execute: ({ query, category, pet, limit }) => {
        const term = query?.trim().toLowerCase() ?? "";
        const categoryTerm = category?.trim().toLowerCase();
        const results = storeCatalogue.filter((item) => {
          const matchesQuery =
            !term ||
            `${item.name} ${item.category} ${item.pet} ${item.description}`
              .toLowerCase()
              .includes(term);
          const matchesCategory =
            !categoryTerm || item.category.toLowerCase() === categoryTerm;
          const matchesPet = !pet || item.pet === pet || item.pet === "Both";

          return matchesQuery && matchesCategory && matchesPet;
        });
        const safeLimit =
          Number.isInteger(limit) && limit
            ? Math.min(Math.max(limit, 1), 50)
            : 20;

        return {
          totalMatches: results.length,
          returned: Math.min(results.length, safeLimit),
          products: results.slice(0, safeLimit),
          note: "Prices and current availability must be confirmed directly with GS Pet Store.",
        };
      },
    });

    modelContext.registerTool({
      name: "list_store_categories",
      description:
        "List GS Pet Store catalogue categories and the number of items in each.",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: () => {
        const counts = new Map<string, number>();

        for (const item of storeCatalogue) {
          counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
        }

        return {
          categories: Array.from(counts, ([name, count]) => ({ name, count })),
          totalItems: storeCatalogue.length,
        };
      },
    });

    modelContext.registerTool({
      name: "get_store_info",
      description:
        "Get GS Pet Store's address, contact details, website, and business information.",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: () => storeInfo,
    });

    modelContext.registerTool<FAQSearchInput>({
      name: "search_store_faqs",
      description:
        "Search answers to common questions about GS Pet Store, availability, prices, contact, and policies.",
      inputSchema: {
        type: "object",
        properties: {
          query: {
            type: "string",
            description: "Words to match against FAQ questions and answers.",
          },
        },
        additionalProperties: false,
      },
      execute: ({ query }) => {
        const term = query?.trim().toLowerCase() ?? "";

        return storeFaqs.filter(
          (faq) =>
            !term ||
            `${faq.question} ${faq.answer}`.toLowerCase().includes(term),
        );
      },
    });
  }, []);

  return null;
}
