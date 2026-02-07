"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const AdminRestaurants = () => {
  const router = useRouter();
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // protect page
    const admin = localStorage.getItem("admin");
    if (!admin) {
      router.push("/admin/admin-auth");
      return;
    }

    // fetch restaurants
    fetch("/api/admin/restaurant")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setRestaurants(data.data);
        }
      })
      .catch((err) => console.error("Restaurants fetch error:", err))
      .finally(() => setLoading(false));
  }, [router]);

  if (loading) return <h2>Loading Restaurants...</h2>;

  return (
    <div>
      <h2>All Restaurants</h2>

      {restaurants.length === 0 && <p>No restaurants found</p>}

      <table border="1" cellPadding="10" width="100%">
        <thead>
          <tr>
            <th>Restaurant Name</th>
            <th>Email</th>
            <th>City</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {restaurants.map((r) => (
            <tr key={r._id}>
              <td>{r.name || r.restaurantName}</td>
              <td>{r.email}</td>
              <td>{r.city || "-"}</td>
              <td style={{ textTransform: "capitalize" }}>
                {r.status || "pending"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminRestaurants;
