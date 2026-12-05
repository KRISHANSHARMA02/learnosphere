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
      body: JSON.stringify({ email: sessionEmail }),
    });

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: error.message || "Something went wrong" },
      { status: 500 }
    );
  }
}
