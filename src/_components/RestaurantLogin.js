'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

const RestaurantLogin = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const router = useRouter();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleLogin = async () => {
      
   const newErrors = {};
    if (!formData.email.trim()) newErrors.email = 'Enter email';
    if (!formData.password.trim()) newErrors.password = 'Enter password';
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    try {
  
       const response = await fetch('/api/restaurant', {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: formData.email,
        password: formData.password,
      }),
    });

    const data = await response.json();
    
    
    

    if (response.ok && data.result) {
      // ✅ Login successful
      localStorage.setItem("restaurantUser", JSON.stringify(data.data));
      alert("Login successful!");
      router.push("/restaurant/dashboard");
    } else {
      // ❌ Invalid credentials or API error
      alert(data.message || "Invalid email or password");
    }
  } catch (error) {
    
    console.error("Login error:", error);
  
    alert("Something went wrong. Please try again!");
  }
};

  return (
    <>
      <h3>Login Component</h3>
      <div>
        <div className="input-wrapper">
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder={errors.email || 'Enter email id'}
            className={`input-field ${errors.email ? 'input-error' : ''}`}
          />
        </div>
        <div className="input-wrapper">
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder={errors.password || 'Enter password'}
            className={`input-field ${errors.password ? 'input-error' : ''}`}
          />
        </div>
        <div className="input-wrapper">
          <button type="button" className="button" onClick={handleLogin}>
            Login
          </button>
        </div>
      </div>
    </>
  );
};

export default RestaurantLogin;
