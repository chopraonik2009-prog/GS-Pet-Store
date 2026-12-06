
import {
  createMcpHandler,
  McpServer,
  hostHeaderValidationResponse,
  originValidationResponse,
} from "@modelcontextprotocol/server";

import * as z from "zod/v4";

import {
  storeCatalogue,
  storeInfo,
  storeFaqs,
} from "../../../lib/store-catalog";

const handler = createMcpHandler(() => {
  const server = new McpServer({
    name: "gs-pet-store",
    version: "1.0.0",
  });

  // 1. Search products, breeds, food and accessories
  server.registerTool(
    "search_products",
    {
      description:
        "Search the GS Pet Store catalogue by name, keyword, pet type or category. Prices and current availability must be confirmed with the store.",
      inputSchema: z.object({
        query: z.string().max(120).optional(),
        category: z.string().max(80).optional(),
        pet: z.enum(["Dogs", "Cats", "Both"]).optional(),
        limit: z.number().int().min(1).max(50).optional(),
      }),
    },
    async ({ query, category, pet, limit }) => {
      const term = query?.trim().toLowerCase() ?? "";

      const results = storeCatalogue.filter((item) => {
        const matchesQuery =
          !term ||
            `${item.name} ${item.category} ${item.pet} ${item.description}`
            .toLowerCase()
            .includes(term);

        const matchesCategory =
          !category ||
          item.category.toLowerCase() === category.trim().toLowerCase();

        const matchesPet = !pet || item.pet === pet || item.pet === "Both";

        return matchesQuery && matchesCategory && matchesPet;
      });

      const items = results.slice(0, limit ?? 20);

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              {
                totalMatches: results.length,
                returned: items.length,
                products: items,
                note: "Prices and current availability must be confirmed directly with GS Pet Store.",
              },
              null,
              2,
            ),
          },
        ],
      };
    },
  );

  // 2. View complete details of one catalogue item
  server.registerTool(
    "get_product_details",
    {
      description:
        "Get details of a specific GS Pet Store catalogue item using its ID.",
      inputSchema: z.object({
        id: z.string().min(1).max(120),
      }),
    },
    async ({ id }) => {
      const product = storeCatalogue.find((item) => item.id === id);

      return {
        content: [
          {
            type: "text",
            text: product
              ? JSON.stringify(product, null, 2)
              : `No catalogue item was found with ID: ${id}`,
          },
        ],
        isError: !product,
      };
    },
  );

  // 3. Browse catalogue categories
  server.registerTool(
    "list_categories",
    {
      description:
        "List GS Pet Store catalogue categories and the number of items in each.",
      inputSchema: z.object({}),
    },
    async () => {
      const counts = new Map<string, number>();

      for (const item of storeCatalogue) {
        counts.set(
          item.category,
          (counts.get(item.category) ?? 0) + 1,
        );
      }

      const categories = Array.from(counts.entries()).map(
        ([name, count]) => ({ name, count }),
      );

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              {
                categories,
                totalItems: storeCatalogue.length,
              },
              null,
              2,
            ),
          },
        ],
      };
    },
  );

  // 4. Get store information
  server.registerTool(
    "get_store_info",
    {
      description:
        "Get GS Pet Store address, contact details, website and business information.",
      inputSchema: z.object({}),
    },
    async () => ({
      content: [
        {
          type: "text",
          text: JSON.stringify(storeInfo, null, 2),
        },
      ],
    }),
  );

  // 5. Search frequently asked questions
  server.registerTool(
    "get_faqs",
    {
      description:
        "Answer common questions about GS Pet Store, location, contact, availability, prices and policies.",
      inputSchema: z.object({
        query: z.string().max(120).optional(),
      }),
    },
    async ({ query }) => {
      const term = query?.trim().toLowerCase() ?? "";

      const results = storeFaqs.filter(
        (faq) =>
          !term ||
          `${faq.question} ${faq.answer}`.toLowerCase().includes(term),
      );

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(results, null, 2),
          },
        ],
      };
    },
  );

  return server;
});

// Protect the endpoint against unexpected Host and Origin headers.
const productionHosts = [
  "gspetstore.com",
  "www.gspetstore.com",
];

const productionOrigins = [
  "gspetstore.com",
  "www.gspetstore.com",
];

const localHosts = ["localhost", "127.0.0.1"];
const allowedHosts =
  process.env.NODE_ENV === "production"
    ? productionHosts
    : [...productionHosts, ...localHosts];
const allowedOrigins =
  process.env.NODE_ENV === "production"
    ? productionOrigins
    : [...productionOrigins, ...localHosts];

export const runtime = "nodejs";

async function handleMcpRequest(request: Request) {
  const hostError = hostHeaderValidationResponse(
    request,
    allowedHosts,
  );

  if (hostError) return hostError;

  const originError = originValidationResponse(
    request,
    allowedOrigins,
  );

  if (originError) return originError;

  return handler.fetch(request);
}

export const GET = handleMcpRequest;
export const POST = handleMcpRequest;
export const DELETE = handleMcpRequest;
