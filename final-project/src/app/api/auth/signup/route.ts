import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isAdminEmail } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "Name, email, and password are required" },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters" },
        { status: 400 }
      );
    }

    const supabase = await createClient();
    const normalizedEmail = email.toLowerCase();

    const { data, error } = await supabase.auth.signUp({
      email: normalizedEmail,
      password,
      options: {
        data: {
          name,
          isAdmin: isAdminEmail(normalizedEmail),
        },
      },
    });

    if (error) {
      // Supabase returns 422/400 for "already registered" and weak passwords
      const status = error.status === 422 ? 409 : (error.status ?? 400);
      return NextResponse.json({ error: error.message }, { status });
    }

    if (!data.user) {
      return NextResponse.json(
        { error: "Something went wrong. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      user: {
        id: data.user.id,
        email: data.user.email,
        name: data.user.user_metadata?.name ?? name,
        isAdmin: data.user.user_metadata?.isAdmin ?? false,
      },
      // If email confirmation is enabled in Supabase, session will be null
      // here until the user clicks the confirmation link.
      needsEmailConfirmation: !data.session,
    });
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
