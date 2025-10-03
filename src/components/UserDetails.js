import React from "react";
import { useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";

function UserDetails() {
  const { id } = useParams();
  const user = useSelector((state) =>
    state.users.list.find((u) => u.id.toString() === id)
  );

  if (!user) {
    return (
      <div>
        <p>User not found.</p>
        <Link to="/">⬅ Back to Users</Link>
      </div>
    );
  }

  return (
    <div>
      <h2>User Details</h2>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <Link to="/">⬅ Back to Users</Link>
    </div>
  );
}

export default UserDetails;
