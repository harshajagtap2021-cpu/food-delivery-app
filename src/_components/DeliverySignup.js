"use client";

import { useEffect,useState } from "react";
import { useRouter } from "next/navigation";


const DeliverySignUp = (props) => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    city: "",
    address: "",
    
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
      const delivery = JSON.parse(localStorage.getItem("delivery"));
  
      if (delivery?.id) {
        router.replace("/deliverydashboard");
      }
    }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    setErrors((p) => ({ ...p, [name]: "" }));
  };

  const handleSignUp = async (e) => {
    e?.preventDefault?.();

    const { mobile, password, confirmPassword, name } = formData;
    const newErrors = {};

    if (!name) newErrors.name = "Name required";
    if (!mobile) newErrors.mobile = "Mobile required";
    if (!password) newErrors.password = "Password required";
    if (password !== confirmPassword) newErrors.confirmPassword = "Passwords do not match";

    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }

    try {
      const res = await fetch("/api/deliverypartner/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        alert(json.message || "Signup failed");
        return;
      }

      
      localStorage.setItem(
        "delivery",
        JSON.stringify({
          id: json.user.id,
          name: json.user.name,
          mobile: json.user.mobile,
          city: json.user.city,
          address: json.user.address,
       
        })
      );

      if (props?.redirect?.order) {
        router.push("/order");
      } else {
        router.push("/deliverydashboard");
      }

      alert("Signup successful!");
    } catch (err) {
      console.error("Delivery signup error:", err);
      alert("Something went wrong");
    }
  };

  return (
    <div>
       
      <form onSubmit={handleSignUp} autoComplete="on" noValidate>
        {[
          { name: "name", type: "text", label: "Enter name", autoComplete: "name" },
          { name: "mobile", type: "tel", label: "Enter mobile", autoComplete: "tel" },
          { name: "password", type: "password", label: "Enter password", autoComplete: "new-password" },
          { name: "confirmPassword", type: "password", label: "Confirm password", autoComplete: "new-password" },
          { name: "city", type: "text", label: "Enter city", autoComplete: "address-level2" },
          { name: "address", type: "text", label: "Enter full address", autoComplete: "street-address" },
     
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
            SignUp
          </button>
        </div>
      </form>
    </div>
  );
};

export default DeliverySignUp;
