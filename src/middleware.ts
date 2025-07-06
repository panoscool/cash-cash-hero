import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const response = NextResponse.next();

  // Skip specific API routes
  if (pathname.startsWith("/api/auth")) {
    return response;
  }

  // Redirect to sign-in if the user is not authenticated
  if (!request.cookies.get("session-id")?.value) {
    const signInUrl = new URL("/sign-in", request.url);
    signInUrl.searchParams.set("callbackUrl", request.nextUrl.pathname);
    return NextResponse.redirect(signInUrl);
  }

  return response;
}

export const config = {
  matcher: ["/dashboard/:path*", "/groups/:path*", "/settings/:path*"],
};
