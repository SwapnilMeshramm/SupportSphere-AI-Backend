"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.markNotificationRead = exports.getUserNotifications = exports.changeUserRole = exports.deleteUser = exports.updateUser = exports.getUserById = exports.getAllUsers = void 0;
const userService = __importStar(require("../services/userService"));
const responseHandler_1 = require("../utils/responseHandler");
const getAllUsers = async (_req, res, next) => {
    try {
        const users = await userService.getAllUsers();
        (0, responseHandler_1.sendSuccess)(res, 200, "Users retrieved successfully", { users });
    }
    catch (error) {
        next(error);
    }
};
exports.getAllUsers = getAllUsers;
const getUserById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const actor = req.user;
        const user = await userService.getUserById(actor, Number(id));
        (0, responseHandler_1.sendSuccess)(res, 200, "User retrieved successfully", { user });
    }
    catch (error) {
        next(error);
    }
};
exports.getUserById = getUserById;
const updateUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        const actor = req.user;
        const user = await userService.updateUser(actor, Number(id), req.body);
        (0, responseHandler_1.sendSuccess)(res, 200, "User updated successfully", { user });
    }
    catch (error) {
        next(error);
    }
};
exports.updateUser = updateUser;
const deleteUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        await userService.deleteUser(Number(id));
        (0, responseHandler_1.sendSuccess)(res, 200, "User deleted successfully");
    }
    catch (error) {
        next(error);
    }
};
exports.deleteUser = deleteUser;
const changeUserRole = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { role } = req.body;
        const user = await userService.changeUserRole(Number(id), role);
        (0, responseHandler_1.sendSuccess)(res, 200, "User role updated successfully", { user });
    }
    catch (error) {
        next(error);
    }
};
exports.changeUserRole = changeUserRole;
const getUserNotifications = async (req, res, next) => {
    try {
        const { id } = req.params;
        const actor = req.user;
        const notifications = await userService.getUserNotifications(actor, Number(id));
        (0, responseHandler_1.sendSuccess)(res, 200, "Notifications retrieved successfully", {
            notifications,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getUserNotifications = getUserNotifications;
const markNotificationRead = async (req, res, next) => {
    try {
        const { id, notificationId } = req.params;
        const actor = req.user;
        const notification = await userService.markNotificationRead(actor, Number(id), Number(notificationId));
        (0, responseHandler_1.sendSuccess)(res, 200, "Notification marked as read", { notification });
    }
    catch (error) {
        next(error);
    }
};
exports.markNotificationRead = markNotificationRead;
