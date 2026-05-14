import bcrypt from "bcrypt";
import prisma from "../config/db";
import { ApiError } from "../utils/apiError";
import { JwtPayload, Role } from "../types";

interface UserUpdatePayload {
  name?: string;
  email?: string;
  password?: string;
}

export const getAllUsers = async () => {
  return prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      updatedAt: true,
    },
    orderBy: { createdAt: "desc" },
  });
};

export const getUserById = async (actor: JwtPayload, userId: number) => {
  if (actor.role !== "Admin" && actor.userId !== userId) {
    throw new ApiError(403, "Not authorized to view this user.");
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  return user;
};

export const updateUser = async (
  actor: JwtPayload,
  userId: number,
  payload: UserUpdatePayload,
) => {
  if (actor.role !== "Admin" && actor.userId !== userId) {
    throw new ApiError(403, "Not authorized to update this user.");
  }

  const data: Partial<UserUpdatePayload> = {
    name: payload.name,
    email: payload.email,
  };

  if (payload.password) {
    data.password = await bcrypt.hash(payload.password, 12);
  }

  const user = await prisma.user.update({
    where: { id: userId },
    data,
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return user;
};

export const deleteUser = async (userId: number) => {
  await prisma.user.delete({ where: { id: userId } });
};

export const changeUserRole = async (userId: number, role: Role) => {
  if (!role) {
    throw new ApiError(400, "Role is required.");
  }

  return prisma.user.update({
    where: { id: userId },
    data: { role },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      updatedAt: true,
    },
  });
};

export const getUserNotifications = async (
  actor: JwtPayload,
  userId: number,
) => {
  if (actor.role !== "Admin" && actor.userId !== userId) {
    throw new ApiError(403, "Not authorized to view notifications.");
  }

  return prisma.notification.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
};

export const markNotificationRead = async (
  actor: JwtPayload,
  userId: number,
  notificationId: number,
) => {
  if (actor.role !== "Admin" && actor.userId !== userId) {
    throw new ApiError(403, "Not authorized to update this notification.");
  }

  const notification = await prisma.notification.findUnique({
    where: { id: notificationId },
  });

  if (!notification || notification.userId !== userId) {
    throw new ApiError(404, "Notification not found.");
  }

  return prisma.notification.update({
    where: { id: notificationId },
    data: { read: true },
  });
};
