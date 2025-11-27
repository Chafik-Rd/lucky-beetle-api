import { Schema, model } from "mongoose";
import { BaseProductSchema } from "../model/share.model.js";
import type { ProductType } from "../../types/product.type.js";

const ProductSchema = new Schema<ProductType>(
  {
    tag: { type: String, enum: ["best seller", "new", "rare"] },
  },
  {
    timestamps: true,
  }
);

// Extend BaseProductSchema
ProductSchema.add(BaseProductSchema);

export const ProductModel = model<ProductType>("Product", ProductSchema);
