"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const UserLogin = (props) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const loginHandle = async (e) => {
    e?.preventDefault?.();
    if (!email || !password) {
      alert("Enter email and password");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/restaurant/user/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const json = await res.json();
      console.log("login response", json);

      if (!res.ok) {
        alert(json.message || "Login failed");
        setLoading(false);
        return;
      }

      // take server user (should now include city/address/contact)
      const s = json.user || {};

      const userToStore = {
        id: s.id || s._id || null,
        name: s.name || email.split("@")[0],
        email: s.email || email,
        city: s.city || "",
        address: s.address || "",
        contact: s.contact || ""
      };

      localStorage.setItem("user", JSON.stringify(userToStore));
      console.log("Saved user to localStorage:", localStorage.getItem("user"));
      if(props?.redirect?.order){
        router.push('/order');
      }else{
        router.push("/");
      }

      alert(json.message || "Login successful");

      
    } catch (err) {
      console.error("Login error:", err);
      alert("Something went wrong. Check console.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={loginHandle}>
      <div className="input-wrapper">
        <input
          type="email"
          placeholder="Enter email id"
          className="input-field"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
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
        {loading ? "Login" : "Login"}
      </button>
    </form>
  );
};

export default UserLogin;
