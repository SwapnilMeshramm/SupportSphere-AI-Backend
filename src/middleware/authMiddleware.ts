import { NextFunction, Request, Response } from "express";
import { verifyToken } from "../utils/generateToken";
import { ApiError } from "../utils/apiError";

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith("Bearer ")) {
      throw new ApiError(401, "Authentication token missing.");
    }

    const token = authorization.split(" ")[1];
    const decoded = verifyToken(token);

    req.user = decoded;
    next();
  } catch (error) {
    next(error);
  }
};
