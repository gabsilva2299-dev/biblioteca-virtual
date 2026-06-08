import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#020617,#0f172a,#1e293b)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px",
        color: "white",
      }}
    >
      <div
        style={{
          textAlign: "center",
          maxWidth: "1100px",
          width: "100%",
        }}
      >
        <h1
          style={{
            fontSize: "70px",
            fontWeight: "900",
            background:
              "linear-gradient(90deg,#00ffff,#3b82f6)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            lineHeight: "1.2",
            marginBottom: "20px",
          }}
        >
          📚 Biblioteca Virtual
        </h1>

        <p
          style={{
            fontSize: "22px",
            color: "#94a3b8",
            marginBottom: "50px",
          }}
        >
          Sistema inteligente para gerenciamento
          de livros, alunos e empréstimos.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            flexWrap: "wrap",
            marginBottom: "70px",
          }}
        >
          <button
            onClick={() => navigate("/login")}
            style={{
              padding: "15px 40px",
              border: "none",
              borderRadius: "15px",
              background:
                "linear-gradient(90deg,#00ffff,#3b82f6)",
              color: "#000",
              fontWeight: "bold",
              fontSize: "18px",
              cursor: "pointer",
            }}
          >
            🚀 Entrar
          </button>

          <button
            onClick={() => navigate("/cadastro")}
            style={{
              padding: "15px 40px",
              borderRadius: "15px",
              border: "1px solid #00ffff",
              background: "transparent",
              color: "#00ffff",
              fontWeight: "bold",
              fontSize: "18px",
              cursor: "pointer",
            }}
          >
            👨‍🎓 Cadastrar
          </button>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(280px,1fr))",
            gap: "25px",
          }}
        >
          <div
            style={{
              background: "#0f172a",
              padding: "30px",
              borderRadius: "20px",
              border: "1px solid #1e293b",
              boxShadow:
                "0 0 20px rgba(0,255,255,.15)",
            }}
          >
            <h2>📚 Livros</h2>
            <p>
              Controle completo do acervo da
              biblioteca.
            </p>
          </div>

          <div
            style={{
              background: "#0f172a",
              padding: "30px",
              borderRadius: "20px",
              border: "1px solid #1e293b",
              boxShadow:
                "0 0 20px rgba(0,255,255,.15)",
            }}
          >
            <h2>👨‍🎓 Alunos</h2>
            <p>
              Cadastro e gerenciamento dos
              alunos.
            </p>
          </div>

          <div
            style={{
              background: "#0f172a",
              padding: "30px",
              borderRadius: "20px",
              border: "1px solid #1e293b",
              boxShadow:
                "0 0 20px rgba(0,255,255,.15)",
            }}
          >
            <h2>📖 Empréstimos</h2>
            <p>
              Controle de retiradas e
              devoluções.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}