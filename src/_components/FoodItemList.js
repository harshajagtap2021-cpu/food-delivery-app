"use client";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";


const FoodItemList = () => {
  const [foodItems, setFoodItems] = useState([]);
  const router= useRouter()
 
  useEffect(() => {
    loadFoodItems();
  }, []);

  const loadFoodItems = async () => {
    const stored = localStorage.getItem("restaurantUser");
    if (!stored) {
      alert("Restaurant not logged in!");
      return;
    }

    const restaurant = JSON.parse(stored);

    let response = await fetch(
      `http://localhost:3000/api/restaurant/foods?restro_id=${restaurant._id}`
    );

    response = await response.json();
    if (response.success) {
      setFoodItems(response.data)

    } else {
      alert("food item list not loading")
    }
  };

// ✅ DELETE handler
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this food item?")) return;

    try {
      const res = await fetch(`http://localhost:3000/api/restaurant/foods/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();
      console.log("Delete response:", data);

      if (data.success) {
        alert("Food item deleted successfully!");
        // Remove deleted item from UI instantly
        setFoodItems((prev) => prev.filter((item) => item._id !== id));
      } else {
        alert(data.message || "Failed to delete item");
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert("Error deleting item. Check console for details.");
    }
  };


  return (
    <div>
      <h1>Food Items</h1>

      <table className="food-table">
        <thead>
          <tr>
            <th>S.N</th>
            <th>Name</th>
            <th>Price</th>
            <th>Description</th>
            <th>Image</th>
            <th>Operations</th>
          </tr>
        </thead>

        <tbody>
          {foodItems && foodItems.length > 0 ? (
            foodItems.map((item, key) => (
              <tr key={key}>
                <td>{key + 1}</td>
                <td>{item.name}</td>
                <td>{item.price}</td>
                <td>{item.description}</td>
                <td>

                  <img
                    src={item.path}
                    alt={item.name}

                  />
                </td>
                <td>
                  <button onClick={() => handleDelete(item._id)}>Delete</button>
                  <button onClick={()=>router.push('/restaurant/dashboard/'+item._id)}>Edit</button>

                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">No food items found</td>
            </tr>
          )}
        </tbody>

      </table>
    </div>
  );
};

export default FoodItemList;
