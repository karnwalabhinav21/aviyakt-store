import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function CartDrawer({ open, onClose }) {
    const { cartItems, totalAmount, updateQuantity } = useCart();

    const navigate = useNavigate();

    if (!open) return null;

    return (
        <div className="cart-overlay">
            <div className="cart-drawer">
                <button className="close-btn" onClick={onClose}>×</button>

              <h3 className="cart-title">Your Bag</h3>

{cartItems.length === 0 ? (
  <p className="cart-empty">Your bag is empty</p>
) : (
  <>
    {cartItems.map(item => (
      <div key={item.id} className="cart-item">
        <div className="cart-item-left">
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

    <div className="cart-footer">
      <div className="cart-total">
        <span>Total</span>
        <strong>₹{totalAmount}</strong>
      </div>

      <button
        className="cart-cta"
        onClick={() => {
          onClose();
          navigate("/cart");
        }}
      >
        View Bag
      </button>
    </div>
  </>
)}

            </div>
        </div>
    );
}
