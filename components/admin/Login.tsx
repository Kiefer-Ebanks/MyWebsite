"use client";

import type { SupabaseClient } from "@supabase/supabase-js";
import { useState } from "react";

export function Login({ db }: { db: SupabaseClient }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const signIn = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setNotice("");
    const result = await db.auth.signInWithPassword({ email, password });
    setBusy(false);
    setError(result.error?.message ?? "");
  };

  const forgot = async () => {
    setNotice("");
    if (!email) return setError("Type your email first.");
    const result = await db.auth.resetPasswordForEmail(email, {
      redirectTo: `${location.origin}/admin`,
    });
    setError(result.error?.message ?? "");
    if (!result.error) setNotice("Check your email for a link to set a new password.");
  };

  return (
    <main className="admin-center">
      <h1>Sign in</h1>
      <form onSubmit={signIn} className="admin-form">
        <label>
          Email
          <input
            type="email"
            autoComplete="username"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>
        <label>
          Password
          <input
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>
        {error && <p className="admin-error" role="alert">{error}</p>}
        {notice && <p role="status">{notice}</p>}
        <div className="admin-actions">
          <button className="button" disabled={busy}>
            {busy ? "Signing in" : "Sign in"}
          </button>
          <button type="button" className="admin-link" onClick={forgot}>
            Forgot password?
          </button>
        </div>
      </form>
    </main>
  );
}

export function NewPassword({ db, onDone }: { db: SupabaseClient; onDone: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  return (
    <main className="admin-center">
      <h1>Set a new password</h1>
      <form
        className="admin-form"
        onSubmit={async (event) => {
          event.preventDefault();
          const result = await db.auth.updateUser({ password });
          if (result.error) setError(result.error.message);
          else onDone();
        }}
      >
        <label>
          New password
          <input
            type="password"
            autoComplete="new-password"
            minLength={8}
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>
        {error && <p className="admin-error" role="alert">{error}</p>}
        <button className="button">Save password</button>
      </form>
    </main>
  );
}
