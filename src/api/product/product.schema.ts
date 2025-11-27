import zod from "zod";
import { baseProductZodSchema } from "../schema/share.schema.js";

export const beetleZodSchema = zod.object({
  ...baseProductZodSchema,
  tag: zod.enum(["best seller", "new", "rare"]),
});

// Create product
export const createProductRouteSchema = zod.object({
  body: beetleZodSchema,
  query: zod.any().optional(),
  params: zod.any().optional(),
});

// Edit product
export const editProductRouteSchema = zod.object({
  body: beetleZodSchema.partial(),
  query: zod.any().optional(),
  params: zod.any().optional(),
});

