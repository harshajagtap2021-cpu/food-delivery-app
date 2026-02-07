"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const CustomerHeader = ({ cart = [], removeCartData = false }) => {
  const [user, setUser] = useState(null);
  const [mounted, setMounted] = useState(false);
  const [totalItems, setTotalItems] = useState(0);


  useEffect(() => {
    setMounted(true);

    try {
      const stored = JSON.parse(localStorage.getItem("cart") || "[]");
      setTotalItems(stored.length);
    } catch (e) { }
    try {
      const raw = localStorage.getItem("user");
      if (raw) setUser(JSON.parse(raw));
    } catch (e) {
      setUser(null);
    }
  }, []);
  useEffect(() => {
    try {
      const storedCart = JSON.parse(localStorage.getItem("cart") || "[]");
      setTotalItems(storedCart.length);

    } catch { }
  }, [cart]);

  useEffect(() => {
    if (removeCartData) {
      setTotalItems(0);
    }
  }, [removeCartData]);

  if (!mounted) return null;

  return (
    <div className="header-wrapper">
      <div className="logo">
        <img src="/logo.jpg" alt="Logo" className="logo-img" />
      </div>

      <nav>
        <ul className="nav-menu">
          <li><Link href="/">Home</Link></li>
          {user ? (
            <>
              <li><Link href="/myprofile">{user.name}</Link></li>

              <li>
                <Link
                  href="#"
                  onClick={() => {
                    localStorage.removeItem("user");
                    setUser(null);
                    window.location.reload();
                  }}
                >
                  Logout
                </Link>
              </li>
            </>
          ) : (
            <>
            
              <li><Link href="/user-auth">Signup</Link></li>

            </>
          )}

          <li>
            <Link href={totalItems > 0 ? "/cart" : "#"}>
              Cart {totalItems}
            </Link>

          </li>

          <li><Link href="/">Add Restaurant</Link></li>

          <nav>

            <li><Link href="/delivery-auth">Delivery Partner</Link></li>


          </nav>
        </ul>
      </nav>
    </div>
  );
};

export default CustomerHeader;
