import React, { useState, useEffect } from "react";

const UserForm = ({ onSubmit, existingUser }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
  });

  useEffect(() => {
    if (existingUser) setForm(existingUser);
  }, [existingUser]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email) {
      alert("Name and Email are required!");
      return;
    }
    onSubmit(form);
    setForm({ name: "", email: "", department: "" });
  };

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <h5 className="card-title text-center mb-3">
          {existingUser ? "✏️ Edit User" : "➕ Add New User"}
        </h5>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input
              className="form-control"
              name="name"
              value={form.name}
              placeholder="Enter full name"
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={form.email}
              placeholder="Enter email"
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Department</label>
            <input
              className="form-control"
              name="department"
              value={form.department}
              placeholder="Enter department"
              onChange={handleChange}
            />
          </div>

          <button className="btn btn-primary w-100" type="submit">
            {existingUser ? "Update User ✅" : "Add User 🚀"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UserForm;