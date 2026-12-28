import "server-only";
import { cookies } from "next/headers";
import { getUserBySessionToken, type ClientUser } from "./store";

export const SESSION_COOKIE = "nm_session";

export async function getCurrentUser(): Promise<ClientUser | null> {
  const jar = await cookies();
  return getUserBySessionToken(jar.get(SESSION_COOKIE)?.value);
}
