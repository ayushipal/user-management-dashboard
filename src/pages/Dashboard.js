import React, { useState } from "react";
import useUsers from "../hooks/useUsers";
import UserTable from "../components/UserTable";
import UserForm from "../components/UserForm";
import Pagination from "../components/Pagination";
import { addUser, updateUser, deleteUser } from "../api/usersApi";
import { Navbar, Container, Spinner, Alert } from "react-bootstrap";

const Dashboard = () => {
  const { users, setUsers, loading, error } = useUsers();
  const [editingUser, setEditingUser] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [sortField, setSortField] = useState(null);

  const handleAddOrUpdate = async (user) => {
    try {
      if (editingUser) {
        await updateUser(editingUser.id, user);
        setUsers(
          users.map((u) => (u.id === editingUser.id ? { ...u, ...user } : u))
        );
        setEditingUser(null);
      } else {
        const res = await addUser(user);
        setUsers([...users, { ...user, id: res.data.id || Date.now() }]);
      }
    } catch (err) {
      alert("API failed: " + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      await deleteUser(id);
      setUsers(users.filter((u) => u.id !== id));
    } catch {
      alert("Failed to delete user");
    }
  };

  const handleSort = (field) => {
    setSortField(field);
  };

  const sortedUsers = sortField
    ? [...users].sort((a, b) =>
        a[sortField].toString().localeCompare(b[sortField].toString())
      )
    : users;

  const totalPages = Math.ceil(sortedUsers.length / rowsPerPage);
  const paginatedUsers = sortedUsers.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  if (loading)
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <Spinner animation="border" />
      </div>
    );

  if (error) return <Alert variant="danger">{error}</Alert>;

  return (
    <>
      {/* Navbar Heading */}
      <Navbar bg="dark" variant="dark" expand="lg" className="px-3 shadow-sm">
        <Container>
          <Navbar.Brand href="#">
            <span role="img" aria-label="logo">👥</span>{" "}
            <strong>User Management Dashboard</strong>
          </Navbar.Brand>
        </Container>
      </Navbar>

      <div className="container mt-4">
        <UserForm onSubmit={handleAddOrUpdate} existingUser={editingUser} />
        <UserTable
          users={paginatedUsers}
          onEdit={(u) => setEditingUser(u)}
          onDelete={handleDelete}
          onSort={handleSort}
        />
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
        <div className="mt-2">
          <label className="me-2">Rows per page:</label>
          <select
            value={rowsPerPage}
            onChange={(e) => setRowsPerPage(Number(e.target.value))}
          >
            {[10, 25, 50, 100].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
