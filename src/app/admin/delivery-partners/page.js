"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const AdminDeliveryPartners = () => {
  const router = useRouter();
  const [partners, setPartners] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // protect page
    const admin = localStorage.getItem("admin");
    if (!admin) {
      router.push("/admin/admin-auth");
      return;
    }

    // fetch delivery partners
    fetch("/api/admin/delivery-partners")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setPartners(data.data);
        }
      })
      .catch((err) => console.error("Delivery fetch error:", err))
      .finally(() => setLoading(false));
  }, [router]);

  if (loading) return <h2>Loading Delivery Partners...</h2>;

  return (
    <div>
      <h2>Delivery Partners</h2>

      {partners.length === 0 && <p>No delivery partners found</p>}

      <table border="1" cellPadding="10" width="100%">
        <thead>
          <tr>
            <th>Name</th>
            <th>Mobile</th>
            <th>City</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {partners.map((d) => (
            <tr key={d._id}>
              <td>{d.name}</td>
              <td>{d.mobile}</td>
              <td>{d.city || "-"}</td>
              <td style={{ textTransform: "capitalize" }}>
                {d.status || "active"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDeliveryPartners;
