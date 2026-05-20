import bcrypt from "bcrypt";
import prisma from "../config/db";
import { ApiError } from "../utils/apiError";
import { generateToken } from "../utils/generateToken";
import { JwtPayload, Role } from "../types";

interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  role?: Role;
}

interface LoginPayload {
  email: string;
  password: string;
}

export const registerUser = async (payload: RegisterPayload) => {
  const { name, email, password } = payload;

  if (!name || !email || !password) {
    throw new ApiError(400, "Name, email, and password are required.");
  }

  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    throw new ApiError(400, "A user with this email already exists.");
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
      role: "Customer",
    },
  });

  const token = generateToken({
    userId: user.id,
    email: user.email,
    role: user.role,
  });

  const safeUser = { ...user, password: undefined };

  return { user: safeUser, token };
};

export const loginUser = async (payload: LoginPayload) => {
  const { email, password } = payload;

  if (!email || !password) {
    throw new ApiError(400, "Email and password are required.");
  }

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new ApiError(401, "Invalid email or password.");
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid email or password.");
  }

  const token = generateToken({
    userId: user.id,
    email: user.email,
    role: user.role,
  });

  const safeUser = { ...user, password: undefined };

  return { user: safeUser, token };
};

interface CreateAdminPayload {
  name: string;
  email: string;
  password: string;
  setupKey?: string;
}

export const createAdmin = async (payload: CreateAdminPayload) => {
  const { name, email, password, setupKey } = payload;

  // Validate setup key from environment
  const ADMIN_SETUP_KEY = process.env.ADMIN_SETUP_KEY || "SetupAdmin@2026";

  if (setupKey !== ADMIN_SETUP_KEY) {
    throw new ApiError(403, "Invalid or missing admin setup key.");
  }

  if (!name || !email || !password) {
    throw new ApiError(400, "Name, email, and password are required.");
  }

  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    throw new ApiError(400, "A user with this email already exists.");
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const admin = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
      role: "Admin",
    },
  });

  const token = generateToken({
    userId: admin.id,
    email: admin.email,
    role: admin.role,
  });

  const safeAdmin = { ...admin, password: undefined };

  return { user: safeAdmin, token };
};
