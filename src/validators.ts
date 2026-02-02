import { z } from "zod";

// Bread response schema
export const breadSchema = z.object({
  id: z.number(),
  name: z.string(),
  country: z.string(),
  year_created: z.number().nullable(),
  description: z.string(),
  characteristics: z.array(z.string()),
  ingredients: z.array(z.string()),
  image_url: z.string().url(),
  created_at: z.date().or(z.string()),
  updated_at: z.date().or(z.string()),
});

export type Bread = z.infer<typeof breadSchema>;

// Query parameters for GET /breads
export const breadsQuerySchema = z.object({
  country: z.string().optional(),
  search: z.string().optional(),
  limit: z.coerce.number().min(1).max(100).default(20),
  offset: z.coerce.number().min(0).default(0),
});

export type BreadsQuery = z.infer<typeof breadsQuerySchema>;

// Path parameter for GET /breads/:id
export const breadIdSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export type BreadId = z.infer<typeof breadIdSchema>;

// Response schemas
export const breadsListResponseSchema = z.object({
  data: z.array(breadSchema),
  total: z.number(),
  limit: z.number(),
  offset: z.number(),
});

export const breadDetailResponseSchema = breadSchema;
