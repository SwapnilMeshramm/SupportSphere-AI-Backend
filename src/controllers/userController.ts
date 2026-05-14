import { NextFunction, Request, Response } from "express";
import * as userService from "../services/userService";
import { sendError, sendSuccess } from "../utils/responseHandler";
import { RequestWithUser } from "../types";

export const getAllUsers = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const users = await userService.getAllUsers();
    sendSuccess(res, 200, "Users retrieved successfully", { users });
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (
  req: RequestWithUser,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const actor = req.user!;
    const user = await userService.getUserById(actor, Number(id));
    sendSuccess(res, 200, "User retrieved successfully", { user });
  } catch (error) {
    next(error);
  }
};

export const updateUser = async (
  req: RequestWithUser,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const actor = req.user!;
    const user = await userService.updateUser(actor, Number(id), req.body);
    sendSuccess(res, 200, "User updated successfully", { user });
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    await userService.deleteUser(Number(id));
    sendSuccess(res, 200, "User deleted successfully");
  } catch (error) {
    next(error);
  }
};

export const changeUserRole = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const { role } = req.body;
    const user = await userService.changeUserRole(Number(id), role);
    sendSuccess(res, 200, "User role updated successfully", { user });
  } catch (error) {
    next(error);
  }
};

export const getUserNotifications = async (
  req: RequestWithUser,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const actor = req.user!;
    const notifications = await userService.getUserNotifications(
      actor,
      Number(id),
    );
    sendSuccess(res, 200, "Notifications retrieved successfully", {
      notifications,
    });
  } catch (error) {
    next(error);
  }
};

export const markNotificationRead = async (
  req: RequestWithUser,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id, notificationId } = req.params;
    const actor = req.user!;
    const notification = await userService.markNotificationRead(
      actor,
      Number(id),
      Number(notificationId),
    );
    sendSuccess(res, 200, "Notification marked as read", { notification });
  } catch (error) {
    next(error);
  }
};
