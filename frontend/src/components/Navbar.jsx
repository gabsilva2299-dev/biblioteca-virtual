import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  if (
    location.pathname === "/login" ||
    location.pathname === "/cadastro"
  ) {
    return null;
  }

  return (
    <nav
      style={{
        background: "#0f172a",
        padding: "20px",
        display: "flex",
        justifyContent: "center",
        gap: "20px",
      }}
    >
      <Link to="/catalogo">Catálogo</Link>

      <Link to="/meus-emprestimos">
        Meus Empréstimos
      </Link>

      {localStorage.getItem("tipo") === "admin" && (
  <Link to="/admin">Admin</Link>
)}
    </nav>
  );
}