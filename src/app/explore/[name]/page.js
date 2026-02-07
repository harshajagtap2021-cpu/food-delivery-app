"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import CustomerHeader from "@/_components/CustomerHeader";
import RestaurantFooter from "@/_components/RestaurantFooter";

const Page = ({ params }) => {
  const id = params?.name;
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [details, setDetails] = useState(null);
  const [foodItems, setFoodItems] = useState([]);
  const [error, setError] = useState("");

  const [cart, setCart] = useState([]);
  const [qtyState, setQtyState] = useState({}); // { foodID: qty }

  // Load cart from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem("cart");
      if (raw) setCart(JSON.parse(raw));
    } catch (e) {}
  }, []);

  // Restaurant details
  useEffect(() => {
    if (!id) {
      setError("Restaurant id missing");
      setLoading(false);
      return;
    }
    fetchDetails();
  }, [id]);

  const fetchDetails = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/restaurant/customer/${id}`);
      const json = await res.json();

      if (!json.success) {
        setError(json.message || "Failed to load details");
      } else {
        setDetails(json.details || null);
        setFoodItems(json.foodItems || []);
      }
    } catch (err) {
      setError("Server error");
    } finally {
      setLoading(false);
    }
  };

  const saveCart = (newCart) => {
    localStorage.setItem("cart", JSON.stringify(newCart));
    setCart(newCart);
  };

  // Increase qty
  const increaseQty = (foodId) => {
    setQtyState((prev) => ({
      ...prev,
      [foodId]: (prev[foodId] || 1) + 1,
    }));
  };

  // Decrease qty
  const decreaseQty = (foodId) => {
    setQtyState((prev) => {
      let newQty = (prev[foodId] || 1) - 1;
      return { ...prev, [foodId]: newQty < 0 ? 0 : newQty };
    });
  };

  // Add or update item in cart
  const handleAddClick = (food, qty = 1) => {
    let current = [...cart];
    const idx = current.findIndex((c) => c._id === food._id);

    if (idx === -1) {
      current.push({
        _id: food._id,
        name: food.name,
        price: food.price,
        description: food.description || "",
        path: food.path || "",
        qty,
        resto_id: id,
      });
    } else {
      current[idx].qty = qty;
    }

    saveCart(current);
  };

  // Remove from cart completely
  const handleRemoveClick = (food) => {
    let current = [...cart];
    let updated = current.filter((c) => c._id !== food._id);
    saveCart(updated);

    setQtyState((prev) => ({ ...prev, [food._id]: 0 }));
  };

  const getCartQty = (id) => {
    const found = cart.find((c) => c._id === id);
    return found ? found.qty : 0;
  };

  // UI handling
  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;
  if (!details) return <div>No restaurant details found.</div>;

  return (
    <div className="restaurant-details-page">
      <CustomerHeader cart={cart} setCart={saveCart} />

      {/* Banner */}
      <div
        className="restaurant-hero"
        style={{
          backgroundImage: details.bannerPath
            ? `url(${details.bannerPath})`
            : `url('/image/food-banner.jpg')`,
        }}
      >
        <div className="hero-overlay">
          <h1 className="restaurant-title">{details.name}</h1>
        </div>
      </div>

      {/* Menu */}
      <section className="menu-section">
        <h2>Menu</h2>

        <div className="food-grid">
          {foodItems.map((f) => {
            const cartQty = getCartQty(f._id);
            const qty = qtyState[f._id] || cartQty || 0;

            return (
              <div key={f._id} className="food-card">
                <img src={f.path} alt={f.name} className="food-img" />

                <div className="food-body">
                  <h3>{f.name}</h3>
                  <div>₹ {f.price}</div>
                  <p>{f.description}</p>

                  {/* ADD TO CART → QUANTITY SWITCH UI */}
                  {qty === 0 ? (
                    <button
                      onClick={() => {
                        setQtyState((prev) => ({ ...prev, [f._id]: 1 }));
                        handleAddClick(f, 1);
                      }}
                    >
                      Add to cart
                    </button>
                  ) : (
                    <div style={{ display: "flex", gap: "10px" }}>
                      <button
                        onClick={() => {
                          decreaseQty(f._id);
                          let newQty = qty - 1;
                          if (newQty <= 0) {
                            handleRemoveClick(f);
                          } else {
                            handleAddClick(f, newQty);
                          }
                        }}
                      >
                        -
                      </button>

                      <span>{qty}</span>

                      <button
                        onClick={() => {
                          increaseQty(f._id);
                          let newQty = qty + 1;
                          handleAddClick(f, newQty);
                        }}
                      >
                        +
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <div className="back-row">
        <button onClick={() => router.back()}>Back</button>
      </div>

      <RestaurantFooter />
    </div>
  );
};

export default Page;
