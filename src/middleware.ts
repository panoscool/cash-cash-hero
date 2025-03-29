import { NextResponse, type NextRequest } from "next/server";
import { updateUserSessionExpiration } from "./lib/auth/core/session/update-session-expiration";
import { publicRoutes } from "./lib/auth/routes";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const response = NextResponse.next();

  if (publicRoutes.includes(pathname)) {
    return response;
  }

  await updateUserSessionExpiration({
    set: (key, value, options) => {
      response.cookies.set({ ...options, name: key, value });
    },
    get: (key) => request.cookies.get(key),
  });

  return response;
}
