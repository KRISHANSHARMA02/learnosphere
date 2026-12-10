import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { auth } from "@/src/auth";
import { decodeProxyPath } from "@/src/helper/proxyEndpoint";

const BACKEND_BASE_URL = (process.env.WEB_BACKEND_URL || "").replace(/\/+$/, "");

async function proxyRequest(req, context) {
  if (!BACKEND_BASE_URL) {
    return NextResponse.json(
      { success: false, message: "WEB_BACKEND_URL is not configured" },
      { status: 500 }
    );
  }

  const { path = [] } = await context.params;
  const decodedPath = decodeProxyPath(path);
  const targetPath = decodedPath ?? (Array.isArray(path) ? path.join("/") : path);
  if (!targetPath || targetPath.includes("..") || /^https?:\/\//i.test(targetPath)) {
    return NextResponse.json(
      { success: false, message: "Invalid proxy path" },
      { status: 400 }
    );
  }
  const search = req.nextUrl?.search || "";
  const targetUrl = `${BACKEND_BASE_URL}/${targetPath}${search}`;

  const session = await auth();
  const headers = new Headers();

  const contentType = req.headers.get("content-type");
  if (contentType) headers.set("content-type", contentType);

  const incomingAuth = req.headers.get("authorization");
  if (session?.user?.email) {
    const secret =
      process.env.JWT_SECRET ||
      process.env.JWT_SECRET_KEY ||
      process.env.NEXTAUTH_SECRET;
    if (secret) {
      let payload = { email: session.user.email };
      try {
        const baseToken = jwt.sign(payload, secret, { expiresIn: "1m" });
        const userRes = await fetch(
          `${BACKEND_BASE_URL}/api/route/checkUserFromSession`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${baseToken}`,
            },
            body: JSON.stringify({ email: session.user.email }),
          }
        );
        if (userRes.ok) {
          const userData = await userRes.json();
          if (userData?.user?.registrationNumber) {
            payload.registrationNumber = userData.user.registrationNumber;
          }
          if (userData?.user?.countryIso) {
            payload.countryIso = userData.user.countryIso;
          }
          if (userData?.user?.role || userData?.role) {
            payload.role = userData?.user?.role || userData?.role;
          }
        }
      } catch {
        // Fallback to email-only payload
      }
      const signed = jwt.sign(payload, secret, { expiresIn: "15m" });
      headers.set("authorization", `Bearer ${signed}`);
    }
  } else if (incomingAuth) {
    headers.set("authorization", incomingAuth);
  }

  const init = {
    method: req.method,
    headers,
  };

  if (req.method !== "GET" && req.method !== "HEAD") {
    init.body = await req.text();
  }

  const upstream = await fetch(targetUrl, init);
  const body = await upstream.text();

  return new NextResponse(body, {
    status: upstream.status,
    headers: {
      "content-type": upstream.headers.get("content-type") || "application/json",
    },
  });
}

export const GET = proxyRequest;
export const POST = proxyRequest;
export const PUT = proxyRequest;
export const PATCH = proxyRequest;
export const DELETE = proxyRequest;
