import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { createToken, setSession, isAdminEmail } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  try {
    const code = req.nextUrl.searchParams.get("code");
    if (!code) {
      return NextResponse.redirect(
        new URL("/login?error=No+authorization+code", appUrl)
      );
    }

    const clientId = process.env.GOOGLE_CLIENT_ID;
    const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
    const redirectUri = `${appUrl}/api/auth/google/callback`;

    if (!clientId || !clientSecret) {
      return NextResponse.redirect(
        new URL("/login?error=Google+OAuth+not+configured", appUrl)
      );
    }

    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: "authorization_code",
      }),
    });

    const tokenData = await tokenRes.json();

    if (!tokenData.access_token) {
      return NextResponse.redirect(
        new URL("/login?error=Failed+to+get+token", appUrl)
      );
    }

    const userRes = await fetch(
      "https://www.googleapis.com/oauth2/v2/userinfo",
      { headers: { Authorization: `Bearer ${tokenData.access_token}` } }
    );

    const googleUser = await userRes.json();

    if (!googleUser.email) {
      return NextResponse.redirect(
        new URL("/login?error=Failed+to+get+user+info", appUrl)
      );
    }

    const existing = await db
      .select()
      .from(users)
      .where(eq(users.email, googleUser.email.toLowerCase()))
      .limit(1);

    let userId: number;
    let userName: string;
    let userEmail: string;
    let userIsAdmin: boolean;

    if (existing.length > 0) {
      userId = existing[0].id;
      userName = existing[0].name;
      userEmail = existing[0].email;
      userIsAdmin = existing[0].isAdmin ?? false;
    } else {
      const isAdmin = isAdminEmail(googleUser.email);
      const [newUser] = await db
        .insert(users)
        .values({
          name: googleUser.name || googleUser.email.split("@")[0],
          email: googleUser.email.toLowerCase(),
          provider: "google",
          providerId: googleUser.id,
          avatarUrl: googleUser.picture || null,
          isAdmin,
        })
        .returning({ id: users.id, email: users.email, name: users.name, isAdmin: users.isAdmin });

      userId = newUser.id;
      userName = newUser.name;
      userEmail = newUser.email;
      userIsAdmin = newUser.isAdmin ?? false;
    }

    const token = await createToken({
      id: userId,
      email: userEmail,
      name: userName,
      isAdmin: userIsAdmin,
    });

    await setSession(token);

    // Redirect admins to admin dashboard, others to homepage
    const redirectPath = userIsAdmin ? "/admin" : "/";
    return NextResponse.redirect(new URL(redirectPath, appUrl));
  } catch (error) {
    console.error("Google callback error:", error);
    return NextResponse.redirect(
      new URL("/login?error=Authentication+failed", appUrl)
    );
  }
}
