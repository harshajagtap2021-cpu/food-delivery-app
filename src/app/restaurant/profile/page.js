"use client";
import RestaurantHeader from "@/_components/RestauranHeader";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";



export default function RestaurantProfile() {
    const [restaurant, setRestaurant] = useState(null);
  const router =useRouter();
    useEffect(() => {
        const stored = JSON.parse(localStorage.getItem("restaurantUser"));

        if (!stored) {
            console.log("No restaurant logged in");
            return;
        }

        fetch(`/api/restaurant/profile?id=${stored._id}`)
            .then((res) => res.json())
            .then((data) => {
                if (data.success) {
                    setRestaurant(data.data);
                }
            });
    }, []);

    if (!restaurant) {
        return <h2>Loading Restaurant Profile...</h2>;
    }

    return (

        <div className="profile-container">
            <RestaurantHeader />
            <h1 className="profile-title">Restaurant Profile</h1>

            <div className="profile-card">


                <p><strong>Restaurant Name:</strong> {restaurant.name}</p>
                <p><strong>Email:</strong> {restaurant.email}</p>
                <p><strong>Contact:</strong> {restaurant.contact}</p>
                <p><strong>Address:</strong> {restaurant.address}</p>


                <button
                    className="edit-btn"
                    onClick={() => router.push("/restaurant/profile/edit")}
                >
                    Edit Profile
                </button>
            </div>
        </div>
    );
}
