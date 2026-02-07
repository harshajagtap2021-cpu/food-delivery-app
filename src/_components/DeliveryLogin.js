"use client";

import { useEffect,useState } from "react";
import { useRouter } from "next/navigation";


const DeliveryLogin = () => {
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const delivery = JSON.parse(localStorage.getItem("delivery"));

    if (delivery?.id) {
      router.replace("/deliverydashboard");
    }
  }, []);

  const loginHandle = async (e) => {
    e?.preventDefault?.();

    if (!mobile || !password) {
      alert("Enter mobile and password");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/deliverypartner/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile, password }),
      });

      const json = await res.json();
      console.log("Delivery login response", json);

      if (!res.ok || !json.success) {
        alert(json.message || "Login failed");
        setLoading(false);
        return;
      }

      const s = json.user || {};

      const deliveryToStore = {
        id: s.id || s._id || null,
        name: s.name || "",
        mobile: s.mobile || "",
        city: s.city || "",
        address: s.address || "",
        contact: s.contact || ""
      };

      localStorage.setItem("delivery", JSON.stringify(deliveryToStore));

      console.log("Saved delivery to localStorage:", localStorage.getItem("delivery"));

      router.push("/deliverydashboard");

      alert(json.message || "Login successful");
    } catch (err) {
      console.error("Delivery login error:", err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
  
    <form onSubmit={loginHandle}>
      <div className="input-wrapper">
        
        <input
          type="tel"
          placeholder="Enter mobile no"
          className="input-field"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
        />
      </div>

      <div className="input-wrapper">
        <input
          type="password"
          placeholder="Enter password"
          className="input-field"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <button type="submit" className="button" disabled={loading}>
        {loading ? "Login..." : "Login"}
      </button>
    </form>
  );
};

export default DeliveryLogin;
