import React from "react";

function SignInForm() {
  const [state, setState] = React.useState({
    email: "",
    password: ""
  });

  const handleChange = (evt) => {
    const value = evt.target.value;
    setState({
      ...state,
      [evt.target.name]: value
    });
  };

  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleOnSubmit = (evt) => {
    evt.preventDefault();

    const { email, password } = state;

    if (email === "" || password === "") {
      alert("Por favor, preencha os campos de E-mail e Senha!");
      return;
    }

    if (!isValidEmail(email)) {
      alert("Por favor, insira um e-mail válido!");
      return;
    }

    alert(`Login realizado!\nEmail: ${email}\nSenha: ${"******"}`);

    // Limpa os campos
    setState({ email: "", password: "" });
  };

  return (
    <div className="form-container sign-in-container">
      <form onSubmit={handleOnSubmit} className="w-100">
        <h1 className="mb-3">Entrar</h1>

        <div className="social-container d-flex justify-content-center mb-3">
          <a href="#" className="social">
            <i className="fab fa-facebook-f" />
          </a>
          <a href="#" className="social">
            <i className="fab fa-google-plus-g" />
          </a>
          <a href="#" className="social">
            <i className="fab fa-linkedin-in" />
          </a>
        </div>

        <span className="mb-3">ou use sua conta</span>

        <div className="form-group w-100">
          <input
            type="email"
            className="form-control mb-2"
            placeholder="Email"
            name="email"
            value={state.email}
            onChange={handleChange}
          />
        </div>

        <div className="form-group w-100">
          <input
            type="password"
            className="form-control mb-2"
            name="password"
            placeholder="Senha"
            value={state.password}
            onChange={handleChange}
          />
        </div>

        <a href="#" className="text-decoration-none">
          Esqueceu sua senha?
        </a>

        <button type="submit" className="btn mt-3">
          Entrar
        </button>
      </form>
    </div>
  );
}

export default SignInForm;
