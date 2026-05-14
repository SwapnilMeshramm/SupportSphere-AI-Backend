"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = void 0;
const generateToken_1 = require("../utils/generateToken");
const apiError_1 = require("../utils/apiError");
const authMiddleware = (req, res, next) => {
    try {
        const authorization = req.headers.authorization;
        if (!authorization || !authorization.startsWith("Bearer ")) {
            throw new apiError_1.ApiError(401, "Authentication token missing.");
        }
        const token = authorization.split(" ")[1];
        const decoded = (0, generateToken_1.verifyToken)(token);
        req.user = decoded;
        next();
    }
    catch (error) {
        next(error);
    }
};
exports.authMiddleware = authMiddleware;
