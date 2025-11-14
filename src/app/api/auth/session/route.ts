import { type NextRequest, NextResponse } from "next/server";
import { updateUserSessionExpiration } from "@/lib/auth/core/session/update-session-expiration";

export async function POST(request: NextRequest) {
  const sessionId = request.cookies.get("session-id")?.value;

  if (!sessionId) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  try {
    await updateUserSessionExpiration({
      get: (key) => request.cookies.get(key),
      set: (key, value, options) =>
        request.cookies.set({ name: key, value, ...options }),
    });

    return new NextResponse(null, { status: 204 });
  } catch (err) {
    console.error("Session extension failed:", err);
    return new NextResponse("Session extension failed", { status: 500 });
  }
}
