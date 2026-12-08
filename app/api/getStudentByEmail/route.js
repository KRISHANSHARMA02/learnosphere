import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { auth } from "@/src/auth";
import { webBackendFetch } from "@/src/helper/webbackend_api";

export async function POST(req) {
  try {
    const session = await auth();
    const sessionEmail = session?.user?.email;

    if (!sessionEmail) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    let bodyEmail;
    try {
      const body = await req.json();
      bodyEmail = body?.gmail || body?.email;
    } catch {
      bodyEmail = undefined;
    }

    if (
      bodyEmail &&
      bodyEmail.trim().toLowerCase() !== sessionEmail.trim().toLowerCase()
    ) {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    const secret =
      process.env.JWT_SECRET ||
      process.env.JWT_SECRET_KEY ||
      process.env.NEXTAUTH_SECRET;
    const authHeader = secret
      ? `Bearer ${jwt.sign({ email: sessionEmail }, secret, { expiresIn: "15m" })}`
      : req.headers.get("authorization");

    const data = await webBackendFetch("/api/route/getStudentByEmail", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(authHeader ? { Authorization: authHeader } : {}),
      },
      body: JSON.stringify({ gmail: sessionEmail, email: sessionEmail }),
    });

    if (data?.success === false || !data?.registrationNumber) {
      return NextResponse.json(
        { message: data?.error || data?.message || "Student not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    const msg = error?.message || "Something went wrong";
    const statusMatch = msg.match(/^Backend error:\s*(\d{3})\b/);
    const statusCode = statusMatch ? parseInt(statusMatch[1], 10) : 500;
    return NextResponse.json({ message: msg }, { status: statusCode });
  }
}
