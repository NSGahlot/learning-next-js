// app/auth-demo/page.js
"use client";

import { useSession, signIn, signOut } from "next-auth/react";

export default function AuthDemoPage() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <p>Loading session...</p>;
  }

  if (status === "authenticated") {
    return (
      <div style={{ maxWidth: 500, margin: "40px auto" }}>
        <h1>Welcome, {session.user?.name || session.user?.email}</h1>
        {session.user?.image && (
          <img
            src={session.user.image}
            alt="avatar"
            style={{ width: 64, height: 64, borderRadius: "50%", marginTop: 8 }}
          />
        )}
        <p style={{ marginTop: 8 }}>You are signed in with GitHub.</p>

        <button
          onClick={() => signOut()}
          style={{ marginTop: 16, padding: "8px 16px" }}
        >
          Sign out
        </button>
      </div>
    );
  }

  // unauthenticated
  return (
    <div style={{ maxWidth: 500, margin: "40px auto" }}>
      <h1>Not signed in</h1>
      <button
        onClick={() => signIn("github")}
        style={{ marginTop: 16, padding: "8px 16px" }}
      >
        Sign in with GitHub
      </button>
    </div>
  );
}
