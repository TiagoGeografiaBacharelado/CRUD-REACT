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

  const inputClass = (field) => `form-control ${errors[field] ? "is-invalid" : ""}`;

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h5 className="card-title mb-3">{form.id ? "Editar Usuário" : "Novo Usuário"}</h5>

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label className="form-label">Nome completo</label>
            <input name="name" className={inputClass("name")} value={form.name} onChange={handleChange} />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>

          <div className="row">
            <div className="mb-3 col-md-6">
              <label className="form-label">CPF</label>
              <input name="cpf" className={inputClass("cpf")} value={form.cpf} onChange={handleChange} placeholder="000.000.000-00" />
              {errors.cpf && <div className="invalid-feedback">{errors.cpf}</div>}
            </div>
            <div className="mb-3 col-md-6">
              <label className="form-label">Telefone</label>
              <input name="phone" className={inputClass("phone")} value={form.phone} onChange={handleChange} placeholder="(00) 00000-0000" />
              {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">E-mail</label>
            <input name="email" type="email" className={inputClass("email")} value={form.email} onChange={handleChange} />
            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label">Confirmar e-mail</label>
            <input name="confirmEmail" type="email" className={inputClass("confirmEmail")} value={form.confirmEmail} onChange={handleChange} />
            {errors.confirmEmail && <div className="invalid-feedback">{errors.confirmEmail}</div>}
          </div>

          <div className="row">
            <div className="mb-3 col-md-6">
              <label className="form-label">Senha</label>
              <input name="password" type="password" className={inputClass("password")} value={form.password} onChange={handleChange} />
              {errors.password && <div className="invalid-feedback">{errors.password}</div>}
            </div>
            <div className="mb-3 col-md-6">
              <label className="form-label">Confirmar senha</label>
              <input name="confirmPassword" type="password" className={inputClass("confirmPassword")} value={form.confirmPassword} onChange={handleChange} />
              {errors.confirmPassword && <div className="invalid-feedback">{errors.confirmPassword}</div>}
            </div>
          </div>

          <div className="d-flex justify-content-end gap-2">
            {onCancel && <button type="button" className="btn btn-outline-secondary" onClick={onCancel}>Cancelar</button>}
            <button type="submit" className="btn btn-primary">{form.id ? "Atualizar" : "Salvar"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
