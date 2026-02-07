"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const AdminOrders = () => {
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // protect page + fetch orders
  useEffect(() => {
    const admin = localStorage.getItem("admin");
    if (!admin) {
      router.push("/admin/admin-auth");
      return;
    }

    fetch("/api/admin/orders")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setOrders(data.data);
        }
      })
      .finally(() => setLoading(false));
  }, [router]);

  if (loading) return <h2>Loading Orders...</h2>;

  return (
    <div>
      <h2>All Orders</h2>

      {orders.length === 0 && <p>No orders found</p>}

      <table border="1" cellPadding="10" width="100%">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>User</th>
            <th>Restaurant</th>
            <th>Total</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((o) => (
            <tr key={o._id}>
              <td>{o._id}</td>
              <td>{o.user_name}</td>
              <td>{o.restaurant_name} </td>
              <td>₹{o.total}</td>
              <td>{o.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminOrders;
