"use client";

import { useActionState, useRef } from "react";
import { useFormStatus } from "react-dom";
import { loginAction, type LoginState } from "@/app/ops/actions";
import { DEMO_CREDENTIALS } from "@/lib/ops/auth";
import { ROLE_LABEL } from "@/lib/ops/rbac";
import { AlertIcon, InfoIcon } from "./icons";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="ops-btn ops-btn--primary" style={{ width: "100%" }} disabled={pending}>
      {pending ? "Signing in…" : "Sign in"}
    </button>
  );
}

export function LoginForm({ next }: { next: string }) {
  const [state, formAction] = useActionState<LoginState, FormData>(loginAction, {});
  const emailRef = useRef<HTMLInputElement>(null);
  const pwRef = useRef<HTMLInputElement>(null);

  const fill = (email: string, password: string) => {
    if (emailRef.current) emailRef.current.value = email;
    if (pwRef.current) pwRef.current.value = password;
    emailRef.current?.focus();
  };

  return (
    <>
      <form action={formAction} className="ops-login__form" noValidate>
        <input type="hidden" name="next" value={next} />

        {state.error && (
          <div className="ops-login__error" role="alert">
            <AlertIcon />
            <span>{state.error}</span>
          </div>
        )}

        <div>
          <label className="ops-login__label" htmlFor="ops-email">
            Email
          </label>
          <input
            ref={emailRef}
            id="ops-email"
            name="email"
            type="email"
            autoComplete="username"
            required
            className="ops-login__input"
            placeholder="owner@illocalettorossi.com"
          />
        </div>

        <div>
          <label className="ops-login__label" htmlFor="ops-password">
            Password
          </label>
          <input
            ref={pwRef}
            id="ops-password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className="ops-login__input"
            placeholder="••••••••"
          />
        </div>

        <SubmitButton />
      </form>

      <div className="ops-demo">
        <div className="ops-demo__title">
          <InfoIcon /> Demo credentials
        </div>
        {DEMO_CREDENTIALS.map((c) => (
          <div className="ops-demo__row" key={c.email}>
            <div>
              <div style={{ fontWeight: 600 }}>{ROLE_LABEL[c.role]}</div>
              <div className="ops-demo__creds">
                {c.email} / {c.password}
              </div>
            </div>
            <button type="button" className="ops-demo__fill" onClick={() => fill(c.email, c.password)}>
              Use
            </button>
          </div>
        ))}
        <p className="ops-note" style={{ marginTop: 10 }}>
          These are throwaway demo logins for a sample console — safe to display.
        </p>
      </div>
    </>
  );
}
