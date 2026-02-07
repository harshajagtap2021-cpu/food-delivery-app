"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const AdminUsers = () => {
  const router = useRouter();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // protect page + fetch users
  useEffect(() => {
    const admin = localStorage.getItem("admin");
    if (!admin) {
      router.push("/admin/admin-auth");
      return;
    }

    fetch("/api/admin/users")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setUsers(data.data);
        }
      })
      .finally(() => setLoading(false));
  }, [router]);

  if (loading) return <h2>Loading Users...</h2>;

  return (
    <div>
      <h2>All Users</h2>

      {users.length === 0 && <p>No users found</p>}

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>City</th>
            <th>Address</th>
            <th>Contacts</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.city || "-"}</td>
              <td>{u.address || "-"} </td>
              <td>{u.contact || "-"} </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminUsers;
