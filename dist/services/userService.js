"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.markNotificationRead = exports.getUserNotifications = exports.changeUserRole = exports.deleteUser = exports.updateUser = exports.getUserById = exports.getAllUsers = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const db_1 = __importDefault(require("../config/db"));
const apiError_1 = require("../utils/apiError");
const getAllUsers = async () => {
    return db_1.default.user.findMany({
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
exports.getAllUsers = getAllUsers;
const getUserById = async (actor, userId) => {
    if (actor.role !== "Admin" && actor.userId !== userId) {
        throw new apiError_1.ApiError(403, "Not authorized to view this user.");
    }
    const user = await db_1.default.user.findUnique({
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
        throw new apiError_1.ApiError(404, "User not found.");
    }
    return user;
};
exports.getUserById = getUserById;
const updateUser = async (actor, userId, payload) => {
    if (actor.role !== "Admin" && actor.userId !== userId) {
        throw new apiError_1.ApiError(403, "Not authorized to update this user.");
    }
    const data = {
        name: payload.name,
        email: payload.email,
    };
    if (payload.password) {
        data.password = await bcrypt_1.default.hash(payload.password, 12);
    }
    const user = await db_1.default.user.update({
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
exports.updateUser = updateUser;
const deleteUser = async (userId) => {
    await db_1.default.user.delete({ where: { id: userId } });
};
exports.deleteUser = deleteUser;
const changeUserRole = async (userId, role) => {
    if (!role) {
        throw new apiError_1.ApiError(400, "Role is required.");
    }
    return db_1.default.user.update({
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
exports.changeUserRole = changeUserRole;
const getUserNotifications = async (actor, userId) => {
    if (actor.role !== "Admin" && actor.userId !== userId) {
        throw new apiError_1.ApiError(403, "Not authorized to view notifications.");
    }
    return db_1.default.notification.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
    });
};
exports.getUserNotifications = getUserNotifications;
const markNotificationRead = async (actor, userId, notificationId) => {
    if (actor.role !== "Admin" && actor.userId !== userId) {
        throw new apiError_1.ApiError(403, "Not authorized to update this notification.");
    }
    const notification = await db_1.default.notification.findUnique({
        where: { id: notificationId },
    });
    if (!notification || notification.userId !== userId) {
        throw new apiError_1.ApiError(404, "Notification not found.");
    }
    return db_1.default.notification.update({
        where: { id: notificationId },
        data: { read: true },
    });
};
exports.markNotificationRead = markNotificationRead;
