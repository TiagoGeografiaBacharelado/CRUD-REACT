// src/components/UserForm.jsx
import React, { useEffect, useState } from "react";

const empty = {
  id: null,
  name: "",
  cpf: "",
  phone: "",
  email: "",
  confirmEmail: "",
  password: "",
  confirmPassword: ""
};

const onlyDigits = (v) => (v || "").toString().replace(/\D/g, "");

export default function UserForm({ onSave, editingUser, onCancel }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingUser) {
      setForm({
        id: editingUser.id,
        name: editingUser.name || "",
        cpf: editingUser.cpf || "",
        phone: editingUser.phone || "",
        email: editingUser.email || "",
        confirmEmail: editingUser.email || "",
        password: editingUser.password || "",
        confirmPassword: editingUser.password || ""
      });
    } else {
      setForm(empty);
      setErrors({});
    }
  }, [editingUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const validate = () => {
    const err = {};
    if (!form.name || form.name.trim().length < 3) err.name = "Nome mínimo 3 caracteres.";
    if (onlyDigits(form.cpf).length !== 11) err.cpf = "CPF deve ter 11 dígitos.";
    const pd = onlyDigits(form.phone).length;
    if (pd !== 10 && pd !== 11) err.phone = "Telefone inválido (10 ou 11 dígitos).";
    if (!/.+@.+\..+/.test(form.email)) err.email = "E-mail inválido.";
    if (form.email !== form.confirmEmail) err.confirmEmail = "Emails não conferem.";
    if (!form.password || form.password.length < 8) err.password = "Senha mínimo 8 caracteres.";
    if (form.password !== form.confirmPassword) err.confirmPassword = "Senhas não conferem.";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const userToSave = {
      id: form.id || Date.now(),
      name: form.name.trim(),
      cpf: onlyDigits(form.cpf),
      phone: onlyDigits(form.phone),
      email: form.email.trim().toLowerCase(),
      password: form.password
    };
    onSave(userToSave);
    setForm(empty);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-2">
        <label>Nome completo</label>
        <input name="name" className="form-control" value={form.name} onChange={handleChange} />
        {errors.name && <small className="text-danger">{errors.name}</small>}
      </div>

      <div className="mb-2">
        <label>CPF</label>
        <input name="cpf" className="form-control" value={form.cpf} onChange={handleChange} placeholder="000.000.000-00" />
        {errors.cpf && <small className="text-danger">{errors.cpf}</small>}
      </div>

      <div className="mb-2">
        <label>Telefone</label>
        <input name="phone" className="form-control" value={form.phone} onChange={handleChange} placeholder="(00) 00000-0000" />
        {errors.phone && <small className="text-danger">{errors.phone}</small>}
      </div>

      <div className="mb-2">
        <label>E-mail</label>
        <input name="email" className="form-control" value={form.email} onChange={handleChange} />
        {errors.email && <small className="text-danger">{errors.email}</small>}
      </div>

      <div className="mb-2">
        <label>Confirmar e-mail</label>
        <input name="confirmEmail" className="form-control" value={form.confirmEmail} onChange={handleChange} />
        {errors.confirmEmail && <small className="text-danger">{errors.confirmEmail}</small>}
      </div>

      <div className="mb-2">
        <label>Senha</label>
        <input type="password" name="password" className="form-control" value={form.password} onChange={handleChange} />
        {errors.password && <small className="text-danger">{errors.password}</small>}
      </div>

      <div className="mb-2">
        <label>Confirmar senha</label>
        <input type="password" name="confirmPassword" className="form-control" value={form.confirmPassword} onChange={handleChange} />
        {errors.confirmPassword && <small className="text-danger">{errors.confirmPassword}</small>}
      </div>

      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary">Salvar</button>
        {onCancel && <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancelar</button>}
      </div>
    </form>
  );
}
