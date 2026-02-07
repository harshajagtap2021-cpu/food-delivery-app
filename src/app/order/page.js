"use client";
import CustomerHeader from "@/_components/CustomerHeader";
import RestaurantFooter from "@/_components/RestaurantFooter";
import { useEffect, useState } from "react";
import { TAX, DELIVERY_CHARGES } from "../../lib/constant";
import { useRouter } from "next/navigation";

const Page = () => {
  const [userStorage, setUserStorage] = useState(null);
  const [cartStorage, setCartStorage] = useState([]);
  const [loading, setLoading] = useState(false);
  const [removeCartData, setRemoveCartData] = useState(false);
  const router = useRouter();

  useEffect(() => {
    try {
      const stored = localStorage.getItem("cart");
      setCartStorage(stored ? JSON.parse(stored) : []);
    } catch (e) {
      console.error("Cart load error:", e);
      setCartStorage([]);
    }

    try {
      const rawUser = localStorage.getItem("user");
      setUserStorage(rawUser ? JSON.parse(rawUser) : null);
    } catch (e) {
      console.error("User load error:", e);
      setUserStorage(null);
    }
  }, []);

  const total = cartStorage.reduce((sum, item) => {
    return sum + (item.price || 0) * (item.qty || 1);
  }, 0);

  const finalamount = total + DELIVERY_CHARGES + (total * TAX) / 100;

  const orderNow = async () => {
    try {
      setLoading(true);

      const user_id = JSON.parse(localStorage.getItem("user"))?.id;
      const cart_items = JSON.parse(localStorage.getItem("cart")) || [];
      const city = JSON.parse(localStorage.getItem("user"))?.city;

   

      if (!user_id) {
  setLoading(false);
  alert("Please login");
  return;
}

if (cart_items.length === 0) {
  setLoading(false);
  alert("Your cart is empty");
  return;
}


      const deliveryResponse = await fetch(`/api/deliverypartner/${city}`);
      const deliveryJson = await deliveryResponse.json();

      if (!deliveryJson?.partners || deliveryJson.partners.length === 0) {
        alert("No delivery partner available right now.");
        setLoading(false);
        return;
      }

      const deliveryIds = deliveryJson.partners.map((p) => p._id);
      const deliveryBoy_Id =
        deliveryIds[Math.floor(Math.random() * deliveryIds.length)];

      console.log("Random Delivery Boy:", deliveryBoy_Id);

      const res_id =
        cart_items[0]?.resId ||
        cart_items[0]?.restaurantId ||
        cart_items[0]?.restoId ||
        cart_items[0]?.restaurant ||
        cart_items[0]?.resto ||
        cart_items[0]?.resto_id ||
        null;

      const items = cart_items.map((it) => ({
        foodId: it._id || it.id,
        name: it.name,
        price: it.price,
        qty: it.qty || 1,
        restaurantId:
          it.restaurantId || it.resId || it.restoId || null,
      }));

      const payload = {
        
        userId: user_id,
        items,
        total: finalamount,
        address: JSON.parse(localStorage.getItem("user"))?.address,
        city,
        contact: JSON.parse(localStorage.getItem("user"))?.contact,
        res_id:res_id,
        deliveryBoyId:deliveryBoy_Id,
        status: "confirm",
      };

      console.log("Payload Sending:", payload);

      const res = await fetch("/api/restaurant/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

    const json = await res.json();

      if (!res.ok) {
        alert(json.message || "Order failed");
        setLoading(false);
        return;
      }

      alert("Order placed successfully!");
      localStorage.removeItem("cart");
      setCartStorage([]);
      router.push("/myprofile");
    } catch (err) {
      console.error(err);
      alert("Error placing order.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="restaurant-details-page">
      <CustomerHeader removeCartData={removeCartData} />

      <div className="total-wrapper">
        <h2>User Details</h2>
        <div className="row">
          <span>Name </span>
          <span>{userStorage?.name}</span>
        </div>

        <div className="row">
          <span>Address </span>
          <span>{userStorage?.address}</span>
        </div>

        <div className="row">
          <span>Contacts No.</span>
          <span>{userStorage?.contact}</span>
        </div>

        <h2>Amount Details</h2>
        <div className="row">
          <span>Tax </span>
          <span>{(total * TAX) / 100}</span>
        </div>

        <div className="row">
          <span>Delivery Charges</span>
          <span>{DELIVERY_CHARGES}</span>
        </div>

        <div className="row">
          <span>Total Amount </span>
          <span>{finalamount}</span>
        </div>

        <h2>Payment Method</h2>
        <div className="row">
          <span>Cash on Delivery </span>
          <span>{finalamount}</span>
        </div>
      </div>

      <div className="order">
        <button
          type="button"
          onClick={orderNow}
          className="button"
          disabled={loading}
        >
          {loading ? "Placing order..." : "Place Your Order Now"}
        </button>
      </div>

      <RestaurantFooter />
    </div>
  );
};

export default Page;
