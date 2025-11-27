import zod from "zod";
import type { queryZodSchema } from "../api/schema/share.schema.js";

export type queryType = zod.infer<typeof queryZodSchema>