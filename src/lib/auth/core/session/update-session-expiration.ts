import "server-only";

import { type Cookies, getCookie, setCookie } from "../cookies";
import { getUserSessionById, setUserSession } from "./getters-and-setters";

export async function updateUserSessionExpiration(
  cookies: Pick<Cookies, "get" | "set">,
) {
  const sessionId = getCookie(cookies);
  if (sessionId == null) return null;

  const user = await getUserSessionById(sessionId);
  if (user == null) return;

  await setUserSession(sessionId, user);
  setCookie(sessionId, cookies);
}
