import { ENV } from "@config/env";
import jwt, { JwtPayload as BaseJwtPayload, SignOptions } from "jsonwebtoken";

export interface JwtPayload extends BaseJwtPayload {
  sub: string;
  [key: string]: any;
}

export const signJwt = (
  payload: object,
  subject: string,
  expiresIn: any = ENV.JWT_EXPIRES_IN || "7d",
): string => {
  const secret = ENV.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET is not defined");

  const options: SignOptions = { subject, expiresIn };

  return jwt.sign(payload, secret, options);
};

export const verifyJwt = (token: string): JwtPayload => {
  if (!ENV.JWT_SECRET) throw new Error("JWT_SECRET is not defined in environment variables");
  try {
    return jwt.verify(token, ENV.JWT_SECRET) as JwtPayload;
  } catch (err) {
    throw new Error("Invalid or expired token");
  }
};
