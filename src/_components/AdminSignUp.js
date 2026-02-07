"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const AdminSignup = () => {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({}); // ✅ FIX

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    setErrors((p) => ({ ...p, [name]: "" }));
  };

  const handleSignUp = async (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!formData.name) newErrors.name = "Name required";
    if (!formData.email) newErrors.email = "Email required";
    if (!formData.password) newErrors.password = "Password required";
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "signup",
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        alert(json.message || "Signup failed");
        return;
      }

      alert("Admin created successfully");
      router.push("/admin/dashboard");
    } catch (err) {
      console.error("Admin signup error:", err);
      alert("Something went wrong");
    }
  };

  return (
    <form onSubmit={handleSignUp} autoComplete="on" noValidate>
      {[
        { name: "name", type: "text", label: "Enter name", autoComplete: "name" },
        { name: "email", type: "email", label: "Enter email id", autoComplete: "email" },
        { name: "password", type: "password", label: "Enter password", autoComplete: "new-password" },
        { name: "confirmPassword", type: "password", label: "Confirm password", autoComplete: "new-password" },
      ].map(({ name, type, label, autoComplete }) => (
        <div className="input-wrapper" key={name}>
          <input
            type={type}
            name={name}
            value={formData[name]}
            onChange={handleChange}
            placeholder={errors[name] || label}
            className={`input-field ${errors[name] ? "input-error" : ""}`}
            autoComplete={autoComplete}
          />
        </div>
      ))}

      <div className="input-wrapper">
        <button type="submit" className="button">
          Sign Up
        </button>
      </div>
    </form>
  );
};

export default AdminSignup;
