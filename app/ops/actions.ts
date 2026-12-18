"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { authenticate } from "@/lib/ops/auth";
import { OPS_COOKIE, OPS_SESSION_MAX_AGE, signSession } from "@/lib/ops/session";

export interface LoginState {
  error?: string;
}

function safeNext(next: FormDataEntryValue | null): string {
  const value = typeof next === "string" ? next : "";
  // Only allow internal /ops paths; never an open redirect.
  if (value.startsWith("/ops") && !value.startsWith("/ops/login")) return value;
  return "/ops";
}

export async function loginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const next = safeNext(formData.get("next"));

  const user = authenticate(email, password);
  if (!user) {
    return { error: "Incorrect email or password. Check the demo credentials below." };
  }

  const token = await signSession({
    email: user.email,
    name: user.name,
    role: user.role,
    iat: Math.floor(Date.now() / 1000),
  });

  const store = await cookies();
  store.set(OPS_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/ops",
    maxAge: OPS_SESSION_MAX_AGE,
  });

  redirect(next);
}

export async function logoutAction(): Promise<void> {
  const store = await cookies();
  store.delete(OPS_COOKIE);
  redirect("/ops/login");
}
