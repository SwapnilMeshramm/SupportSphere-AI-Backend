"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUser = exports.registerUser = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const db_1 = __importDefault(require("../config/db"));
const apiError_1 = require("../utils/apiError");
const generateToken_1 = require("../utils/generateToken");
const registerUser = async (payload) => {
    const { name, email, password } = payload;
    if (!name || !email || !password) {
        throw new apiError_1.ApiError(400, "Name, email, and password are required.");
    }
    const existingUser = await db_1.default.user.findUnique({
        where: { email },
    });
    if (existingUser) {
        throw new apiError_1.ApiError(400, "A user with this email already exists.");
    }
    const hashedPassword = await bcrypt_1.default.hash(password, 12);
    const user = await db_1.default.user.create({
        data: {
            name,
            email,
            password: hashedPassword,
            role: "Customer",
        },
    });
    const token = (0, generateToken_1.generateToken)({
        userId: user.id,
        email: user.email,
        role: user.role,
    });
    const safeUser = { ...user, password: undefined };
    return { user: safeUser, token };
};
exports.registerUser = registerUser;
const loginUser = async (payload) => {
    const { email, password } = payload;
    if (!email || !password) {
        throw new apiError_1.ApiError(400, "Email and password are required.");
    }
    const user = await db_1.default.user.findUnique({
        where: { email },
    });
    if (!user) {
        throw new apiError_1.ApiError(401, "Invalid email or password.");
    }
    const isPasswordValid = await bcrypt_1.default.compare(password, user.password);
    if (!isPasswordValid) {
        throw new apiError_1.ApiError(401, "Invalid email or password.");
    }
    const token = (0, generateToken_1.generateToken)({
        userId: user.id,
        email: user.email,
        role: user.role,
    });
    const safeUser = { ...user, password: undefined };
    return { user: safeUser, token };
};
exports.loginUser = loginUser;
