import { Hono } from "hono";
import { PrismaClient } from "@prisma/client";
import { PrismaD1 } from "@prisma/adapter-d1";
import { AppType } from "../types";
import { breadsQuerySchema, breadIdSchema } from "../validators";
import { ZodError } from "zod";

const breads = new Hono<AppType>();

// GET /breads - List all breads with optional filters
breads.get("/", async (c) => {
  try {
    // Parse and validate query parameters
    const query = breadsQuerySchema.parse({
      country: c.req.query("country"),
      search: c.req.query("search"),
      limit: c.req.query("limit") || "20",
      offset: c.req.query("offset") || "0",
    });

    // Initialize Prisma with D1 adapter
    const adapter = new PrismaD1(c.env.DB);
    const prisma = new PrismaClient({ adapter });

    // Build WHERE clause for filtering
    const where: any = {};

    if (query.country) {
      where.country = query.country;
    }

    if (query.search) {
      where.OR = [
        {
          name: {
            contains: query.search,
          },
        },
        {
          description: {
            contains: query.search,
          },
        },
      ];
    }

    // Get total count for pagination
    const total = await prisma.bread.count({ where });

    // Fetch breads with pagination
    const breadsData = await prisma.bread.findMany({
      where,
      take: query.limit,
      skip: query.offset,
      orderBy: { name: "asc" },
    });

    // Parse JSON strings to arrays
    const breadsWithParsedJson = breadsData.map((bread) => ({
      ...bread,
      characteristics: JSON.parse(bread.characteristics),
      ingredients: JSON.parse(bread.ingredients),
    }));

    return c.json({
      data: breadsWithParsedJson,
      total,
      limit: query.limit,
      offset: query.offset,
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return c.json(
        {
          error: "Invalid query parameters",
          details: error.errors,
        },
        400
      );
    }

    console.error("Error fetching breads:", error);
    return c.json(
      {
        error: "Internal server error",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      500
    );
  }
});

// GET /breads/:id - Get a single bread by ID
breads.get("/:id", async (c) => {
  try {
    // Parse and validate ID parameter
    const params = breadIdSchema.parse({
      id: c.req.param("id"),
    });

    // Initialize Prisma with D1 adapter
    const adapter = new PrismaD1(c.env.DB);
    const prisma = new PrismaClient({ adapter });

    // Fetch bread by ID
    const bread = await prisma.bread.findUnique({
      where: { id: params.id },
    });

    if (!bread) {
      return c.json(
        {
          error: "Bread not found",
          message: `No bread found with ID ${params.id}`,
        },
        404
      );
    }

    // Parse JSON strings to arrays
    const breadWithParsedJson = {
      ...bread,
      characteristics: JSON.parse(bread.characteristics),
      ingredients: JSON.parse(bread.ingredients),
    };

    return c.json(breadWithParsedJson);
  } catch (error) {
    if (error instanceof ZodError) {
      return c.json(
        {
          error: "Invalid bread ID",
          details: error.errors,
        },
        400
      );
    }

    console.error("Error fetching bread:", error);
    return c.json(
      {
        error: "Internal server error",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      500
    );
  }
});

export default breads;
