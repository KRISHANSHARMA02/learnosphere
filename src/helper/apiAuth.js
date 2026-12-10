import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { auth } from "@/src/auth";

/**
 * Verifies the NextAuth session for Next.js App Router API routes,
 * optionally checks that `expectedEmail` matches the signed-in user's email,
 * and returns a short-lived Bearer JWT for forwarding to the backend.
 */
export async function requireSessionAuth(req, expectedEmail) {
  const session = await auth();
  const sessionEmail = session?.user?.email;

  if (!sessionEmail) {
    return {
      error: NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      ),
    };
  }

  if (
    expectedEmail &&
    String(expectedEmail).trim().toLowerCase() !==
      String(sessionEmail).trim().toLowerCase()
  ) {
    return {
      error: NextResponse.json(
        { success: false, message: "Forbidden" },
        { status: 403 }
      ),
    };
  }

  const secret =
    process.env.JWT_SECRET ||
    process.env.JWT_SECRET_KEY ||
    process.env.NEXTAUTH_SECRET;
  const authHeader = secret
    ? `Bearer ${jwt.sign({ email: sessionEmail }, secret, { expiresIn: "15m" })}`
    : req?.headers?.get("authorization") || "";

  return { sessionEmail, authHeader };
}
