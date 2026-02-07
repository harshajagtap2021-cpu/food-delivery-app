"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const AdminDashboard = () => {
  const router = useRouter();

  const [admin, setAdmin] = useState(null);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔐 Protect dashboard + fetch stats
  useEffect(() => {
    const storedAdmin = localStorage.getItem("admin");

    if (!storedAdmin) {
      router.push("/admin/admin-auth");
      return;
    }

    setAdmin(JSON.parse(storedAdmin));

    fetch("/api/admin/stats")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setStats(data.data);
        }
      })
      .finally(() => setLoading(false));
  }, [router]);

  // 🔓 Logout
  const logout = () => {
    if (confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("admin");
      router.push("/admin/admin-auth");
    }
  };

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading Admin Dashboard...</h2>;
  }

  return (
    <div className="admin-layout">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2 className="logo">Admin Panel</h2>

        <ul className="menu">
          <li onClick={() => router.push("/admin/dashboard")}>Dashboard</li>
          <li onClick={() => router.push("/admin/users")}>Users</li>
          <li onClick={() => router.push("/admin/orders")}>Orders</li>
          <li onClick={() => router.push("/admin/restaurants")}>
            Restaurants
          </li>
          <li onClick={() => router.push("/admin/delivery-partners")}>
            Delivery Partners
          </li>
          <li className="logout" onClick={logout}>
            Logout
          </li>
        </ul>
      </aside>

      {/* MAIN CONTENT */}
      <main className="content">
        {/* TOP BAR */}
        <div className="topbar">
          <h3>👋 Welcome, {admin?.name}</h3>
          <span>{admin?.email}</span>
        </div>

        {/* STATS CARDS */}
        <div className="stats">
          <div
            className="card"
            style={{ cursor: "pointer" }}
            onClick={() => router.push("/admin/charts/userchart")}
          >
            <h4>Users</h4>
            <p>{stats?.users ?? 0}</p>
          </div>

          <div className="card">
            <h4>Orders</h4>
            <p>{stats?.orders ?? 0}</p>
          </div>

          <div className="card">
            <h4>Restaurants</h4>
            <p>{stats?.restaurants ?? 0}</p>
          </div>

          <div className="card">
            <h4>Delivery Partners</h4>
            <p>{stats?.deliveryPartners ?? 0}</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
