"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import UserLineChart from "@/_components/UserLineChart";

const UserChartPage = () => {
  const router = useRouter();

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/charts/userchart")
      .then((res) => res.json())
      .then((json) => {
        if (json.success) {
          setData(json.data);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h2>Users with Most Orders</h2>

      {loading ? (
        <p>Loading chart...</p>
      ) : data.length === 0 ? (
        <p>No data found</p>
      ) : (
        <div style={{ width: "70%" }}>
          
          <UserLineChart data={data} />
        </div>
      )}

      <button
        style={{ marginTop: "20px" }}
        onClick={() => router.back()}
      >
        Back
      </button>
    </div>
  );
};

export default UserChartPage;
