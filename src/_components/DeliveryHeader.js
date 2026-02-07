"use client";

import Link from "next/link";


const DeliveryHeader = () => {



  return (
    <div className="header-wrapper">

      <div className="logo">
        <img src="/logo.jpg" alt="Logo" className="logo-img" />
      </div>

      <nav className="nav-menu">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/delivery-auth">Signup</Link>
        </li>

        <li>
          <Link
            href="/delivery-auth"
            onClick={() => localStorage.removeItem("delivery")}
          >
            Logout
          </Link>
        </li>
      </nav>

    </div>
  );
};

export default DeliveryHeader;
