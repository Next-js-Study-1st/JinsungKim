const protectedPaths = ["/feed", "/explore", "/notifications", "/bookmarks", "/create", "/post", "/user"];
const publicOnlyPaths = ["/login", "/signup"];

export function isProtectedPath(pathname: string) {
  return protectedPaths.some((path) => pathname === path || pathname.startsWith(`${path}/`));
}

export function isPublicOnlyPath(pathname: string) {
  return publicOnlyPaths.some((path) => pathname === path || pathname.startsWith(`${path}/`));
}
