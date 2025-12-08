// app/posts/[id]/page.js

// ✅ Dynamic metadata
export async function generateMetadata({ params }) {
  const { id } = params; // id string aayega

  return {
    title: `Post ${id} - My Blog`,
    description: `This is the detail page for blog post number ${id}.`,
  };
}

export default function PostDetailPage({ params }) {
  const { id } = params;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Post {id}</h1>
      <p>Yeh ek demo blog post page hai. Har id ke liye title alag hoga.</p>
    </div>
  );
}
