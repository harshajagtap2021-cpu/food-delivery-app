"use client"
import RestaurantHeader from "@/_components/RestauranHeader";
import './../style.css'
import AddFoodItem from "@/_components/AddFoodItems";
import { useState } from "react";
import FooodItemList from "@/_components/FoodItemList";
import EditFoodItem from "./[id]/page";

const Dashboard = () => {
  const [addItem, setAddItem] = useState(false);

  return (
    <div>
      <RestaurantHeader/>

      <button onClick={() => setAddItem(true)}>Add Food</button>
      
      <button onClick={() => setAddItem(false)}>Dashboard</button>

      {addItem ? <AddFoodItem /> : <FooodItemList/>}
      
    </div>
  );
};

export default Dashboard;