"use client";

import { useEffect, useState } from "react";
import DeliveryHeader from "@/_components/DeliveryHeader";

const Page = () => {
  const [delivery, setDelivery] = useState(null);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const d = JSON.parse(localStorage.getItem("delivery"));
    if (!d) return;

    setDelivery(d);
    fetchOrders(d);
  }, []);

  const fetchOrders = async (d) => {
    const id = d.id || d._id || d.userId;
    if (!id) return;

    const res = await fetch(
      `/api/restaurant/order/deliveryorder?deliveryBoyId=${id}`
    );

    const data = await res.json();
    setOrders(data.orders || []);
  };

  
  const updateStatus = async (orderId, status) => {
    const res = await fetch("/api/restaurant/order/status", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId, status }),
    });

    const data = await res.json();

    if (data.success) {
      alert("Status updated!");
      fetchOrders(delivery); 
    } else {
      alert("Failed to update");
    }
  };

  return (
    <div>
      <DeliveryHeader />

      <div className="orders-container" style={{ padding: "20px" }}>
        <h2>Delivery Dashboard</h2>

        {delivery && (
          <p>
            Logged in as: <b>{delivery.name}</b>
          </p>
        )}

        <h3>Your Orders</h3>

        {orders.length === 0 && <p>No orders assigned.</p>}

        {orders.map((o) => (
          <div
            className="order-card"
            key={o._id}
        
          >
            <p>
              <b>Restaurant:</b> {o.restaurantName}
            </p>
            <p>
              <b>Amount:</b> ₹{o.total}
            </p>

            <p>
              <b>Address:</b> {o.address}, {o.city}
            </p>

            <p>
              <b>Status:</b> {o.status}
            </p>

            <p>
              <b>Update Status:</b>{" "}
              <select
                defaultValue=""
                onChange={(e) => updateStatus(o._id, e.target.value)}
              >
                <option value="" disabled>
                  Select
                </option>
                <option value="confirm">Confirm</option>
                <option value="on_way">On the way</option>
                <option value="delivered">Delivered</option>
                <option value="failed">Failed</option>
              </select>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Page;
