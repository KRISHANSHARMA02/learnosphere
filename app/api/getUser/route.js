import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { auth } from "@/src/auth";
import { webBackendFetch } from "@/src/helper/webbackend_api";

const ALLOWED_USER_FIELDS = [
  "id",
  "registrationNumber",
  "studentName",
  "name",
  "email",
  "gmail",
  "countryIso",
  "profileImage",
  "role",
  "is_approved",
];

function sanitizeUser(user) {
  if (!user || typeof user !== "object") return null;
  const safeUser = {};
  for (const field of ALLOWED_USER_FIELDS) {
    if (user[field] !== undefined) {
      safeUser[field] = user[field];
    }
  }
  return safeUser;
}

export async function POST(req) {
  try {
    const session = await auth();
    const sessionEmail = session?.user?.email;

    if (!sessionEmail) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    let bodyEmail;
    try {
      const body = await req.json();
      bodyEmail = body?.email;
    } catch {
      bodyEmail = undefined;
    }

    if (
      bodyEmail &&
      bodyEmail.trim().toLowerCase() !== sessionEmail.trim().toLowerCase()
    ) {
      return NextResponse.json(
        { message: "Forbidden" },
        { status: 403 }
      );
    }

    const secret =
      process.env.JWT_SECRET ||
      process.env.JWT_SECRET_KEY ||
      process.env.NEXTAUTH_SECRET;
    const authHeader = secret
      ? `Bearer ${jwt.sign({ email: sessionEmail }, secret, { expiresIn: "15m" })}`
      : req.headers.get("authorization");

    const data = await webBackendFetch(
      "/api/route/checkUserFromSession",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(authHeader ? { Authorization: authHeader } : {}),
        },
        body: JSON.stringify({ email: sessionEmail }),
      }
    );

    return NextResponse.json(
      {
        ...data,
        user: sanitizeUser(data?.user),
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: error.message || "Something went wrong" },
      { status: 500 }
    );
  }
}
