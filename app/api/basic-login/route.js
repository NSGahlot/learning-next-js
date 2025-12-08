// app/api/basic-login/route.js
import { NextResponse } from "next/server";

const DEMO_USER = {
  username: "admin",
  password: "password123",
};

export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const { username, password, redirectTo } = body;

  if (!username || !password) {
    return NextResponse.json(
      { ok: false, error: "Missing username or password" },
      { status: 400 }
    );
  }

  if (username !== DEMO_USER.username || password !== DEMO_USER.password) {
    return NextResponse.json(
      { ok: false, error: "Invalid credentials" },
      { status: 401 }
    );
  }

  const res = NextResponse.json({
    ok: true,
    redirectTo: redirectTo || "/products",
  });

  // basic "logged in" cookie
  res.cookies.set({
    name: "basic-auth",
    value: "true",
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60, // 1 hour
  });

  return res;
}
