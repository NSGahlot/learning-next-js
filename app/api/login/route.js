// app/api/login/route.js
import { NextResponse } from "next/server";
import { signToken } from "../../../lib/auth";

// NOTE: This example uses a hardcoded user for demo.
// Replace with DB lookup + bcrypt in real app.
const DEMO_USER = {
  username: "admin",
  password: "password123",
};

export async function POST(req) {
  try {
    const body = await req.json();
    const { username, password } = body || {};

    if (!username || !password) {
      return NextResponse.json(
        { error: "Missing credentials" },
        { status: 400 }
      );
    }

    // Simple credential check (demo)
    if (username !== DEMO_USER.username || password !== DEMO_USER.password) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );
    }

    const token = await signToken({ username });

    // Create response and set httpOnly cookie
    const res = NextResponse.json({ ok: true, message: "Logged in" });

    const secureCookie = process.env.NODE_ENV === "production";

    // NextResponse.cookies.set API
    res.cookies.set({
      name: "token",
      value: token,
      httpOnly: true,
      secure: secureCookie,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60, // 1 hour
    });

    return res;
  } catch (err) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
