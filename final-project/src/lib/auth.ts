import { SignJWT, jwtVerify, JWTPayload } from "jose";
import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";

const secret = new TextEncoder().encode(
  process.env.JWT_SECRET || "studio-secret-key-change-in-production-2024"
);

export interface SessionPayload {
  id: number | string;
  email: string;
  name: string;
  isAdmin: boolean;
}

interface TokenPayload extends JWTPayload {
  id: number;
  email: string;
  name: string;
  isAdmin: boolean;
}

// --- Legacy JWT session (still used by the Google OAuth callback route
// until that flow is migrated to Supabase too). Kept so existing
// Google sign-ins don't break. ---

export async function createToken(payload: SessionPayload) {
  const token = await new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("7d")
    .sign(secret);
  return token;
}

async function verifyLegacyToken(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, secret);
    const data = payload as TokenPayload;
    return {
      id: data.id,
      email: data.email,
      name: data.name,
      isAdmin: data.isAdmin ?? false,
    };
  } catch {
    return null;
  }
}

export async function setSession(token: string) {
  const cookieStore = await cookies();
  cookieStore.set("session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete("session");
}

// --- Unified session check used everywhere else in the app ---
// Checks Supabase auth first (the current email/password flow), then
// falls back to the legacy JWT cookie (the Google OAuth flow) so both
// keep working side by side until Google is migrated too.
export async function getSession(): Promise<SessionPayload | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    return {
      id: user.id,
      email: user.email ?? "",
      name: user.user_metadata?.name ?? "",
      isAdmin: user.user_metadata?.isAdmin ?? false,
    };
  }

  const cookieStore = await cookies();
  const legacyToken = cookieStore.get("session")?.value;
  if (!legacyToken) return null;
  return verifyLegacyToken(legacyToken);
}

// Admin emails that should be marked as admin automatically
export const ADMIN_EMAILS = [
  "originwork.team@gmail.com",
  // Add more admin emails here
];

export function isAdminEmail(email: string): boolean {
  return ADMIN_EMAILS.includes(email.toLowerCase());
}
