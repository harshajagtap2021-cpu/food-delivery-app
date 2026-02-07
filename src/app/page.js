"use client";
import { useEffect, useState } from "react";
import CustomerHeader from "@/_components/CustomerHeader";
import RestaurantFooter from "@/_components/RestaurantFooter";
import { useRouter } from "next/navigation";

export default function Home() {
  const [locations, setLocations] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState("");
  const [searchText, setSearchText] = useState("");
  const router = useRouter();

  useEffect(() => {
    loadLocations();
    loadRestaurants();
  }, []);

  const loadLocations = async () => {
    try {
      const res = await fetch("/api/restaurant/customer/locations");
      const json = await res.json();
      if (json.success) setLocations(json.result || []);
    } catch (e) {
      console.error("loadLocations error", e);
    }
  };

  const loadRestaurants = async (city = "", q = "") => {
    try {
      const params = new URLSearchParams();
      if (city) params.append("city", city);
      if (q) params.append("q", q);
      const url = "/api/restaurant/customer" + (params.toString() ? `?${params}` : "");
      const res = await fetch(url);
      const json = await res.json();
      if (json.success) setRestaurants(json.result || []);
      else setRestaurants([]);
    } catch (e) {
      console.error("loadRestaurants error", e);
      setRestaurants([]);
    }
  };

  const handleListItem = (city) => {
    setSelectedLocation(city);
    loadRestaurants(city, searchText);
  };

  const handleSearch = () => {
    loadRestaurants(selectedLocation, searchText);
  };

  return (
    <main>
      <CustomerHeader />

      <div className="main-page-banner">
        <h1>Food Delivery App</h1>

        <div className="input-wrapper">
          <div className="location-block">
            {/* <-- Native select box for city */}
            <select
              className="select-input"
              value={selectedLocation}
              onChange={(e) => handleListItem(e.target.value)}
            >
              <option value="">Select Place</option>
              {locations.map((loc, idx) => (
                <option key={idx} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          <input
            type="text"
            className="search-input"
            placeholder="Enter restaurant name"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />

          <button className="search-btn" onClick={handleSearch}>Search</button>
        </div>
      </div>

      <div className="restaurant-list-container">
        {restaurants.length === 0 ? (
          <div className="empty">No restaurants found.</div>
        ) : (
          restaurants.map((item) => (
            <div key={item._id} className="restaurant-card" onClick={() => router.push(`/explore/${item._id}`)}>
              <div className="left">
                <div className="title-row">
                  <span className="rest-name">{item.name}</span>
                  <span className="rest-contact">Contact: {item.contact}</span>
                </div>
                <div className="rest-line">
                  {item.city}{item.address ? `, ${item.address}` : ""} <span className="rest-email">• {item.email}</span>
                </div>
              </div>
              <div className="right">
                <div className="card-badge">Open</div>
              </div>
            </div>
          ))
        )}
      </div>

      <RestaurantFooter />
    </main>
  );
}
