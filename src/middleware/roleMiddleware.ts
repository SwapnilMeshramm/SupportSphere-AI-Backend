import { NextFunction, Request, Response } from "express";
import { ApiError } from "../utils/apiError";
import { Role } from "../types";

export const authorizeRoles = (...allowedRoles: Role[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const userRole = req.user?.role;

    if (!userRole) {
      throw new ApiError(401, "User role missing from request.");
    }

    if (!allowedRoles.includes(userRole)) {
      throw new ApiError(
        403,
        "You do not have permission to access this resource.",
      );
    }

    next();
  };
};
