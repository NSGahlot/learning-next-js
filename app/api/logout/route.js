// app/api/logout/route.js
import { NextResponse } from "next/server";

export async function POST() {
  // Redirect user to home page "/"
  const res = NextResponse.redirect("http://localhost:3000/");

  // Clear the JWT cookie
  res.cookies.set({
    name: "token",
    value: "",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });

  return res;
}
