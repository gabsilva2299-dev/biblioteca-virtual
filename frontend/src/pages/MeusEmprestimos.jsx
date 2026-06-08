import { useEffect, useState } from "react";
import Layout from "../components/Layout";

export default function MeusEmprestimos() {
  const [emprestimos, setEmprestimos] = useState([]);

  const usuario = JSON.parse(
    localStorage.getItem("usuario")
  );

  useEffect(() => {
    async function carregarEmprestimos() {
      try {
        const resposta = await fetch(
          "http://localhost:3001/emprestados"
        );

        const dados = await resposta.json();

        const meusEmprestimos = dados.filter(
          (livro) =>
            livro.aluno?.toLowerCase() ===
            usuario?.nome?.toLowerCase()
        );

        setEmprestimos(meusEmprestimos);
      } catch (erro) {
        console.error(erro);
      }
    }

    carregarEmprestimos();
  }, []);

  return (
    <Layout>
      <div
        style={{
          minHeight: "100vh",
          padding: "30px",
          background:
            "linear-gradient(135deg,#020617,#0f172a,#1e293b)",
          color: "white",
        }}
      >
        <h1
          style={{
            fontSize: "42px",
            fontWeight: "900",
            background:
              "linear-gradient(90deg,#00ffff,#3b82f6)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textShadow:
              "0 0 30px rgba(0,255,255,.4)",
            marginBottom: "10px",
          }}
        >
          📖 Meus Empréstimos
        </h1>

        <p
          style={{
            color: "#94a3b8",
            marginBottom: "30px",
          }}
        >
          Livros atualmente emprestados para você
        </p>

        {emprestimos.length === 0 ? (
          <div
            style={{
              background: "#0f172a",
              padding: "25px",
              borderRadius: "20px",
              border: "1px solid #1e293b",
              boxShadow:
                "0 0 20px rgba(0,255,255,.15)",
            }}
          >
            📚 Nenhum livro emprestado.
          </div>
        ) : (
          emprestimos.map((livro) => (
            <div
              key={livro.id}
              style={{
                background: "#0f172a",
                padding: "25px",
                borderRadius: "20px",
                marginBottom: "20px",
                border: "1px solid #1e293b",
                boxShadow:
                  "0 0 15px rgba(0,255,255,.15)",
              }}
            >
              <h2
                style={{
                  color: "#00ffff",
                  marginBottom: "15px",
                }}
              >
                📚 {livro.titulo}
              </h2>

              <p>
                <strong>Autor:</strong> {livro.autor}
              </p>

              <p>
                <strong>Aluno:</strong> {livro.aluno}
              </p>

              <p>
                <strong>Devolução:</strong>{" "}
                {livro.dataDevolucao}
              </p>

              <p
                style={{
                  marginTop: "15px",
                  color: "#22c55e",
                  fontWeight: "bold",
                }}
              >
                ✅ Empréstimo ativo
              </p>
            </div>
          ))
        )}
      </div>
    </Layout>
  );
}