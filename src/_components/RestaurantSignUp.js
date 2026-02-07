'use client';
import { useState } from 'react';

const RestaurantSignUp = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    restaurantName: '',
    city: '',
    address: '',
    contact: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' })); // clear specific error
  };

  const handleSubmit = async () => {
    let newErrors = {};

    // Check empty fields
    Object.entries(formData).forEach(([key, value]) => {
      if (!value.trim()) {
        newErrors[key] = `Enter ${key}`;
      }
    });

    // Check if passwords match
    if (
      formData.password &&
      formData.confirmPassword &&
      formData.password !== formData.confirmPassword
    ) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    console.log(formData);
    try {
      const response = await fetch('/api/restaurant', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          restaurantName: formData.restaurantName,
          city: formData.city,
          address: formData.address,
          contact: formData.contact
        })
      });

      const result = await response.json();
      console.log(result);

      if (result.result) {
        delete result.data.password;
        localStorage.setItem('restaurantUser', JSON.stringify(result.data));
        window.location.href = "/restaurant/dashboard";
      } else {
        alert("Signup failed!");
      }
    } catch (error) {
      console.error("Signup error:", error);
      alert("Something went wrong.");
    }
  };

  return (
    <>
      <h3>SignUp Component</h3>
      <div>
        {[
          { name: 'email', type: 'email', label: 'Enter email id' },
          { name: 'password', type: 'password', label: 'Enter password' },
          { name: 'confirmPassword', type: 'password', label: 'Confirm password' },
          { name: 'restaurantName', type: 'text', label: 'Enter Restaurant name' },
          { name: 'city', type: 'text', label: 'Enter city' },
          { name: 'address', type: 'text', label: 'Enter full address' },
          { name: 'contact', type: 'text', label: 'Enter contact no.' }
        ].map(({ name, type, label }) => (
          <div className="input-wrapper" key={name}>
            <input
              type={type}
              name={name}
              value={formData[name]}
              onChange={handleChange}
              placeholder={errors[name] || label}
              className={`input-field ${errors[name] ? 'input-error' : ''}`}
            />
          </div>
        ))}

        <div className="input-wrapper">
          <button className="button" onClick={handleSubmit}>
            SignUp
          </button>
        </div>
      </div>


    </>
  );
};

export default RestaurantSignUp;
