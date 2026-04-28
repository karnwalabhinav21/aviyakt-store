import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { supabase } from "../services/supabaseClient";

export default function Checkout() {
  const navigate = useNavigate();
  const { cartItems, totalAmount, clearCart } = useCart();

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const placeCODOrder = async () => {
    await supabase.from("orders").insert({
      customer_name: form.name,
      phone: form.phone,
      address: form.address,
      city: form.city,
      pincode: form.pincode,
      items: cartItems,
      total: totalAmount,
      payment_method: "cod",
      payment_status: "pending"
    });

    clearCart();
    navigate("/order-success");
  };

  return (
    <div className="checkout-page">
      <div className="checkout-card">
        <h1 className="checkout-title">Checkout</h1>

        {/* FORM */}
        <div className="checkout-form">
          <input
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
          />
          <input
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
          />
          <textarea
            name="address"
            placeholder="Address"
            onChange={handleChange}
          />
          <input
            name="city"
            placeholder="City"
            onChange={handleChange}
          />
          <input
            name="pincode"
            placeholder="Pincode"
            onChange={handleChange}
          />
        </div>

        {/* PAYMENT */}
        <div className="payment-section">
          <h3>Payment Method</h3>

          <label className="payment-option">
            <input
              type="radio"
              checked={paymentMethod === "cod"}
              onChange={() => setPaymentMethod("cod")}
            />
            <span>Cash on Delivery</span>
          </label>

          <label className="payment-option disabled">
            <input type="radio" disabled />
            <span>Online Payment (Coming Soon)</span>
          </label>
        </div>

        {/* CTA */}
        <button className="place-order-btn" onClick={placeCODOrder}>
          Place Order · ₹{totalAmount}
        </button>
      </div>
    </div>
  );
}
