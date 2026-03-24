import { cookies } from "next/headers";

const AUTH_COOKIE_KEY = "auth-token";

export async function isLoggedIn() {
  const cookieStore = await cookies();
  return Boolean(cookieStore.get(AUTH_COOKIE_KEY)?.value);
}

export const authCookieKey = AUTH_COOKIE_KEY;
