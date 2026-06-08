import { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function Cadastro() {
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  async function cadastrar() {
    if (!nome || !email || !senha) {
      alert("Preencha todos os campos.");
      return;
    }

    try {
      const resposta = await fetch(
        "http://localhost:3001/cadastro",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            nome,
            email,
            senha,
          }),
        }
      );

      const dados = await resposta.json();

      if (dados.erro) {
        alert(dados.erro);
        return;
      }

      alert("Cadastro realizado com sucesso!");

      navigate("/login");
    } catch (erro) {
      console.error(erro);
      alert("Erro ao cadastrar usuário.");
    }
  }

return (

  <div
    style={{
      minHeight: "100vh",
      background:
        "linear-gradient(135deg,#020617,#0f172a,#1e293b)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
    }}
  >
    <div
      style={{
        width: "450px",
        background: "#0f172a",
        padding: "40px",
        borderRadius: "20px",
        border: "1px solid #1e293b",
        boxShadow:
          "0 0 25px rgba(0,255,255,.25)",
      }}
    >
      <h1
        style={{
         fontSize: "32px",
          fontWeight: "900",
          background:
            "linear-gradient(90deg,#00ffff,#3b82f6)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          textAlign: "center",
          marginBottom: "10px",
        }}
      >
        👨‍🎓 Cadastro de Aluno
      </h1>

```
  <p
    style={{
      textAlign: "center",
      color: "#94a3b8",
      marginBottom: "30px",
    }}
  >
    Crie sua conta para acessar a biblioteca
  </p>

  <input
    type="text"
    placeholder="Nome"
    value={nome}
    onChange={(e) => setNome(e.target.value)}
    style={{
      width: "100%",
      padding: "14px",
      marginBottom: "12px",
      borderRadius: "12px",
      border: "1px solid #334155",
      background: "#020617",
      color: "white",
      outline: "none",
    }}
  />

  <input
    type="email"
    placeholder="Email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    style={{
      width: "100%",
      padding: "14px",
      marginBottom: "12px",
      borderRadius: "12px",
      border: "1px solid #334155",
      background: "#020617",
      color: "white",
      outline: "none",
    }}
  />

  <input
    type="password"
    placeholder="Senha"
    value={senha}
    onChange={(e) => setSenha(e.target.value)}
    style={{
      width: "100%",
      padding: "14px",
      marginBottom: "20px",
      borderRadius: "12px",
      border: "1px solid #334155",
      background: "#020617",
      color: "white",
      outline: "none",
    }}
  />

  <button
    onClick={cadastrar}
    style={{
      width: "100%",
      padding: "14px",
      border: "none",
      borderRadius: "12px",
      background:
        "linear-gradient(90deg,#00ffff,#3b82f6)",
      color: "#000",
      fontWeight: "bold",
      fontSize: "16px",
      cursor: "pointer",
    }}
  >
    🚀 Cadastrar
  </button>
    </div>
  </div>
);
}