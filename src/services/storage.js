// src/services/storage.js
const KEY = "users_crud";

export const loadUsers = () => {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error("Erro loadUsers:", e);
    return [];
  }
};

export const saveUsers = (users) => {
  localStorage.setItem(KEY, JSON.stringify(users));
};

export const addUser = (user) => {
  const users = loadUsers();
  users.push(user);
  saveUsers(users);
};

export const updateUser = (user) => {
  const users = loadUsers().map((u) => (u.id === user.id ? user : u));
  saveUsers(users);
};

export const deleteUser = (id) => {
  const users = loadUsers().filter((u) => u.id !== id);
  saveUsers(users);
};
