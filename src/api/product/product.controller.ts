import type { NextFunction, Request, Response } from "express";
import { ProductModel } from "./product.model.js";
import type { HttpError } from "../../types/express.type.js";
import { createPaginationMeta } from "../../utils/pagination.js";
import type { queryType } from "../../types/share.type.js";

// Create product
export const createProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const {
    name,
    scientific,
    price,
    category,
    image,
    tag,
    description,
    isAuction,
  } = req.body;
  try {
    const existingProduct = await ProductModel.findOne({ name });

    if (existingProduct) {
      const error: HttpError = new Error("Name already in product!");
      error.status = 409;
      return next(error);
    }

    const newProduct = await ProductModel.create({
      name,
      scientific,
      price,
      category,
      image,
      tag,
      description,
      isAuction,
    });

    res.status(201).json({
      success: true,
      data: newProduct,
      message: "Product created successfully!",
    });
  } catch (err) {
    next(err);
  }
};

// Edit product
export const editProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { productId } = req.params;
  const {
    name,
    scientific,
    price,
    category,
    image,
    tag,
    description,
    isAuction,
  } = req.body;

  try {
    const product = await ProductModel.findById(productId);
    if (!product) {
      const error: HttpError = new Error("Product not found!");
      error.status = 404;
      return next(error);
    }

    if (name !== undefined) product.name = name;
    if (scientific !== undefined) product.scientific = scientific;
    if (price !== undefined) product.price = price;
    if (category !== undefined) product.price = category;
    if (image !== undefined) product.image = image;
    if (tag !== undefined) product.tag = tag;
    if (description !== undefined) product.description = description;
    if (isAuction !== undefined) product.isAuction = isAuction;

    await product.save();
    res.status(200).json({
      success: true,
      data: product,
      message: "Product updated successfully!",
    });
  } catch (err) {
    next(err);
  }
};

// Delete product
export const deleteProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { productId } = req.params;
  try {
    const deletedProduct = await ProductModel.findByIdAndDelete(productId);
    if (!deletedProduct) {
      const error: HttpError = new Error("Product not found!");
      error.status = 404;
      next(error);
    }

    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

// Get product
export const getProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { page, limit } = req.query as unknown as queryType;

  const skip = (page - 1) * limit;
  try {
    const products = await ProductModel.find();
    const total = await ProductModel.countDocuments();

    const { meta } = createPaginationMeta(total, page, limit, skip);
    res.status(200).json({
      success: true,
      data: products,
      message: "Product retrieved successfully!",
      meta,
    });
  } catch (err) {
    next(err);
  }
};
