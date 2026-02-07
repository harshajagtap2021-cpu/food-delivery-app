"use client";
import { useEffect, useState } from "react";
import { useRouter, } from "next/navigation";
import DeliverySignUp from "@/_components/DeliverySignup";
import DeliveryLogin from "@/_components/DeliveryLogin";
import DeliveryHeader from "@/_components/DeliveryHeader";
import RestaurantFooter from "@/_components/RestaurantFooter";

const DeliveryAuth = (props) => {
    const [login, setLogin] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const delivery = JSON.parse(localStorage.getItem("delivery"));

        if (!delivery?.id) {
            router.replace("/delivery-auth");
        }
    }, []);

    return (
        <div>
            <DeliveryHeader />

            <div className="container">
                <h1>{login ? "Delivery Login" : "Delivery Signup"}</h1>

                {login ? (
                    <DeliveryLogin />
                ) : (
                    <DeliverySignUp />
                )}
            </div>

            <button className="button-link" onClick={() => setLogin((s) => !s)}>
                {login ? "Don't have an account? Signup" : "Already have an account? Login"}
            </button>

            <RestaurantFooter />
        </div>
    );
};

export default DeliveryAuth;
