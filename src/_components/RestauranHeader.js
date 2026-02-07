'use client';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const RestaurantHeader = () => {
  const [details, setDetails] = useState(null);
  const router = useRouter();
  const pathName = usePathname();

  useEffect(() => {
    try {
      
      const data = localStorage.getItem('restaurantUser');
  

      if (!data) {
        setDetails(null);
        if (pathName === '/restaurant/dashboard') {
          router.push('/restaurant'); // redirect to login if not logged in
        }
      } else {
        const parsed = JSON.parse(data);
        setDetails(parsed);

        if (pathName === '/restaurant') {
          router.push('/restaurant/dashboard'); // redirect to dashboard if logged in
        }
      }
    } catch (err) {
      console.error('Error reading localStorage:', err);
      setDetails(null);
    }
  }, [pathName, router]);

  // ✅ Logout function
  const logout = () => {
    localStorage.removeItem('restaurantUser'); // clear user

    router.push('/restaurant'); // redirect
  };

  return (
    <header className="header-wrapper">
      <div className="logo">
        <img src="/logo.jpg" alt="Logo" style={{ width: 100 }} />
      </div>

      <nav>
        <ul>
          <li><Link href="/">Home</Link></li>

          {details && details.email ? (
            <>
              <li><button onClick={logout}>Logout</button></li>
              <li><Link href="profile">Profile</Link></li>
            </>
          ) : (
            <li><Link href="/restaurant">Login/signup</Link></li>
          )}
        </ul>
      </nav>
    </header>
  );
};

export default RestaurantHeader;
