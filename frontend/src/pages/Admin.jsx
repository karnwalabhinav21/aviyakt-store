import { useState } from "react";

export default function Admin() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [fabric, setFabric] = useState("");
  const [image, setImage] = useState("");

  const submit = async () => {
    await fetch("http://localhost:5000/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        price,
        fabric,
        images: [image],
      }),
    });

    alert("Product added");
  };

  return (
    <div style={{ padding: "80px 20%" }}>
      <h1>Add Product</h1>

      <input placeholder="Title" onChange={(e) => setTitle(e.target.value)} />
      <input placeholder="Price" onChange={(e) => setPrice(e.target.value)} />
      <input placeholder="Fabric" onChange={(e) => setFabric(e.target.value)} />
      <input placeholder="Image URL" onChange={(e) => setImage(e.target.value)} />

      <button onClick={submit}>Save</button>
    </div>
  );
}