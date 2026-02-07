"use client";
import { useState,useEffect } from "react";
import RestaurantFooter from "@/_components/RestaurantFooter";
import AdminLogin from "@/_components/AdminLogin";
import AdminSignUp from "@/_components/AdminSignUp";
import { useRouter } from "next/navigation";



const AdminAuth = () => {
const router=useRouter();
  const [login, setLogin] = useState(true);

useEffect(() => {
    const admin = localStorage.getItem("admin");
    if (admin) {
      router.push("/admin/dashboard");
    }
  }, [router]);

  return (
    <div>
      <center>
      

        <div className="container">
          <h1>{login ? "Admin Login" : "Admin Signup"}</h1>

          {login ? <AdminLogin/>:<AdminSignUp/>}
        </div>

        <button
          className="button-link"
          onClick={() => setLogin((s) => !s)}
        >
          {login
            ? "Don't have an account? Signup"
            : "Already have an account? Login"}
        </button>

        <RestaurantFooter />
      </center>
    </div>
  );
};

export default AdminAuth;
