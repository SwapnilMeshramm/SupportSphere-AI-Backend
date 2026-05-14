import jwt, { SignOptions } from "jsonwebtoken";
import { JwtPayload } from "../types";

const secret = process.env.JWT_SECRET || "supportSphereSecret";
const expiresIn = process.env.JWT_EXPIRES_IN || "1d";

export const generateToken = (payload: JwtPayload) => {
  const options: SignOptions = { expiresIn: expiresIn as any };
  return jwt.sign(payload, secret, options);
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, secret) as JwtPayload;
};
