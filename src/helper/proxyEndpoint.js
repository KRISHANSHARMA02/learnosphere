const OBFUSCATION_KEY = "ls-proxy-v1";

function toBase64Url(bytes) {
  if (typeof Buffer !== "undefined") {
    return Buffer.from(bytes)
      .toString("base64")
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");
  }
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str) {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
  if (typeof Buffer !== "undefined") {
    return new Uint8Array(Buffer.from(padded, "base64"));
  }
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function xorBytes(bytes) {
  const keyBytes = new TextEncoder().encode(OBFUSCATION_KEY);
  const out = new Uint8Array(bytes.length);
  for (let i = 0; i < bytes.length; i++) {
    out[i] = bytes[i] ^ keyBytes[i % keyBytes.length];
  }
  return out;
}

/**
 * Encodes a backend path (e.g. "/api/route/getTeacherByEmail") into an opaque
 * proxy path ("ep/<token>") so raw backend endpoints are hidden in browser URLs.
 */
export function encodeProxyPath(endpoint = "") {
  const clean = String(endpoint).replace(/^\/+/, "");
  if (!clean) return "";
  const [pathOnly, query = ""] = clean.split("?");
  const encoded = toBase64Url(xorBytes(new TextEncoder().encode(pathOnly)));
  return query ? `ep/${encoded}?${query}` : `ep/${encoded}`;
}

/**
 * Decodes an opaque proxy path segment array (["ep", "<token>"]) back to the
 * real backend path. Returns null if the path is not an encoded "ep/" path.
 */
export function decodeProxyPath(segments = []) {
  if (!Array.isArray(segments) || segments.length !== 2 || segments[0] !== "ep") {
    return null;
  }
  try {
    const decoded = new TextDecoder().decode(xorBytes(fromBase64Url(segments[1])));
    return decoded.replace(/^\/+/, "");
  } catch {
    return null;
  }
}
