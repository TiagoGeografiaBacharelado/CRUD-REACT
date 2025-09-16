import React from "react";

function SignUpForm() {
  const [state, setState] = React.useState({
    name: "",
    email: "",
    password: "",
    confirmpassword: ""
  });

  const handleChange = (evt) => {
    const value = evt.target.value;
    setState({
      ...state,
      [evt.target.name]: value
    });
  };

  const handleOnSubmit = (evt) => {
    evt.preventDefault();

    const { name, email, password, confirmpassword } = state;

    if (!email.includes("@") || !email.includes(".")) {
      alert("Por favor, insira um email válido.");
      return;
    }

    if (password.length < 8) {
      alert("A senha deve ter no mínimo 8 caracteres.");
      return;
    }

    if (password !== confirmpassword) {
      alert("As senhas não coincidem!");
      return;
    }

    alert(
      `Cadastro realizado!`
    );
    

    // Resetar campos
    setState({ name: "", email: "", password: "", confirmpassword: "", telefone: "", cpf: "" });
  };

  

  return (
    <div className="form-container sign-up-container">
  <form onSubmit={handleOnSubmit}>
    <h1 className="h1Cadastro">Criar Conta</h1>

    <div className="mb-1 text-start w-100">
      <label htmlFor="name" className="form-label mb-0">Nome*</label>
      <input
        type="text"
        className="form-control"
        name="name"
        id="name"
        value={state.name}
        onChange={handleChange}
        required
      />
    </div>

    <div className="mb-2 text-start w-100">
      <label htmlFor="email" className="form-label mb-0">Email*</label>
      <input
        type="email"
        className="form-control"
        name="email"
        id="email"
        value={state.email}
        onChange={handleChange}
        required
      />
    </div>

    <div className="mb-2 text-start w-100">
      <label htmlFor="password" className="form-label mb-0">Senha*</label>
      <input
        type="password"
        className="form-control"
        name="password"
        id="password"
        value={state.password}
        onChange={handleChange}
        required
      />
    </div>

    <div className="mb-2 text-start w-100">
      <label htmlFor="confirmpassword" className="form-label mb-0">Confirmar Senha*</label>
      <input
        type="password"
        className="form-control"
        name="confirmpassword"
        id="confirmpassword"
        value={state.confirmpassword}
        onChange={handleChange}
        required
      />
    </div>

    <div className="mb-2 text-start w-100">
      <label htmlFor="telefone" className="form-label mb-0">Telefone*</label>
      <input
        type="text"
        className="form-control"
        name="telefone"
        id="telefone"
        value={state.telefone}
        onChange={handleChange}
      />
    </div>

    <div className="mb-2 text-start w-100">
      <label htmlFor="cpf" className="form-label mb-0">CPF*</label>
      <input
        type="text"
        className="form-control"
        name="cpf"
        id="cpf"
        value={state.cpf}
        onChange={handleChange}
      />
    </div>

        <a href="Login.jsx" className="text-decoration-none">
          Já Possui uma conta? Faça login
        </a>

        <button type="submit" className="btn mt-3">
          Cadastre-se
        </button>
      </form>
    </div>
  );
}

export default SignUpForm;
