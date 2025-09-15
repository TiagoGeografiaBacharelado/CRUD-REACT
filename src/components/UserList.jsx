import React from "react";

export default function UserList({ users, onEdit, onDelete }) {
  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h5 className="card-title mb-3">Lista de Usuários</h5>
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>Nome</th>
                <th>CPF</th>
                <th>Telefone</th>
                <th>E-mail</th>
                <th style={{ width: 160 }}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 && (
                <tr><td colSpan="5" className="text-center py-3">Nenhum usuário cadastrado.</td></tr>
              )}
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.cpf}</td>
                  <td>{u.phone}</td>
                  <td>{u.email}</td>
                  <td>
                    <div className="d-flex gap-2">
                      <button className="btn btn-sm btn-outline-info" onClick={() => onEdit(u)}>
                        ✏️ Editar
                      </button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => { if (confirm("Confirmar exclusão?")) onDelete(u.id); }}>
                        🗑️ Excluir
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
