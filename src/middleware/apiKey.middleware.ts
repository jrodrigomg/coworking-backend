import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/errors";

export const requireApiKey = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const apiKey = req.headers["x-api-key"];

  const validKey = process.env.API_KEY || "mi-api-key-secreta";

  if (!apiKey || apiKey !== validKey) {
    throw new ApiError("API Key inválida o faltante", 401);
  }

  next();
};
