import React, { useEffect, useState } from "react";
import UserForm from "../components/UserForm";
import UserList from "../components/UserList";
import { loadUsers, addUser, updateUser, deleteUser } from "../services/storage";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [editing, setEditing] = useState(null);

  useEffect(() => setUsers(loadUsers()), []);

  const handleSave = (user) => {
    if (users.some(u => u.id === user.id)) updateUser(user);
    else addUser(user);
    setUsers(loadUsers());
    setEditing(null);
  };

  const handleDelete = (id) => {
    deleteUser(id);
    setUsers(loadUsers());
    if (editing && editing.id === id) setEditing(null);
  };

  return (
    <div className="container">
      <div className="py-3">
        <h3 className="mb-3">Gerenciar Usuários</h3>
        <div className="row g-3">
          <div className="col-lg-5">
            <UserForm onSave={handleSave} editingUser={editing} onCancel={() => setEditing(null)} />
          </div>
          <div className="col-lg-7">
            <UserList users={users} onEdit={(u) => setEditing(u)} onDelete={handleDelete} />
          </div>
        </div>
      </div>
    </div>
  );
}
