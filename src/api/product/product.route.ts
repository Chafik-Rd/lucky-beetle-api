import { requireAuth } from "@clerk/express";
import express from "express";
import {
  createProduct,
  editProduct,
  getProduct,
} from "./product.controller.js";
import { queryRouteSchema } from "../schema/share.schema.js";
import { validate } from "../../middleware/validate.js";
import {
  createProductRouteSchema,
  editProductRouteSchema,
} from "./product.schema.js";

const router = express.Router();

router.get("/product", validate(queryRouteSchema), getProduct);
router.post(
  "/product",
  requireAuth(),
  validate(createProductRouteSchema),
  createProduct
);
router.patch(
  "/product/:productId",
  requireAuth(),
  validate(editProductRouteSchema),
  editProduct
);

export default router;
