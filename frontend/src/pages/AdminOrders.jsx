import { useEffect, useState } from "react";
import { supabase } from "../services/supabaseClient";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchOrders() {
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error) {
      setOrders(data);
    }

    setLoading(false);
  }

  if (loading) {
    return <p style={{ padding: "80px" }}>Loading orders…</p>;
  }

  return (
    <section style={{ padding: "80px 10%" }}>
      <h1 style={{ marginBottom: "40px" }}>Orders</h1>

      {orders.length === 0 && <p>No orders yet.</p>}

      {orders.map(order => (
      <div key={order.id} className="admin-order">
  <div className="admin-customer">
    <strong>{order.name}</strong>
    <span>{order.city}, {order.pincode}</span>
  </div>

  <div className="admin-payment">
    <strong>₹{order.total}</strong>
    <span>{order.payment_method}</span>
  </div>

  <div className="admin-date">
    <span>
      {new Date(order.created_at).toLocaleDateString("en-IN")}
    </span>
  </div>
</div>

      ))}
    </section>
  );
}
