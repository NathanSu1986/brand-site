"use client";

import { useActionState } from "react";
import { login, type LoginState } from "@/app/admin/login/actions";

const messages = {
  invalid: "Email 或密碼錯誤。",
  forbidden: "這個帳號沒有後台權限。",
  server: "系統暫時無法登入，請稍後再試。",
} as const;

const inputClass =
  "mt-2 block w-full rounded-lg border border-border bg-background/60 px-4 py-3 text-foreground focus-visible:border-accent";

export default function LoginForm({ initialError }: { initialError?: "forbidden" }) {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(
    login,
    { attempt: 0, error: initialError },
  );

  return (
    <form key={state.attempt} action={formAction} className="space-y-5">
      {state.error && (
        <p
          role="alert"
          className="rounded-lg border border-red-400/60 bg-red-400/10 p-3 text-sm text-red-200"
        >
          {messages[state.error]}
        </p>
      )}
      <div>
        <label htmlFor="admin-email" className="text-sm font-medium">
          Email
        </label>
        <input
          id="admin-email"
          name="email"
          type="email"
          required
          autoComplete="username"
          defaultValue={state.email}
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="admin-password" className="text-sm font-medium">
          密碼
        </label>
        <input
          id="admin-password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className={inputClass}
        />
      </div>
      <button
        type="submit"
        disabled={pending}
        className="btn-primary w-full disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? "登入中…" : "登入"}
      </button>
    </form>
  );
}
