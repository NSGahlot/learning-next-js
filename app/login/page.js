// app/login/page.js

import LoginForm from "./LoginForm";

export default function LoginPage({ searchParams }) {
  // URL se ?redirect=... read karna (fallback /products)
  const redirectTo = searchParams?.redirect || "/products";

  return <LoginForm redirectTo={redirectTo} />;
}
