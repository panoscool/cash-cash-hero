import { type Cookies, getCookie, type UserSession } from "../cookies";
import { setUserSession } from "./getters-and-setters";

export async function updateUserSessionData(
  user: UserSession,
  cookies: Pick<Cookies, "get">,
) {
  const sessionId = getCookie(cookies);
  if (sessionId == null) return null;

  await setUserSession(sessionId, user);
}
