"use client";
import { useState, useEffect } from "react";

const AddFoodItem = () => {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    path: "",
    description: "",
    restro_id: "",
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    // Try three places (in order):
    // 1) a simple stored id under "restaurantId"
    // 2) a JSON object stored under "restaurantUser" (common pattern)
    // 3) nothing (show warning)
    let restaurantId = null;

    try {
      const idFromKey = localStorage.getItem("restaurantId");
      if (idFromKey) {
        restaurantId = idFromKey;
      } else {
        const raw = localStorage.getItem("restaurantUser");
        if (raw) {
          try {
            const parsed = JSON.parse(raw);
            // parsed may be { _id: "...", email: ... } or { id: "..." }
            restaurantId = parsed._id || parsed.id || null;
          } catch (e) {
            console.warn("Could not parse restaurantUser from localStorage:", e);
          }
        }
      }
    } catch (e) {
      console.warn("localStorage not available:", e);
    }

    if (restaurantId) {
      setFormData(prev => ({ ...prev, restro_id: restaurantId }));
      console.log("Using restro_id:", restaurantId);
    } else {
      console.warn("No restaurant id found in localStorage. Set it at login (localStorage.setItem('restaurantUser', JSON.stringify(user)) or set 'restaurantId').");
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: "" }));
  };

  const handleAddFoodItem = async () => {
    setMessage("");
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Enter food name";
    if (!formData.price.toString().trim()) newErrors.price = "Enter price";
    if (!formData.path.trim()) newErrors.path = "Enter image path";
    if (!formData.description.trim()) newErrors.description = "Enter description";
    if (!formData.restro_id) newErrors.restro_id = "Restaurant id missing";

    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }

    try {
      const payload = {
        name: formData.name.trim(),
        price: Number(formData.price),
        path: formData.path.trim(),
        description: formData.description.trim(),
        restro_id: formData.restro_id,
      };

      console.log("Sending POST body:", payload);

      const res = await fetch("/api/restaurant/foods", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const text = await res.text();
      let result;
      try {
        result = JSON.parse(text);
      } catch (e) {
        console.error("Server did not return JSON. Raw response:", text.slice(0, 2000));
        setMessage("❌ Server responded with an error - check server logs.");
        return;
      }

      console.log("Server response:", res.status, result);

      if (res.ok && result.success) {
        setMessage("✅ Food added successfully!");
        setFormData(prev => ({ ...prev, name: "", price: "", path: "", description: "" })); // keep restro_id
        setErrors({});
      } else {
        setMessage("❌ Failed to add food: " + (result.message || JSON.stringify(result)));
      }
    } catch (err) {
      console.error("Error adding food:", err);
      setMessage("❌ Something went wrong. See console.");
    }
  };

  return (
    <div className="container">
      <h1>Add New Food Item</h1>

      {[
        { name: "name", label: "Enter food name" },
        { name: "price", label: "Enter price" },
        { name: "path", label: "Enter image path" },
        { name: "description", label: "Enter description" },
      ].map(({ name, label }) => (
        <div className="input-wrapper" key={name}>
          <input
            type="text"
            name={name}
            value={formData[name]}
            onChange={handleChange}
            placeholder={errors[name] || label}
            className={`input-field ${errors[name] ? "input-error" : ""}`}
          />
        </div>
      ))}

      <button onClick={handleAddFoodItem} style={{ marginTop: 12 }}>Add Food</button>

      {message && <p style={{ marginTop: 10 }}>{message}</p>}
    </div>
  );
};

export default AddFoodItem;
