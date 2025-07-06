import { Cookies, getCookie, UserSession } from "../cookies";
import { setUserSession } from "./getters-and-setters";

export async function updateUserSessionData(user: UserSession, cookies: Pick<Cookies, "get">) {
  const sessionId = getCookie(cookies);
  if (sessionId == null) return null;

  await setUserSession(sessionId, user);
}

export async function updateSession(cookies: string | null) {
  return await fetch(`${process.env.NEXT_PUBLIC_BASE_URL!}/api/session`, {
    method: "POST",
    headers: { cookie: cookies ?? "" },
  });
}
