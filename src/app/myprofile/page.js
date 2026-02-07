"use client";

import { useEffect, useState } from "react";
import CustomerHeader from "@/_components/CustomerHeader";
import RestaurantFooter from "@/_components/RestaurantFooter";


const Page = () => {
  const [user, setUser] = useState(null);
  const [myOrder, setMyOrder] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const raw = localStorage.getItem("user");
    if (!raw) {
      setUser(null);
      return;
    }
    try {
      const parsed = JSON.parse(raw);
      setUser(parsed);
      fetchOrders(parsed);
    } catch (err) {
      console.error("Failed to parse user from localStorage:", err);
      setUser(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchOrders = async (u) => {
    if (!u) return;
    const userId = u.id || u._id || u.userId;
    if (!userId) {
      console.warn("No user id available to fetch orders");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`/api/restaurant/order?userId=${userId}`);

      if (!res.ok) {
        const txt = await res.text().catch(() => "");
        const msg = `Orders API returned non-OK ${res.status}`;
        console.error(msg, txt);
        setError(`${msg}: see console`);
        setMyOrder([]);
        setLoading(false);
        return;
      }

      const data = await res.json();
      const ordersArray = data.result || data.orders || data.data || [];
      setMyOrder(Array.isArray(ordersArray) ? ordersArray : []);
    } catch (err) {
      console.error("fetchOrders error:", err);
      setError("Failed to load orders");
      setMyOrder([]);
    } finally {
      setLoading(false);
    }
  };

  const getDisplayName = (u) => {
    if (!u) return null;
    return u.name || u.fullName || u.username || u.email || null;
  };

  return (
    <div>
      <CustomerHeader />

      <div className="orders-container">
        <h2>My Orders</h2>

        {user ? (
          <div>
            <p>
              <strong>User:</strong> {getDisplayName(user) ?? "Name not set"}
            </p>
          </div>
        ) : (
          <p>Please login to see profile and orders.</p>
        )}

        {loading && <p>Loading orders...</p>}

        {error && (
          <div>
            <p style={{ color: "red" }}>{error}</p>
          </div>
        )}

        {!loading && !error && myOrder.length === 0 && <p>No orders found.</p>}

        {!loading &&
          !error &&
          myOrder.length > 0 &&
          myOrder.map((order, idx) => (
            <div key={order._id ?? idx} className="order-card">
              <h4>Order</h4>
              <p>
                <strong>Food Items:</strong>{" "}
                {order.foodItems && order.foodItems.length > 0 ? (
                  order.foodItems.map((item, index) => (
                    <span key={index}>
                      {item.name} × {item.qty}
                      {index < order.foodItems.length - 1 ? ", " : ""}
                    </span>
                  ))
                ) : (
                  "N/A"
                )}
              </p>
              <p>
                <strong>Amount:</strong> {order.total ?? order.amount ?? "N/A"}
              </p>
              <p>
                <strong>Address:</strong> {order.data?.address ?? order.address ?? "-"}
              </p>
              <p>
                <strong>Status:</strong> {order.status ?? "-"}
              </p>
            </div>
          ))}
      </div>

      <RestaurantFooter />
    </div>
  );
};

export default Page;
