import * as Sentry from "@sentry/nextjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { z } from "zod";
import { getOAuthClient } from "@/lib/auth/core/oauth/base";
import { createUserSession } from "@/lib/auth/core/session/create-remove-session";
import { AUTH_SUCCESS_REDIRECT } from "@/lib/auth/routes";
import { oAuthProviders } from "@/lib/schema/auth";
import { linkOrRegisterUserWithProvider } from "@/server/services/account";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ provider: string }> },
) {
  const { provider: rawProvider } = await params;
  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");
  const provider = z.enum(oAuthProviders).parse(rawProvider);

  if (typeof code !== "string" || typeof state !== "string") {
    redirect(
      `/sign-in?OAuthError=${encodeURIComponent("Connection failed, please try again.")}`,
    );
  }

  const oAuthClient = getOAuthClient(provider);
  try {
    const oAuthUser = await oAuthClient.fetchUser(code, state, await cookies());
    const user = await linkOrRegisterUserWithProvider(provider, oAuthUser);
    await createUserSession({ id: user._id, role: "user" }, await cookies());
  } catch (error) {
    console.error(error);
    Sentry.captureException(error);
    redirect(
      `/sign-in?OAuthError=${encodeURIComponent("Failed to connect, please try again.")}`,
    );
  }

  redirect(AUTH_SUCCESS_REDIRECT);
}
