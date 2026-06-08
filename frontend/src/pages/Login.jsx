import { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  async function fazerLogin() {
    try {
      const resposta = await fetch(
        "http://localhost:3001/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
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

      localStorage.setItem(
        "usuario",
        JSON.stringify(dados)
      );

      localStorage.setItem(
        "tipo",
        dados.tipo
      );

      if (dados.tipo === "admin") {
        navigate("/admin");
      } else {
        navigate("/catalogo");
      }
    } catch (erro) {
      console.error(erro);
      alert("Erro ao fazer login.");
    }
  }

  return (
  <div
    style={{
      minHeight: "100vh",
      background: "#020617",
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
        boxShadow: "0 0 25px rgba(0,255,255,0.3)",
      }}
    >
<h1
  style={{
    fontSize: "48px",
    fontWeight: "900",
    lineHeight: "1.2",
    letterSpacing: "1px",
    background:
      "linear-gradient(90deg,#00ffff,#3b82f6)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    textShadow:
      "0 0 30px rgba(0,255,255,.4)",
    marginBottom: "10px",
    textAlign: "center",
  }}
>
  📚 Biblioteca Virtual
</h1>

      <p
        style={{
          textAlign: "center",
          color: "#94a3b8",
          marginBottom: "30px",
        }}
      >
        Sistema Inteligente de Biblioteca Escolar
      </p>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "10px",
          borderRadius: "8px",
          border: "none",
        }}
      />

      <input
        type="password"
        placeholder="Senha"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "20px",
          borderRadius: "8px",
          border: "none",
        }}
      />

      <button
        onClick={fazerLogin}
        style={{
          width: "100%",
          padding: "12px",
          background: "#00ffff",
          border: "none",
          borderRadius: "8px",
          fontWeight: "bold",
          cursor: "pointer",
        }}
      >
        Entrar
      </button>

      <p
  style={{
    textAlign: "center",
    marginTop: "20px",
    color: "#94a3b8",
  }}
>
  Não possui uma conta?{" "}
  <span
    onClick={() => navigate("/cadastro")}
    style={{
      color: "#00ffff",
      cursor: "pointer",
      fontWeight: "bold",
    }}
  >
    Clique aqui
  </span>
</p>

    </div>
  </div>
);
}