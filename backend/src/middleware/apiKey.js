import { timingSafeEqual } from "node:crypto";
import { env } from "../config/env.js";
import { AppError } from "../utils/AppError.js";

const safeEqual = (actual, expected) => {
  const a = Buffer.from(String(actual));
  const b = Buffer.from(String(expected));
  return a.length === b.length && timingSafeEqual(a, b);
};

export const requireExternalApiKey = (req, res, next) => {
  if (!env.externalOrderApiKey) {
    return next(new AppError("External order API is not configured", 503));
  }

  const headerKey = req.headers["x-api-key"];
  const bearer = req.headers.authorization?.replace(/^Bearer\s+/i, "");
  const provided = headerKey || bearer;

  if (!provided || !safeEqual(provided, env.externalOrderApiKey)) {
    return next(new AppError("Invalid external order API key", 401));
  }

  return next();
};
