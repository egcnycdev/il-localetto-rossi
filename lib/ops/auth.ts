// In-memory demo users for the /ops console. No external DB.
// Credentials are intentionally displayed on the login screen — this is a
// SAMPLE/DEMO operator console, not a production system.
import type { Role } from "./session";

export interface OpsUser {
  email: string;
  password: string; // demo-only plaintext; fine for a sample console
  name: string;
  role: Role;
}

export const OPS_USERS: OpsUser[] = [
  { email: "owner@illocalettorossi.com", password: "rossi-owner", name: "Rosa Marino", role: "owner" },
  { email: "manager@illocalettorossi.com", password: "rossi-manager", name: "Dario Greco", role: "manager" },
  { email: "staff@illocalettorossi.com", password: "rossi-staff", name: "Lucia Ferri", role: "staff" },
];

// Shown on the login screen so the demo is usable.
export const DEMO_CREDENTIALS = OPS_USERS.map((u) => ({
  role: u.role,
  email: u.email,
  password: u.password,
  name: u.name,
}));

export function authenticate(email: string, password: string): OpsUser | null {
  const normalized = email.trim().toLowerCase();
  const user = OPS_USERS.find((u) => u.email.toLowerCase() === normalized);
  if (!user || user.password !== password) return null;
  return user;
}
