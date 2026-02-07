"use client";

import CustomerHeader from "@/_components/CustomerHeader";
import RestaurantFooter from "@/_components/RestaurantFooter";
import UserLogin from "@/_components/UserLogin";
import UserSignUp from "@/_components/UserSignUp";
import { useState } from "react";
import { useSearchParams } from "next/navigation";

const UserAuth = (props) => {
  // explicit boolean state
  const [login, setLogin] = useState(false);

  // read search params on client
  const searchParams = useSearchParams();
  const redirectOrder = searchParams?.get("order") === "true";

  return (
    <div>
       <center>
      <CustomerHeader />
      <div className="container">
        
        <h1>{login ? "User Login" : "User Signup"}</h1>


        {login ? (
          <UserLogin redirect={{ order: redirectOrder }} />
        ) : (
          <UserSignUp redirect={{ order: redirectOrder }} />
        )}
      </div>

      <button className="button-link" onClick={() => setLogin((s) => !s)}>
        {login ? "Don't have an account? Signup" : "Already have an account? Login"}
      </button>
      <RestaurantFooter />
      </center>
    </div>
  );
};

export default UserAuth;
