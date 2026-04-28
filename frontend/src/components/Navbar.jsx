import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CartDrawer from "./CartDrawer";

export default function Navbar() {
  const [cartOpen, setCartOpen] = useState(false);
  const { cartItems } = useCart();
  const navigate = useNavigate();

  const itemCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <>
      <header className="navbar">
        <div className="nav-inner">
          <div className="logo" onClick={() => navigate("/")}>
            AVIYAKT
          </div>

          <button
            className="nav-bag"
            onClick={() => setCartOpen(true)}
          >
            Bag {itemCount > 0 && `(${itemCount})`}
          </button>
        </div>
      </header>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
      />
    </>
  );
}
