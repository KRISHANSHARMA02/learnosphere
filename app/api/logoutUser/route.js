import { NextResponse } from "next/server";
import { webBackendFetch } from "@/src/helper/webbackend_api";
import { requireSessionAuth } from "@/src/helper/apiAuth";

export async function POST(req) {
  try {
    let bodyEmail;
    try {
      const body = await req.json();
      bodyEmail = body?.studentEmail;
    } catch {
      bodyEmail = undefined;
    }

    const authResult = await requireSessionAuth(req, bodyEmail);
    if (authResult.error) return authResult.error;

    const studentEmail = authResult.sessionEmail;

    const data = await webBackendFetch(
      "/api/route/record-logout-activity-student",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(authResult.authHeader
            ? { Authorization: authResult.authHeader }
            : {}),
        },
        body: JSON.stringify({ studentEmail }),
      }
    );

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: error.message || "Something went wrong" },
      { status: 500 }
    );
  }
}
