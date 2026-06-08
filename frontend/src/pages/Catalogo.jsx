import { useEffect, useState } from "react";


export default function Catalogo() {
  const [livros, setLivros] = useState([]);
  const [busca, setBusca] = useState("");

  useEffect(() => {
    carregarLivros();
  }, []);

  async function carregarLivros() {
    try {
      const resposta = await fetch(
        "http://localhost:3001/livros"
      );

      const dados = await resposta.json();

      setLivros(dados);
    } catch (erro) {
      console.error(erro);
    }
  }

  const livrosFiltrados = livros.filter((livro) =>
    livro.titulo
      .toLowerCase()
      .includes(busca.toLowerCase()) ||
    livro.autor
      .toLowerCase()
      .includes(busca.toLowerCase()) ||
    livro.categoria?.toLowerCase()
  .includes(busca.toLowerCase())
  );

 return (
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
        fontSize: "32px",
        fontWeight: "900",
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
      📚 Catálogo da Biblioteca
    </h1>

    <p
      style={{
        textAlign: "center",
        color: "#94a3b8",
        marginBottom: "30px",
      }}
    >
      Explore todos os livros disponíveis
    </p>

    <input
      type="text"
      placeholder="🔍 Buscar livro, autor ou categoria..."
      value={busca}
      onChange={(e) => setBusca(e.target.value)}
      style={{
        width: "100%",
        padding: "14px",
        borderRadius: "12px",
        border: "1px solid #334155",
        background: "#020617",
        color: "white",
        outline: "none",
        marginBottom: "30px",
        fontSize: "16px",
      }}
    />

    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit,minmax(320px,1fr))",
        gap: "20px",
      }}
    >
      {livrosFiltrados.map((livro) => (
        <div
          key={livro.id}
          style={{
            background: "#0f172a",
            padding: "25px",
            borderRadius: "20px",
            border: "1px solid #1e293b",
            boxShadow:
              "0 0 15px rgba(0,255,255,.15)",
            transition: ".3s",
          }}
        >
          <h2
            style={{
              color: "#00ffff",
              marginBottom: "15px",
            }}
          >
            📖 {livro.titulo}
          </h2>

          <p>
            <strong>Autor:</strong> {livro.autor}
          </p>

          <p>
            <strong>Categoria:</strong>{" "}
            {livro.categoria}
          </p>

          <p>
            <strong>Quantidade:</strong>{" "}
            {livro.quantidade}
          </p>

          <p
            style={{
              marginTop: "10px",
              fontWeight: "bold",
              color: livro.disponivel
                ? "#22c55e"
                : "#ef4444",
            }}
          >
            {livro.disponivel
              ? "🟢 Disponível"
              : "🔴 Emprestado"}
          </p>

          {!livro.disponivel && (
            <p
              style={{
                marginTop: "10px",
                color: "#facc15",
              }}
            >
              👤 {livro.aluno}
            </p>
          )}
        </div>
      ))}
    </div>
  </div>
);
}