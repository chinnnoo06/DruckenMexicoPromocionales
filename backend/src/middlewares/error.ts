import { Request, Response, NextFunction } from "express";
import { HttpError } from "../utils/error";

export const errorHandler = (
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (error instanceof HttpError) {
    return res.status(error.statusCode).json({
      status: "error",
      message: error.message
    });
  }
  
  console.error(`${req.method} ${req.originalUrl} → 500`, error);

  return res.status(500).json({
    status: "error",
    message: "Error interno del servidor"
  });
};
