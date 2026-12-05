import jwt from "jsonwebtoken";
import { auth } from "@/src/auth";
import { webBackendFetch } from "@/src/helper/webbackend_api";

/**
 * Fetches the authenticated student's profile from the backend on the server.
 * Signs a short-lived Bearer token matching `authUser` middleware.
 */
export async function getStudentBySession() {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) return null;

  const secret =
    process.env.JWT_SECRET ||
    process.env.JWT_SECRET_KEY ||
    process.env.NEXTAUTH_SECRET;
  const headers = {};
  if (secret) {
    const token = jwt.sign({ email }, secret, { expiresIn: "15m" });
    headers.Authorization = `Bearer ${token}`;
  }

  const userData = await webBackendFetch("/api/route/getStudentByEmail", {
    method: "POST",
    headers,
    body: JSON.stringify({ gmail: email }),
    cache: "no-store",
  });

  if (!userData || userData.success === false || userData.message) {
    return null;
  }
  return userData;
}
