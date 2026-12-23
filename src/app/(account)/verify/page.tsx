"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore, type FormEvent } from "react";
import { authClient } from "@/lib/auth/client";
import { LEGAL_CONSENT_KEY, VERIFY_EMAIL_KEY, authErrorMessage, authResult } from "@/lib/auth/errors";
import { acceptLegal } from "../consent-actions";

const RESEND_WAIT_SECONDS = 30;

export default function VerifyPage() {
  const router = useRouter();
  // The sign-up and log-in pages leave the address in sessionStorage (never in the URL).
  const savedEmail = useSyncExternalStore(() => () => {}, () => sessionStorage.getItem(VERIFY_EMAIL_KEY), () => null);
  const [typedEmail, setEmail] = useState("");
  const email = savedEmail ?? typedEmail;
  const knownEmail = !!savedEmail;
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [wait, setWait] = useState(RESEND_WAIT_SECONDS);

  useEffect(() => {
    if (wait <= 0) return;
    const timer = setTimeout(() => setWait((seconds) => seconds - 1), 1000);
    return () => clearTimeout(timer);
  }, [wait]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void confirm(code);
  }

  // Runs by itself as soon as the sixth digit is in, so there is no button to press.
  async function confirm(otp: string) {
    if (busy || otp.length !== 6 || !email.trim()) return;
    setBusy(true);
    setError("");
    try {
      const { error: verifyError } = await authResult(authClient.emailOtp.verifyEmail({ email: email.trim(), otp }));
      if (verifyError) { setError(authErrorMessage(verifyError, "Could not confirm your email. Try again.")); return; }
      sessionStorage.removeItem(VERIFY_EMAIL_KEY);
      await saveSignupConsent();
      router.push("/profiles");
      router.refresh();
    } catch {
      setError("The account service is unavailable right now. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  // The box ticked on /signup is saved now that the parent is signed in. If this fails (or the sign-up
  // happened in another tab or device), /profiles asks for the agreement before anything else.
  async function saveSignupConsent() {
    try {
      if (!sessionStorage.getItem(LEGAL_CONSENT_KEY)) return;
      const form = new FormData();
      form.set("agree", "on");
      if ((await acceptLegal({}, form)).accepted) sessionStorage.removeItem(LEGAL_CONSENT_KEY);
    } catch {}
  }

  async function resend() {
    setError("");
    setMessage("");
    try {
      const { error: sendError } = await authResult(authClient.emailOtp.sendVerificationOtp({ email: email.trim(), type: "email-verification" }));
      if (sendError) { setError(authErrorMessage(sendError, "Could not send a new code. Try again in a moment.")); return; }
      setMessage(`A new code is on its way to ${email.trim()}.`);
      setWait(RESEND_WAIT_SECONDS);
    } catch {
      setError("The account service is unavailable right now. Check your connection and try again.");
    }
  }

  return (
    <div className="account-grid">
      <div className="account-intro">
        <span className="kicker">ALMOST THERE</span>
        <h1>Check your <span className="hl">email.</span></h1>
        <p>{knownEmail ? <>We sent a 6-digit code to <strong>{email}</strong>.</> : "Enter your email address and the 6-digit code we sent you."} It comes from “Neon Auth”, our sign-in service. Check your spam folder if you can’t see it.</p>
      </div>
      <div className="account-card">
        <h2>Confirm your email</h2>
        <form className="account-form" onSubmit={handleSubmit}>
          {!knownEmail && <>
            <label htmlFor="email">Email address</label>
            <input id="email" name="email" type="email" autoComplete="email" spellCheck={false} required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com…" />
          </>}
          <label htmlFor="code">6-digit code</label>
          <input id="code" name="code" className="code-input" inputMode="numeric" autoComplete="one-time-code" pattern="\d{6}" maxLength={6} required value={code} onChange={(event) => { const digits = event.target.value.replace(/\D/g, ""); setCode(digits); if (digits.length === 6) void confirm(digits); }} placeholder="123456" />
          {error && <p role="alert" className="form-error">{error}</p>}
          {message && <p role="status" className="form-success">{message}</p>}
          <button className="pill-button" type="submit" disabled={busy || code.length !== 6}>{busy ? "Checking…" : "Confirm email"}</button>
        </form>
        <p className="account-switch">Didn’t get it? <button type="button" className="text-button" disabled={wait > 0 || !email} onClick={resend}>{wait > 0 ? `Send a new code in ${wait}s` : "Send a new code"}</button></p>
        <p className="account-switch"><Link href="/signup" className="text-link small">Use a different email</Link></p>
      </div>
    </div>
  );
}
