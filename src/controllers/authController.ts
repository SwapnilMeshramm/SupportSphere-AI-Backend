import { NextFunction, Request, Response } from "express";
import * as authService from "../services/authService";
import { sendError, sendSuccess } from "../utils/responseHandler";

export const registerUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { user, token } = await authService.registerUser(req.body);

    sendSuccess(res, 201, "User registered successfully", {
      user,
      token,
    });
  } catch (error) {
    next(error);
  }
};

export const loginUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { user, token } = await authService.loginUser(req.body);

    sendSuccess(res, 200, "Login successful", {
      user,
      token,
    });
  } catch (error) {
    next(error);
  }
};

export const logoutUser = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    sendSuccess(res, 200, "Logout successful", {
      message: "Clear the JWT token from the client to complete logout.",
    });
  } catch (error) {
    next(error);
  }
};

export const createAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { user, token } = await authService.createAdmin(req.body);

    sendSuccess(res, 201, "Admin account created successfully", {
      user,
      token,
    });
  } catch (error) {
    next(error);
  }
};
