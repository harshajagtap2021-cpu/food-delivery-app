"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";


export default function EditRestaurantProfile() {
  const router = useRouter();
  const [restaurant, setRestaurant] = useState({
    name: "",
    email: "",
    contact: "",
    address: "",
  });

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("restaurantUser"));
    if (!stored) return;

    fetch(`/api/restaurant/profile?id=${stored._id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setRestaurant(data.data);
        }
      });
  }, []);

  const handleChange = (e) => {
    setRestaurant({ ...restaurant, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/restaurant/profile/edit", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(restaurant),
    });

    const data = await res.json();

    if (data.success) {
      alert("Profile Updated Successfully!");
      router.push("/restaurant/profile");
    }
  };

  return (
    <div className="edit-container">
      <h1>Edit Restaurant Profile</h1>

      <form className="edit-form" onSubmit={handleUpdate}>
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={restaurant.name}
          onChange={handleChange}
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={restaurant.email}
          onChange={handleChange}
        />

        <label>Contact</label>
        <input
          type="text"
          name="contact"
          value={restaurant.contact}
          onChange={handleChange}
        />

        <label>Address</label>
        <textarea
          name="address"
          rows="3"
          value={restaurant.address}
          onChange={handleChange}
        ></textarea>

        <button type="submit" className="update-btn">
          Update Profile
        </button>
      </form>
    </div>
  );
}
