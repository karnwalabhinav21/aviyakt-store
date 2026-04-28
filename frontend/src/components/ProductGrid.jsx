import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProducts } from "../services/api";

export default function ProductGrid() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getProducts().then((data) => {
      setProducts(data || []);
    });
  }, []);

  if (!products.length) {
    return <p style={{ padding: "40px" }}>Loading products…</p>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <div
          key={product.id}
          className="product-card"
          onClick={() => navigate(`/product/${product.id}`)}
        >
          <img
            src={product.images?.[0]}
            alt={product.title}
          />
          <h4>{product.title}</h4>
          <p>₹{product.price}</p>
        </div>
      ))}
    </div>
  );
}