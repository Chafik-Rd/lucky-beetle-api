import zod from "zod";

export const baseProductZodSchema = zod.object({
  name: zod.object({
    th: zod.string().min(1, { message: "Thai name is not empty" }),
    en: zod.string().min(1, { message: "Englis name is not empty" }),
  }),
  scientific: zod.string().min(1, { message: "Scientific name is required" }),
  price: zod.number().min(0, { message: "Price cannot be negative" }),
  category: zod.string().min(1, { message: "Category is required" }),
  image: zod.string().url({ message: "Image must be a valid URL" }),
  description: zod.object({
    th: zod.string().min(1, { message: "Thai description is not empty" }),
    en: zod.string().min(1, { message: "English description is not empty" }),
  }),
  isAuction: zod.boolean().default(false).optional(),
});

export const queryZodSchema = zod.object({
  page: zod.coerce.number().min(1).default(1),
  limit: zod.coerce.number().min(1).max(100).default(10),
});

export const queryRouteSchema = zod.object({
  query: queryZodSchema,
  body: zod.any().optional(),
  params: zod.any().optional(),
});
