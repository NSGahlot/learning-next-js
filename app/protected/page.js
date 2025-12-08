// app/protected/page.js
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Protected Page",
  description: "A simple protected page that requires basic login.",
};

export default async function ProtectedPage() {
  const cookieStore = await cookies();
  const isLoggedIn = cookieStore.get("basic-auth")?.value === "true";

  if (!isLoggedIn) {
    // login ke baad wapas /protected pe bhejne ke liye
    redirect("/login?redirect=/protected");
  }

  // agar logged in ho to yeh content dikhega
  return (
    <div style={{ maxWidth: 600, margin: "40px auto" }}>
      <h1>Protected Page</h1>
      <p>Hi! 🎉 You are logged in using the basic demo auth.</p>
      <p>This content is only visible to logged-in users.</p>
    </div>
  );
}
