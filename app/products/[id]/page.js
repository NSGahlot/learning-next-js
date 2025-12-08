// app/products/[id]/page.js
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// ⭐ 1) DYNAMIC METADATA
export async function generateMetadata({ params }) {
  const { id } = await params; // Next 16 ke hisaab se await safe hai

  try {
    const res = await fetch(`https://dummyjson.com/products/${id}`);
    if (!res.ok) {
      // agar fetch fail ho jaye to fallback title
      return {
        title: `Product ${id} - Products Store`,
        description: `Details for product ${id} - Products Store.`,
      };
    }

    const product = await res.json();

    return {
      // e.g. "iPhone 9 - Products Store"
      title: `${product.title} - Products Store`,
      description:
        product.description ||
        `Details for the product ${product.title} at Products Store.`,
    };
  } catch (e) {
    // network error ke case me simple fallback
    return {
      title: `Product ${id} - Products Store`,
      description: `Details for product ${id} - Products Store.`,
    };
  }
}

// ⭐ 2) PAGE COMPONENT (auth + UI)
export default async function ProductDetails({ params }) {
  const cookieStore = await cookies();
  const isLoggedIn = cookieStore.get("basic-auth")?.value === "true";
  const { id } = await params; // Next 16 ke hisaab se await safe hai

  if (!isLoggedIn) {
    // login ke baad wapas isi product pe
    redirect(`/login?redirect=/products/${id}`);
  }

  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Product {id}</h2>
        <p>Failed to load product.</p>
      </div>
    );
  }

  const product = await res.json();

  return (
    <div
      style={{
        border: "2px solid #e2e8f0",
        padding: "20px",
        maxWidth: "720px",
        marginTop: "20px",
        borderRadius: 6,
        boxShadow: "0 4px 12px rgba(2,6,23,0.06)",
      }}
    >
      <h2 style={{ marginBottom: 8 }}>
        {product.title} (ID: {id})
      </h2>
      <p style={{ marginBottom: 12, color: "#334155" }}>
        {product.description}
      </p>
      <div>
        <strong>Price:</strong> ${product.price}
      </div>
    </div>
  );
}
