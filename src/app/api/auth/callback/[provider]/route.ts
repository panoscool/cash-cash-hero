import { getOAuthClient } from "@/lib/auth/core/oauth/base";
import { createUserSession } from "@/lib/auth/core/session";
import { oAuthProviders } from "@/lib/schema/auth";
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
    const oAuthUser = await oAuthClient.fetchUser(code, state, await cookies());
    const user = await connectUserToAccount(oAuthUser, provider);
    await createUserSession({ id: user.id, role: "admin" }, await cookies());
  } catch (error) {
    console.error(error);
    redirect(`/sign-in?oauthError=${encodeURIComponent("Failed to connect. Please try again.")}`);
  }

  redirect("/");
}

import AccountModel from "@/server/models/account";
import UserModel from "@/server/models/user";
import mongoose from "mongoose";

async function connectUserToAccount(
  { id, email, name }: { id: string; email: string; name: string },
  provider: string
) {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    let user = await UserModel.findOne({ email }, { _id: 1, role: 1 }).session(session);

    if (!user) {
      const createdUsers = await UserModel.create([{ email, name }], { session });
      user = createdUsers[0]; // Access the first element of the returned array
    }

    await AccountModel.updateOne(
      { provider, provider_account_id: id, user_id: user._id },
      { provider, provider_account_id: id, user_id: user._id },
      { upsert: true, session }
    );

    await session.commitTransaction();
    session.endSession();

    return user;
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
}
