// src/components/UserList.jsx
import React from "react";

export default function UserList({ users, onEdit, onDelete }) {
  return (
    <table className="table table-striped">
      <thead>
        <tr>
          <th>Nome</th>
          <th>CPF</th>
          <th>Telefone</th>
          <th>E-mail</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        {users.length === 0 && (
          <tr><td colSpan="5">Nenhum usuário cadastrado.</td></tr>
        )}
        {users.map((u) => (
          <tr key={u.id}>
            <td>{u.name}</td>
            <td>{u.cpf}</td>
            <td>{u.phone}</td>
            <td>{u.email}</td>
            <td>
              <button className="btn btn-sm btn-info me-2" onClick={() => onEdit(u)}>Editar</button>
              <button className="btn btn-sm btn-danger" onClick={() => { if (confirm("Confirmar exclusão?")) onDelete(u.id); }}>Excluir</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
