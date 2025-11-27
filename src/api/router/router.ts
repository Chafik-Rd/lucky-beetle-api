import express from "express";
import beetleRoutes from "../product/product.route.js";

const router = express.Router();

router.use("/beetle", beetleRoutes);


export default router;
