// app/HeaderBar.js
import Link from "next/link";
import { cookies } from "next/headers";

export default async function HeaderBar() {
  const cookieStore = await cookies();
  const isLoggedIn = cookieStore.get("basic-auth")?.value === "true";

  return (
    <header
      style={{
        padding: "12px 20px",
        background: "#0f172a",
        color: "white",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "20px",
      }}
    >
      {/* LEFT: Logo + Title */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <img
          src="/logo.png"
          alt="Logo"
          style={{ height: "40px", width: "40px", objectFit: "cover" }}
        />
        <div style={{ fontSize: "20px", fontWeight: "700" }}>
          Products Store
        </div>
      </div>

      {/* RIGHT: Nav + Auth */}
      <nav style={{ display: "flex", gap: "16px", alignItems: "center" }}>
        <Link href="/" style={{ color: "white", textDecoration: "none" }}>
          Home
        </Link>

        <Link
          href="/products"
          style={{ color: "white", textDecoration: "none" }}
        >
          Products
        </Link>

        {isLoggedIn ? (
          // LOGOUT: call basic-logout API and redirect to /login
          <form
            action="/api/basic-logout"
            method="post"
            style={{ display: "inline" }}
          >
            <button
              type="submit"
              style={{
                background: "transparent",
                color: "white",
                border: "1px solid rgba(255,255,255,0.12)",
                padding: "6px 10px",
                borderRadius: 6,
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </form>
        ) : (
          // LOGIN: go to /login page
          <Link
            href="/login"
            style={{ color: "white", textDecoration: "none" }}
          >
            Login
          </Link>
        )}
      </nav>
    </header>
  );
}
