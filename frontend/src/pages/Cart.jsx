import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { cartItems, totalAmount, updateQuantity } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return <p className="cart-empty-page">Your bag is currently empty</p>;
  }

  return (
    <section className="cart-page">
      <h1>Your Bag</h1>

      {cartItems.map(item => (
        <div key={item.id} className="cart-row">
          <div>
            <p className="cart-item-title">{item.title}</p>

            <div className="qty-controls">
              <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                −
              </button>
              <span>{item.quantity}</span>
              <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                +
              </button>
            </div>
          </div>

          <p className="cart-item-price">
            ₹{item.price * item.quantity}
          </p>
        </div>
      ))}

      <div className="cart-summary">
        <p>Total</p>
        <h2>₹{totalAmount}</h2>

        <button
          className="cart-cta"
          onClick={() => navigate("/checkout")}
        >
          Proceed to Checkout
        </button>
      </div>
    </section>
  );
}
