import { cookies } from "next/headers";
import { OPS_COOKIE, verifySession, type SessionPayload } from "./session";

// Server-side session reader for layouts, pages, and actions.
export async function getCurrentUser(): Promise<SessionPayload | null> {
  const store = await cookies();
  const token = store.get(OPS_COOKIE)?.value;
  return verifySession(token);
}
