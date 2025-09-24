// src/api/usersApi.js

const API_URL = "https://jsonplaceholder.typicode.com/users";

/**
 * Fetch all users
 */
export const getUsers = async () => {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Failed to fetch users");
    const data = await res.json();
    return { data };
  } catch (error) {
    console.error("getUsers error:", error);
    throw error;
  }
};

/**
 * Add a new user
 * @param {Object} user - { name, email, department }
 */
export const addUser = async (user) => {
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });
    if (!res.ok) throw new Error("Failed to add user");
    const data = await res.json();
    return { data };
  } catch (error) {
    console.error("addUser error:", error);
    throw error;
  }
};

/**
 * Update existing user
 * @param {number} id - user id
 * @param {Object} user - { name, email, department }
 */
export const updateUser = async (id, user) => {
  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });
    if (!res.ok) throw new Error("Failed to update user");
    const data = await res.json();
    return { data };
  } catch (error) {
    console.error("updateUser error:", error);
    throw error;
  }
};

/**
 * Delete a user
 * @param {number} id - user id
 */
export const deleteUser = async (id) => {
  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to delete user");
    return { data: { id } }; // Return deleted ID for frontend handling
  } catch (error) {
    console.error("deleteUser error:", error);
    throw error;
  }
};