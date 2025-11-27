import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { centralizedError } from "./middleware/centralizedError.js";
import type { HttpError } from "./types/express.type.js";
import apiRoutes from "./api/router/router.js";
import { clerkMiddleware } from '@clerk/express'

// Load environment variables from .env file
dotenv.config();

const app = express();

// Security middleware
app.use(helmet());

// Cors configuration
const corsOption = {
  origin: process.env.ALLOWED_ORIGINS
    ? process.env.ALLOWED_ORIGINS.split(",")
    : [
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:5175",
      ],
  credentials: true, // ✅ allow cookies to be sent
};
app.use(cors(corsOption));

// Middleware to parse JSON bodies and cookies
app.use(express.json());
app.use(cookieParser());

// Middleware clerk
app.use(clerkMiddleware())

// API routes
app.use("/api", apiRoutes);

// 404 Not Found Middleware
app.use((req, res, next) => {
  const error: HttpError = new Error("Not found...");
  error.status = 404;
  next(error);
});

// centralized error handling middleware
app.use(centralizedError);

export { app };
