"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const UserSignUp = (props) => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name:"",
    email: "",
    password: "",
    confirmPassword: "",
    city: "",
    address: "",
    contact: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    setErrors((p) => ({ ...p, [name]: "" }));
  };

  const handleSignUp = async (e) => {
  e.preventDefault();

  const { email, password, confirmPassword } = formData;
console.log("formData:", formData);
  const newErrors = {};

  if (!email) newErrors.email = "Email required";
  if (!password) newErrors.password = "Password required";
  if (password !== confirmPassword) newErrors.confirmPassword = "Passwords do not match";

  if (Object.keys(newErrors).length) {
    setErrors(newErrors);
    return;
  }
try {
  const res = await fetch("/api/restaurant/user", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });

  const json = await res.json();
  if (!res.ok) {
    alert(json.message || "Signup failed");
    return;
  }
  localStorage.setItem("user", JSON.stringify({
  id: json.user.id,
  name: json.user.name,
  email: json.user.email,
  city: json.user.city,
  address: json.user.address,
  contact: json.user.contact
  }));
  console.log(localStorage.getItem('user'));
if(props?.redirect?.order){
        router.push('/order');
      }else{
        router.push("/");
      }
  alert("Signup successful!");


} catch (err) {
  console.error("Signup error:", err);
  alert("Something went wrong");
}

};


  return (
    <div >
      <form onSubmit={handleSignUp} autoComplete="on" noValidate>
        {[
          { name: "name", type: "name", label: "Enter name", autoComplete: "name" },
          { name: "email", type: "email", label: "Enter email id", autoComplete: "email" },
          { name: "password", type: "password", label: "Enter password", autoComplete: "new-password" },
          { name: "confirmPassword", type: "password", label: "Confirm password", autoComplete: "new-password" },
          { name: "city", type: "text", label: "Enter city", autoComplete: "address-level2" },
          { name: "address", type: "text", label: "Enter full address", autoComplete: "street-address" },
          { name: "contact", type: "text", label: "Enter contact no.", autoComplete: "tel" },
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

export default UserSignUp;
