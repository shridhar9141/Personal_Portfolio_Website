import jwt from "jsonwebtoken";
import { NextRequest } from "next/server";

export function signToken(payload: { email: string }): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not defined in environment variables.");
  }
  return jwt.sign(payload, secret, { expiresIn: "7d" });
}

export function verifyToken(token: string): { email: string } | null {
  try {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error("JWT_SECRET is not defined in environment variables.");
    }
    const decoded = jwt.verify(token, secret) as { email: string };
    return decoded;
  } catch (error) {
    console.error("JWT Verification Error:", error);
    return null;
  }
}

export function getAuthTokenFromCookies(req: NextRequest): string | null {
  const tokenCookie = req.cookies.get("admin_token");
  return tokenCookie ? tokenCookie.value : null;
}

export function verifyAdminAuth(req: NextRequest): boolean {
  const token = getAuthTokenFromCookies(req);
  if (!token) return false;
  const decoded = verifyToken(token);
  return decoded !== null && decoded.email === process.env.ADMIN_EMAIL;
}
