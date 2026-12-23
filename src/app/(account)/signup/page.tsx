"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth/client";
import { LEGAL_CONSENT_KEY, VERIFY_EMAIL_KEY, authErrorMessage, authResult } from "@/lib/auth/errors";
import { LEGAL_VERSION } from "@/data/legal";
import { acceptLegal } from "../consent-actions";
import PasswordField from "@/components/password-field";
import ConsentField from "@/components/consent-field";

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password.length < 8) { setError("Use a password with at least 8 characters."); return; }
    if (!agreed) { setError("Tick the box to confirm you’re the parent or guardian and agree to the privacy policy and terms."); return; }
    setBusy(true);
    setError("");
    try {
      // Neon Auth needs a name. We don't ask for one, so it is the part of the email before the @.
      const address = email.trim();
      const { data, error: signUpError } = await authResult(authClient.signUp.email({ name: address.split("@")[0], email: address, password }));
      if (signUpError) { setError(authErrorMessage(signUpError, "Could not create your account. Try again in a moment.")); return; }
      // Signed in straight away: email codes are switched off in Neon Auth, so go on to adding a child. If the agreement
      // can't be saved here, /profiles asks for it.
      if (data?.token) {
        const form = new FormData();
        form.set("agree", "on");
        await acceptLegal({}, form).catch(() => {});
        router.push("/profiles");
        router.refresh();
        return;
      }
      // Only if email codes are switched back on in Neon Auth: it doesn't email one on sign-up by itself, so ask for one.
      await authClient.emailOtp.sendVerificationOtp({ email: address, type: "email-verification" }).catch(() => {});
      sessionStorage.setItem(VERIFY_EMAIL_KEY, address);
      // Saved to the database on /verify, once the email is confirmed and we know whose account it is.
      sessionStorage.setItem(LEGAL_CONSENT_KEY, LEGAL_VERSION);
      router.push("/verify");
    } catch {
      setError("The account service is unavailable right now. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="account-grid">
      <div className="account-intro">
        <span className="kicker">FOR PARENTS AND GUARDIANS</span>
        <h1>Create your <span className="hl">family account.</span></h1>
        <p>All you need is an email address and a password.</p>
      </div>
      <div className="account-card">
        <form className="account-form" onSubmit={handleSubmit} aria-label="Sign up">
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" autoComplete="email" spellCheck={false} required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com…" />
          <label htmlFor="password">Password</label>
          <PasswordField id="password" name="password" autoComplete="new-password" minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 8 characters…" />
          <ConsentField checked={agreed} onChange={(event) => setAgreed(event.target.checked)} />
          {error && <p role="alert" className="form-error">{error}</p>}
          <button className="pill-button" type="submit" disabled={busy}>{busy ? "Creating account…" : "Create account"}</button>
        </form>
        <p className="account-switch">Already have an account? <Link href="/login" className="text-link">Log in</Link></p>
      </div>
    </div>
  );
}
