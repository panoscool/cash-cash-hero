import dbConnect from "@/config/db-connect";
import { getOAuthClient } from "@/lib/auth/core/oauth/base";
import { createUserSession } from "@/lib/auth/core/session/create-remove-session";
import { AUTH_SUCCESS_REDIRECT } from "@/lib/auth/routes";
import { oAuthProviders } from "@/lib/schema/auth";
import AccountModel from "@/server/models/account";
import UserModel from "@/server/models/user";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NextRequest } from "next/server";
import { z } from "zod";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ provider: string }> }
) {
  const { provider: rawProvider } = await params;
  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");
  const provider = z.enum(oAuthProviders).parse(rawProvider);

  if (typeof code !== "string" || typeof state !== "string") {
    redirect(`/sign-in?oauthError=${encodeURIComponent("Failed to connect. Please try again.")}`);
  }

  const oAuthClient = getOAuthClient(provider);
  try {
    await dbConnect();

    const oAuthUser = await oAuthClient.fetchUser(code, state, await cookies());
    const user = await connectUserToAccount(oAuthUser, provider);
    await createUserSession({ id: user.id, role: "admin" }, await cookies());
  } catch (error) {
    console.error(error);
    redirect(`/sign-in?oauthError=${encodeURIComponent("Failed to connect. Please try again.")}`);
  }

  redirect(AUTH_SUCCESS_REDIRECT);
}

async function connectUserToAccount(
  { id, email, name }: { id: string; email: string; name: string },
  provider: string
) {
  let user = await UserModel.findOne({ email }, { _id: 1, role: 1 });
  let isNewUser = false;

  if (!user) {
    const createdUsers = await UserModel.create([{ email, name }]);
    user = createdUsers[0];
    isNewUser = true;
  }

  try {
    await AccountModel.updateOne(
      { provider, provider_account_id: id, user_id: user._id },
      { provider, provider_account_id: id, user_id: user._id },
      { upsert: true }
    );
    return user;
  } catch (error) {
    // rollback if user was just created and account creation failed
    if (isNewUser) {
      await UserModel.deleteOne({ _id: user._id });
    }
    throw error;
  }
}
