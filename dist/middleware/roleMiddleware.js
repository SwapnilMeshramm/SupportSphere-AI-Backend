"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorizeRoles = void 0;
const apiError_1 = require("../utils/apiError");
const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        const userRole = req.user?.role;
        if (!userRole) {
            throw new apiError_1.ApiError(401, "User role missing from request.");
        }
        if (!allowedRoles.includes(userRole)) {
            throw new apiError_1.ApiError(403, "You do not have permission to access this resource.");
        }
        next();
    };
};
exports.authorizeRoles = authorizeRoles;
