"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const apiError_1 = require("../utils/apiError");
const errorHandler = (err, _req, res, _next) => {
    const statusCode = err instanceof apiError_1.ApiError ? err.statusCode : 500;
    const message = err.message || "Internal server error";
    res.status(statusCode).json({
        success: false,
        error: {
            message,
            details: err instanceof apiError_1.ApiError ? undefined : err,
        },
    });
};
exports.errorHandler = errorHandler;
