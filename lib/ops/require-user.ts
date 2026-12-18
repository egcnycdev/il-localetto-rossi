import { redirect } from "next/navigation";
import { getCurrentUser } from "./current-user";
import type { SessionPayload } from "./session";

// Belt-and-suspenders guard for console pages (middleware already protects
// /ops/*, this re-verifies server-side).
export async function requireUser(): Promise<SessionPayload> {
  const user = await getCurrentUser();
  if (!user) redirect("/ops/login");
  return user;
}
