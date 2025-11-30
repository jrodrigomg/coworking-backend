import { Request, Response, NextFunction } from "express";

export function errorMiddleware(
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  console.error("🔥 ERROR:", err);

  return res.status(err.status || 500).json({
    error: err.name || "InternalServerError",
    message: err.message || "Ocurrió un error inesperado",
  });
}
