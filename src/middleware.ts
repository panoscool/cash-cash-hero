import { NextResponse, type NextRequest } from "next/server";
import { updateUserSessionExpiration } from "./lib/auth/core/session/update-session-expiration";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const response = NextResponse.next();

  // Skip specific API routes
  if (pathname.startsWith("/api/auth") || pathname.startsWith("/api/user")) {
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

export const config = {
  matcher: ["/dashboard/:path*", "/groups/:path*", "/settings/:path*", "/api/:path*"],
};
