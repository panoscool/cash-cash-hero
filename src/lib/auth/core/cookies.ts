import { z } from "zod";

const COOKIE_SESSION_KEY = "session-id";
// Seven days in seconds
export const SESSION_EXPIRATION_SECONDS = 60 * 60 * 24 * 7;

export const sessionSchema = z.object({
  id: z.string(),
  role: z.enum(["user", "admin"]),
});

export type UserSession = z.infer<typeof sessionSchema>;

export type Cookies = {
  set: (
    key: string,
    value: string,
    options: {
      secure?: boolean;
      httpOnly?: boolean;
      sameSite?: "strict" | "lax";
      expires?: number;
    },
  ) => void;
  get: (key: string) => { name: string; value: string } | undefined;
  delete: (key: string) => void;
};

export function setCookie(sessionId: string, cookies: Pick<Cookies, "set">) {
  cookies.set(COOKIE_SESSION_KEY, sessionId, {
    secure: true,
    httpOnly: true,
    sameSite: "lax",
    expires: Date.now() + SESSION_EXPIRATION_SECONDS * 1000,
  });
}

export function getCookie(cookies: Pick<Cookies, "get">) {
  return cookies.get(COOKIE_SESSION_KEY)?.value;
}

export function deleteCookie(cookies: Pick<Cookies, "delete">) {
  cookies.delete(COOKIE_SESSION_KEY);
}
