// app/posts/page.js
import Link from "next/link";

export const metadata = {
  title: "Posts List - My Blog",
  description: "List of demo posts with dynamic metadata.",
};

export default function PostsListPage() {
  const posts = [1, 2, 3, 4, 5];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Posts</h1>
      <ul>
        {posts.map((id) => (
          <li key={id}>
            <Link href={`/posts/${id}`}>Go to Post {id}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
