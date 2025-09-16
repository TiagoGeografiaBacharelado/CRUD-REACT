import React, { useState } from "react";
import "./styles.css";
import SignInForm from "./Login";
import SignUpForm from "./Cadastro";
import Logo from "./assets/Coruja1.png";
import Logo2 from "./assets/Coruja3.png";


export default function App() {
  const [type, setType] = useState("Entrar");

  const handleOnClick = (text) => {
    if (text !== type) {
      setType(text);
    }
  };

  const containerClass =
    "container " + (type === "Cadastre-se" ? "right-panel-active" : "");

  return (
    <div className="App d-flex justify-content-center align-items-center vh-100">
      <div className={containerClass} id="container">
        {/* Cadastro */}
        <SignUpForm />

        {/* Login */}
        <SignInForm />

        {/* Painéis laterais (overlay) */}
        <div className="overlay-container">
          <div className="overlay">
            {/* Painel da esquerda (Login) */}
            <div className="overlay-panel overlay-left">
              <img
                src={Logo2}
                alt="Logo Edu Finance"
                style={{ width: "190px", marginBottom: "20px" }}
              />
               <h1 className="mb-3">Seja bem-vindo a EduFinance!</h1>
              
              <p className="my-3">Para continuar conectado conosco, faça login com suas informações</p>
              <button
                className="ghost btn"
                id="Entrar"
                onClick={() => handleOnClick("Entrar")}
              >
                Entrar
              </button>
            </div>

            {/* Painel da direita (Cadastro) */}
            <div className="overlay-panel overlay-right">
              <img
                src={Logo}
                alt="Logo Edu Finance"
                style={{ width: "150px", marginBottom: "20px" }}
              />
              <h1 className="mb-3">Bem-vindo de volta!</h1>
              <p className="my-3">Ainda não possui cadastro? Clique no botão abaixo</p>
              <button
                className="ghost btn"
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
  );
}
