// src/App.jsx
import React, { useState } from "react";
import "./styles.css";
import SignInForm from "./Login";
import SignUpForm from "./Cadastro";
import EsqueceuSenha from "./EsqueceuSenha"; // ajuste de nome para o componente usado abaixo
import UsersPage from "./pages/Users";

export default function App() {
  const [view, setView] = useState("auth"); // "auth" | "forgot" | "users"
  const [type, setType] = useState("Entrar"); // controla overlay (Entrar | Cadastre-se)

  const handleOnClick = (text) => {
    if (text !== type) {
      setType(text);
    }
  };

  // Se estiver na view de "esqueceu senha"
  if (view === "forgot") {
    return (
      <div className="App">
        <header style={{ padding: 12, borderBottom: "1px solid #eee" }}>
          <button className="btn btn-outline-secondary me-2" onClick={() => setView("auth")}>
            Voltar
          </button>
          <button className="btn btn-outline-success" onClick={() => setView("users")}>
            Gerenciar Usuários
          </button>
        </header>
        <main style={{ padding: 20 }}>
          <EsqueceuSenha onBack={() => setView("auth")} />
        </main>
      </div>
    );
  }

  // Se estiver na view de CRUD de usuários
  if (view === "users") {
    return (
      <div className="App">
        <header style={{ padding: 12, borderBottom: "1px solid #eee" }}>
          <button className="btn btn-outline-secondary me-2" onClick={() => setView("auth")}>
            Voltar à Autenticação
          </button>
        </header>
        <main style={{ padding: 20 }}>
          <UsersPage />
        </main>
      </div>
    );
  }

  // view === "auth" (padrão) — mantém layout de SignUp / SignIn com overlay
  const containerClass =
    "container " + (type === "Cadastre-se" ? "right-panel-active" : "");

  return (
    <div className="App">
      <header style={{ padding: 12, borderBottom: "1px solid #eee", display: "flex", gap: 8 }}>
        <button className="btn btn-outline-primary" onClick={() => setView("auth")}>
          Autenticação
        </button>
        <button className="btn btn-outline-success" onClick={() => setView("users")}>
          Gerenciar Usuários
        </button>
      </header>

      <div style={{ padding: 16 }}>
        <div className={containerClass} id="container">
          <SignUpForm />
          <SignInForm onForgotPassword={() => setView("forgot")} />

          <div className="overlay-container">
            <div className="overlay">
              <div className="overlay-panel overlay-left">
                <h1>Bem-vindo de volta!</h1>
                <p>Para continuar conectado conosco, faça login com suas informações</p>
                <button
                  className="ghost"
                  id="Entrar"
                  onClick={() => handleOnClick("Entrar")}
                >
                  Entrar
                </button>
              </div>

              <div className="overlay-panel overlay-right">
                <h1>Olá, amigo!</h1>
                <p>Entre com seu e-mail e comece sua jornada conosco</p>
                <button
                  className="ghost"
                  id="Cadastre-se"
                  onClick={() => handleOnClick("Cadastre-se")}
                >
                  Cadastre-se
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
