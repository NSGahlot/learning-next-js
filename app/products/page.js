import Link from "next/link";

export default function ProductsPage() {
  return (
    <div>
      <h1>Products Page</h1>
      <p>Below are some product links:</p>

      <ul>
        {Array.from({ length: 10 }, (_, i) => (
          <li key={i}>
            <Link href={`/products/${i + 1}`}>Product {i + 1}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
