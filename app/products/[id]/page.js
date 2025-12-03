export default async function ProductDetails({ params }) {
  const { id } = await params;

  return (
    <div
      style={{
        border: "2px solid black",
        padding: "20px",
        width: "300px",
        marginTop: "20px",
      }}
    >
      <h2>Product {id} details page — content coming soon!</h2>
    </div>
  );
}
