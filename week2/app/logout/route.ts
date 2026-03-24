import { NextResponse } from "next/server";
import { authCookieKey } from "@/lib/auth";

export async function GET(request: Request) {
  const response = NextResponse.redirect(new URL("/login", request.url));
  response.cookies.delete(authCookieKey);
  return response;
}
