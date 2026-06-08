import { Link } from "react-router-dom";

export default function Layout({ children }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        display: "flex",
      }}
    >
      {/* Menu lateral */}
      <aside
        style={{
          width: "250px",
          background: "#020617",
          borderRight: "1px solid #1e293b",
          padding: "30px 20px",
        }}
      >
        <h1
          style={{
            color: "#38bdf8",
            textAlign: "center",
            marginBottom: "40px",
          }}
        >
          📚 Biblioteca
        </h1>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          <Link style={linkStyle} to="/">
            🏠 Dashboard
          </Link>

          <Link style={linkStyle} to="/catalogo">
            📚 Livros
          </Link>

          <Link style={linkStyle} to="/emprestimos">
            📖 Empréstimos
          </Link>

          <Link style={linkStyle} to="/admin">
            ⚙️ Administração
          </Link>

<button
  onClick={() => {
    localStorage.clear();
    window.location.href = "/login";
  }}
  style={{
    ...linkStyle,
    cursor: "pointer",
  }}
>
  🚪 Sair
</button>
        </div>
      </aside>

      {/* Área principal */}
      <div
        style={{
          flex: 1,
          padding: "30px",
        }}
      >
        {/* Barra superior */}
        <div
          style={{
            background: "#1e293b",
            borderRadius: "15px",
            padding: "20px",
            marginBottom: "25px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h2
            style={{
              color: "white",
              margin: 0,
            }}
          >
            Sistema Biblioteca Virtual
          </h2>

          <div
            style={{
              color: "#94a3b8",
            }}
          >
            Online 🟢
          </div>
        </div>

        {/* Conteúdo */}
        <div
          style={{
            background: "#1e293b",
            borderRadius: "20px",
            padding: "25px",
            minHeight: "80vh",
            color: "white",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

const linkStyle = {
  textDecoration: "none",
  color: "white",
  background: "#0f172a",
  padding: "14px",
  borderRadius: "12px",
  border: "1px solid #334155",
  fontWeight: "bold",
};