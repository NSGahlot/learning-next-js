// app/products/page.js
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// ⭐ Static Metadata
export const metadata = {
  title: "Products Store - Products List",
  description: "Browse the list of amazing products we offer.",
};

export default async function ProductsPage() {
  const cookieStore = await cookies();
  const isLoggedIn = cookieStore.get("basic-auth")?.value === "true";

  if (!isLoggedIn) {
    redirect("/login?redirect=/products");
  }

  // fetch list as before…
  const res = await fetch("https://dummyjson.com/products", {
    next: { revalidate: 60 },
  });
  const data = await res.json();
  const products = data.products || [];

  return (
    <div>
      <h1>Products List</h1>
      <ul>
        {products.slice(0, 10).map((p) => (
          <li key={p.id}>
            <Link href={`/products/${p.id}`}>{p.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
