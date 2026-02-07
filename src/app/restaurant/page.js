'use client'
import { useState } from "react"; // ✅ Required for useState
import RestaurantLogin from "@/_components/RestaurantLogin";
import RestaurantSignUp from "@/_components/RestaurantSignUp";
import RestaurantHeader from "@/_components/RestauranHeader";
import RestaurantFooter from "@/_components/RestaurantFooter";

const Restaurant =()=>{
  const[login,setLogin]=useState(true);
  
 return(
     <>
     <div className="container">
      <center>
        <RestaurantHeader/>
      
        
        <h1>Restaurant Login/Signup Page</h1>

      {login ? <RestaurantLogin /> : <RestaurantSignUp />}

      <div>
        <button className="button-link" onClick={() => setLogin(!login)}>
          {login ? "Do not have an account? Sign Up" : "Already have an account? Login"}
        </button>
      </div>
      <RestaurantFooter/>
      </center>
      </div>
        
     </>
     
 );
}

export default Restaurant;