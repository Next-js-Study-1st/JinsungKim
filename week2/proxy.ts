import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isProtectedPath, isPublicOnlyPath } from "@/app/proxy";
import { authCookieKey } from "@/lib/auth";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAuthenticated = Boolean(request.cookies.get(authCookieKey)?.value);

  if (isProtectedPath(pathname) && !isAuthenticated) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (isPublicOnlyPath(pathname) && isAuthenticated) {
    return NextResponse.redirect(new URL("/feed", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/feed/:path*", "/explore/:path*", "/notifications/:path*", "/bookmarks/:path*", "/create/:path*", "/post/:path*", "/user/:path*", "/login", "/signup"],
};
