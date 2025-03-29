import { generateHexString } from "../crypto-utils";
import { Cookies, deleteCookie, getCookie, setCookie, UserSession } from "../cookies";
import { deleteUserSession, setUserSession } from "./getters-and-setters";

export async function createUserSession(user: UserSession, cookies: Pick<Cookies, "set">) {
  const sessionId = generateHexString(512);
  await setUserSession(sessionId, user);
  setCookie(sessionId, cookies);
}

export async function removeUserSession(cookies: Pick<Cookies, "get" | "delete">) {
  const sessionId = getCookie(cookies);
  if (sessionId == null) return null;

  await deleteUserSession(sessionId);
  deleteCookie(cookies);
}
