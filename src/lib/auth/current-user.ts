import { getUserById } from "@/server/services/user";
import { cookies } from "next/headers";
import { cache } from "react";
import { getUserFromSession } from "./core/session/getters-and-setters";
import { TUser } from "../types/user";
import dbConnect from "@/config/db-connect";
import { redirect } from "next/navigation";

type User = Exclude<Awaited<ReturnType<typeof getUserFromSession>>, undefined | null>;
export type FullUser = Omit<TUser, "preferences">;

function _getCurrentUser(options: {
  withFullUser: true;
  withRedirect: boolean;
}): Promise<FullUser | null>;
function _getCurrentUser(options?: {
  withFullUser?: false;
  withRedirect?: boolean;
}): Promise<User | null>;
async function _getCurrentUser({ withFullUser = false, withRedirect = false } = {}) {
  const user = await getUserFromSession(await cookies());

  if (user == null) {
    if (withRedirect) {
      return redirect("/sign-in");
    }

    return null;
  }

  if (withFullUser) {
    // Get user from database
    await dbConnect();

    const fullUser = await getUserById(user.id);

    // This should never happen
    if (fullUser == null) throw new Error("User not found in database");

    return {
      id: fullUser._id?.toString(),
      email: fullUser.email,
      name: fullUser.name,
      picture: fullUser.picture,
    };
  }

  return user;
}

export const getCurrentUser = cache(_getCurrentUser);
