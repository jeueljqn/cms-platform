import { NextResponse } from "next/server";

/**
 * Wraps a NextResponse or Response with CORS headers.
 * Ensures cross-origin requests (e.g. from Astro frontend) work properly.
 */
export function withCors(response: Response | NextResponse): NextResponse {
  const res = new NextResponse(response.body, response);
  res.headers.set("Access-Control-Allow-Origin", "*");
  res.headers.set(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, PATCH, DELETE, OPTIONS"
  );
  res.headers.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.headers.set("Access-Control-Allow-Credentials", "true");
  return res;
}

/**
 * Utility to handle preflight OPTIONS requests quickly.
 */
export function handleOptions(): NextResponse {
  const res = new NextResponse(null, { status: 204 });
  res.headers.set("Access-Control-Allow-Origin", "*");
  res.headers.set(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, PATCH, DELETE, OPTIONS"
  );
  res.headers.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.headers.set("Access-Control-Allow-Credentials", "true");
  return res;
}
