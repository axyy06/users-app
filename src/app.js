import React, { useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { fetchUsers } from "./features/usersSlice";
import UserList from "./components/UserList";
import UserDetails from "./components/UserDetails";
import AddUserForm from "./components/AddUserForm";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>User Management</h1>
      <nav>
        <Link to="/">Home</Link> | <Link to="/add">Add User</Link>
      </nav>
      <hr />

      <Routes>
        <Route path="/" element={<UserList />} />
        <Route path="/user/:id" element={<UserDetails />} />
        <Route path="/add" element={<AddUserForm />} />
      </Routes>
    </div>
  );
}

export default App;
