"use client";
import CustomerHeader from "@/_components/CustomerHeader";
import RestaurantFooter from "@/_components/RestaurantFooter";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { TAX, DELIVERY_CHARGES } from "../../lib/constant";

const Page = () => {
  const router = useRouter();
  const [cartStorage, setCartStorage] = useState([]);

  const orderNow = () => {
    if (JSON.parse(localStorage.getItem("user"))) {
      router.push("/order");
    } else {
      router.push("/user-auth?order=true");
    }
  };

  useEffect(() => {
    try {
      const stored = localStorage.getItem("cart");
      setCartStorage(stored ? JSON.parse(stored) : []);
    } catch (e) {
      setCartStorage([]);
    }
  }, []);

  const saveCart = (data) => {
    setCartStorage(data);
    localStorage.setItem("cart", JSON.stringify(data));
  };

  // Increase quantity
  const increaseQty = (id) => {
    const updated = cartStorage.map((item) =>
      item._id === id
        ? { ...item, qty: (item.qty || 1) + 1 }
        : item
    );
    saveCart(updated);
  };

  // Decrease quantity
  const decreaseQty = (id) => {
    const updated = cartStorage
      .map((item) =>
        item._id === id
          ? { ...item, qty: (item.qty || 1) - 1 }
          : item
      )
      .filter((item) => item.qty > 0); // remove if qty = 0
    saveCart(updated);
  };

  const handleRemoveClick = (item) => {
    const id = item._id || item.id;
    const updated = cartStorage.filter((c) => (c._id || c.id) !== id);
    saveCart(updated);
  };

  const total = cartStorage.reduce((sum, item) => {
    return sum + item.price * (item.qty || 1);
  }, 0);

  return (
    <div className="restaurant-details-page">
      <CustomerHeader />

      <section className="menu-section">
        <h2>Cart Items</h2>

        {cartStorage.length === 0 ? (
          <div className="empty">No food items found in cart.</div>
        ) : (
          <div className="food-grid">
            {cartStorage.map((f) => (
              <div key={f._id} className="food-card">
                {f.path ? (
                  <img src={f.path} alt={f.name} className="food-img" />
                ) : (
                  <div>No image</div>
                )}

                <div className="food-body">
                  <h3>{f.name}</h3>
                  <div>₹ {f.price}</div>
                  <p>{f.description}</p>

                  {/* Quantity Section */}
                  <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    <button onClick={() => decreaseQty(f._id)}>-</button>
                    <span>{f.qty || 1}</span>
                    <button onClick={() => increaseQty(f._id)}>+</button>
                  </div>

                  <p>Total: ₹{f.price * (f.qty || 1)}</p>

                  <button onClick={() => handleRemoveClick(f)}>Remove</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="back-row">
        <button
          onClick={() =>
            window.history.length > 1 ? router.back() : router.push("/")
          }
          className="back-btn"
        >
          Back
        </button>
      </div>

      <div className="total-wrapper">
        <div className="row">
          <span>Food Charges : </span>
          <span>{total}</span>
        </div>

        <div className="row">
          <span>Tax : </span>
          <span>{(total * TAX) / 100}</span>
        </div>

        <div className="row">
          <span>Delivery Charges: </span>
          <span>{DELIVERY_CHARGES}</span>
        </div>

        <div className="row">
          <span>Total Amount : </span>
          <span>{total + DELIVERY_CHARGES + (total * TAX) / 100}</span>
        </div>
      </div>

      <div className="order">
        <button onClick={orderNow}>Order Now</button>
      </div>

      <RestaurantFooter />
    </div>
  );
};

export default Page;
