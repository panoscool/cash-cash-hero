import { redisClient } from "@/config/redis";
import {
  type Cookies,
  getCookie,
  SESSION_EXPIRATION_SECONDS,
  sessionSchema,
  type UserSession,
} from "../cookies";

export async function getUserSessionById(sessionId: string) {
  const rawUser = await redisClient.get(`session:${sessionId}`);

  const { success, data: user } = sessionSchema.safeParse(rawUser);

  return success ? user : null;
}

export function getUserFromSession(cookies: Pick<Cookies, "get">) {
  const sessionId = getCookie(cookies);
  if (sessionId == null) return null;

  return getUserSessionById(sessionId);
}

export async function setUserSession(sessionId: string, user: UserSession) {
  await redisClient.set(`session:${sessionId}`, sessionSchema.parse(user), {
    ex: SESSION_EXPIRATION_SECONDS,
  });
}

export async function deleteUserSession(sessionId: string) {
  await redisClient.del(`session:${sessionId}`);
}
