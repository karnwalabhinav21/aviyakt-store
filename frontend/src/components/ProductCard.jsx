import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`} style={{ textDecoration: "none", color: "inherit" }}>
      <div className="product-item">
        <img src={product.images?.[0]} />
        <h3>{product.title}</h3>
        <p>₹{product.price}</p>
      </div>
    </Link>
  );
}