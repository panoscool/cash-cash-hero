import { z } from "zod";
import { env } from "@/config/env";
import { OAuthClient } from "./base";

export function createGoogleOAuthClient() {
  return new OAuthClient({
    provider: "google",
    clientId: env.GOOGLE_CLIENT_ID,
    clientSecret: env.GOOGLE_CLIENT_SECRET,
    scopes: ["openid", "email", "profile"],
    urls: {
      auth: "https://accounts.google.com/o/oauth2/v2/auth",
      token: "https://oauth2.googleapis.com/token",
      user: "https://www.googleapis.com/oauth2/v2/userinfo",
    },
    userInfo: {
      schema: z.object({
        id: z.string(),
        email: z.email(),
        name: z.string().nullable().optional(),
        given_name: z.string().nullable().optional().prefault("New"),
        family_name: z.string().nullable().optional().prefault("User"),
        picture: z.url().optional(),
      }),
      parser: (user) => ({
        id: user.id.toString(),
        name: user.name ?? `${user.given_name} ${user.family_name}`,
        email: user.email,
        picture: user.picture,
      }),
    },
  });
}
