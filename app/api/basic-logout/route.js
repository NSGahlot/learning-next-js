// app/api/basic-logout/route.js
import { NextResponse } from "next/server";

export async function POST() {
  const res = NextResponse.redirect("http://localhost:3000/login");

  res.cookies.set({
    name: "basic-auth",
    value: "",
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0, // delete
  });

  return res;
}
