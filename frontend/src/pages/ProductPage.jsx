import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../services/api";
import { useCart } from "../context/CartContext";
import CartDrawer from "../components/CartDrawer";



export default function ProductPage() {
  const { addToCart } = useCart();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProduct() {
      const data = await getProductById(id);
      console.log("PRODUCT DATA:", data);
      setProduct(data);
      setLoading(false);
    }

    loadProduct();
  }, [id]);

  if (loading) {
    return (
      <div style={{ padding: "120px" }}>
        <p>Loading product…</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div style={{ padding: "120px" }}>
        <p>Product not found.</p>
      </div>
    );
  }

  return (
    <section className="product-page">
      <div className="product-main">

        {/* Image */}
        <div className="product-image">
          <img
            src={product.images?.[0] || "/images/placeholder.jpg"}
            alt={product.title}
          />
        </div>

        {/* Info */}
        <div className="product-info">
          <h1>{product.title}</h1>
          <p className="price">₹{product.price}</p>

          <p className="description">
            Crafted in {product.fabric || "traditional handwoven fabric"}, this
            piece reflects timeless Indian artistry — designed to be cherished
            and passed on.
          </p>

          <button className="add-to-bag" style={{ marginTop: "30px" }}
            onClick={() => {
              addToCart(product);
              setDrawerOpen(true);
            }}>Add to Bag</button>
        </div>

      </div>

      {/* Story */}
      <div className="product-story">
        <h3>The Craft</h3>
        <p>
          Every Aviyakt piece is created by skilled artisans using techniques
          preserved through generations. Subtle variations are signatures of
          the human hand.
        </p>
      </div>
      <CartDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </section>
  );
}
