export type AuthFailure = { code?: string; message?: string; status?: number };

// The Neon Auth client throws when the service answers with an error (wrong password, wrong code, email already used)
// instead of returning it. This hands those back as `error`, so only a real connection failure is still thrown.
export async function authResult<T>(call: Promise<{ data: T | null; error: AuthFailure | null }>): Promise<{ data: T | null; error: AuthFailure | null }> {
  try {
    return await call;
  } catch (thrown) {
    const failure = thrown as AuthFailure | null;
    if (typeof failure?.status !== "number") throw thrown;
    return { data: null, error: { code: failure.code, message: failure.message, status: failure.status } };
  }
}

// Thrown errors carry the client's own snake_case codes, and several problems share "validation_failed", so those are
// told apart by the service's message. Returned errors already have the Better Auth code.
function errorCode(error: AuthFailure | null | undefined): string | undefined {
  const message = error?.message?.toLowerCase() ?? "";
  if (message.includes("otp") && message.includes("expired")) return "OTP_EXPIRED";
  if (message.includes("invalid otp")) return "INVALID_OTP";
  if (message.includes("too many attempts")) return "TOO_MANY_ATTEMPTS";
  if (message.includes("already exists")) return "USER_ALREADY_EXISTS";
  switch (error?.code) {
    case "invalid_credentials": return "INVALID_EMAIL_OR_PASSWORD";
    case "email_exists":
    case "user_already_exists": return "USER_ALREADY_EXISTS";
    case "email_not_confirmed": return "EMAIL_NOT_VERIFIED";
    case "email_address_invalid": return "EMAIL_ADDRESS_INVALID";
    case "weak_password": return "PASSWORD_TOO_SHORT";
    default: return error?.code;
  }
}

export const isEmailNotVerified = (error: AuthFailure | null | undefined) => errorCode(error) === "EMAIL_NOT_VERIFIED";

// Turns Neon Auth (Better Auth) error codes into messages that say how to fix the problem.
export function authErrorMessage(error: AuthFailure | null | undefined, fallback: string) {
  switch (errorCode(error)) {
    case "EMAIL_ADDRESS_INVALID":
      return "That email address doesn’t look right. Check it and try again.";
    case "USER_ALREADY_EXISTS":
    case "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL":
      return "An account with this email already exists. Log in instead, or reset your password.";
    case "INVALID_EMAIL_OR_PASSWORD":
    case "INVALID_PASSWORD":
    case "INVALID_EMAIL":
      return "That email or password isn’t right. Check them and try again.";
    case "PASSWORD_TOO_SHORT":
      return "Use a password with at least 8 characters.";
    case "PASSWORD_TOO_LONG":
      return "Use a shorter password (up to 128 characters).";
    case "EMAIL_PASSWORD_SIGN_UP_DISABLED":
      return "New sign-ups are paused for a moment. Try again later today.";
    case "INVALID_OTP":
      return "That code isn’t right. Check the latest email and try again.";
    case "OTP_EXPIRED":
      return "That code has expired. Send a new one and try again.";
    case "TOO_MANY_ATTEMPTS":
      return "Too many tries. Send a new code and try again.";
    default:
      return error?.status === 429 ? "Too many tries. Wait a minute, then try again." : fallback;
  }
}

export const VERIFY_EMAIL_KEY = "edify_verify_email";
// Set in the browser tab when the sign-up box was ticked; /verify turns it into a saved consent record once the parent is signed in.
export const LEGAL_CONSENT_KEY = "edify_legal_consent";
