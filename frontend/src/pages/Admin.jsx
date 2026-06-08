import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Admin() {
  const usuario = JSON.parse(
    localStorage.getItem("usuario")
  );

  const navigate = useNavigate();

  const [livros, setLivros] = useState([]);
  const [alunos, setAlunos] = useState([]);
  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");
  const [categoria, setCategoria] = useState("");
  const [quantidade, setQuantidade] = useState("");
  const [alunoSelecionado, setAlunoSelecionado] =
    useState("");
  const [editandoId, setEditandoId] =
    useState(null);

  // ADICIONE ISSO SE ESTIVER USANDO BUSCA
const [busca, setBusca] = useState("");

const livrosDisponiveis = livros.filter(
  (livro) => livro.disponivel
).length;

const livrosEmprestados = livros.filter(
  (livro) => !livro.disponivel
).length;

const livrosAtrasados = livros.filter(
  (livro) =>
    !livro.disponivel &&
    livro.dataDevolucao &&
    new Date(livro.dataDevolucao) < new Date()
).length;

 const tipo = localStorage.getItem("tipo");
 useEffect(() => {

  if (tipo !== "admin") {
    navigate("/login");
    return;
  }

  carregarLivros();
  carregarAlunos();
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

  async function carregarAlunos() {
  try {
    const resposta = await fetch(
      "http://localhost:3001/alunos"
    );

    const dados = await resposta.json();

    setAlunos(dados);
  } catch (erro) {
    console.error(erro);
  }
}

  async function cadastrarLivro() {
    if (!titulo || !autor) {
      alert("Preencha pelo menos Título e Autor");
      return;
    }

    try {
      const resposta = await fetch(
        "http://localhost:3001/livros",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            titulo,
            autor,
            categoria,
            quantidade,
          }),
        }
      );

      const dados = await resposta.json();

      alert(dados.mensagem);

      carregarLivros();

      setTitulo("");
      setAutor("");
      setCategoria("");
      setQuantidade("");
    } catch (erro) {
      console.error(erro);
      alert("Erro ao cadastrar livro.");
    }
  }

  async function salvarAlteracoes() {
    try {
      await fetch(
        `http://localhost:3001/livros/${editandoId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            titulo,
            autor,
            categoria,
            quantidade,
          }),
        }
      );

      carregarLivros();

      setTitulo("");
      setAutor("");
      setCategoria("");
      setQuantidade("");
      setEditandoId(null);

      alert("Livro atualizado com sucesso!");
    } catch (erro) {
      console.error(erro);
      alert("Erro ao atualizar livro.");
    }
  }

  async function excluirLivro(id) {
    try {
      await fetch(
        `http://localhost:3001/livros/${id}`,
        {
          method: "DELETE",
        }
      );

      carregarLivros();
    } catch (erro) {
      console.error(erro);
    }
  }

 async function emprestarLivro(id) {
  if (!alunoSelecionado) {
    alert("Selecione um aluno.");
    return;
  }

  const data = prompt(
    "Data de devolução (ex: 25/06/2026):"
  );

  if (!data) return;

  try {
    await fetch(
      `http://localhost:3001/emprestar/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          aluno: alunoSelecionado,
          dataDevolucao: data,
        }),
      }
    );

    carregarLivros();

    alert("Livro emprestado com sucesso!");
  } catch (erro) {
    console.error(erro);
  }
}

async function devolverLivro(id) {
  try {
    await fetch(
      `http://localhost:3001/devolver/${id}`,
      {
        method: "PUT",
      }
    );

    carregarLivros();

    alert("Livro devolvido!");
  } catch (erro) {
    console.error(erro);
  }

}

const inputStyle = {
width: "100%",
padding: "12px",
borderRadius: "10px",
border: "1px solid #334155",
background: "#020617",
color: "white",
outline: "none",
fontSize: "15px",
};

return (
  <div
    style={{
      minHeight: "100vh",
      padding: "40px",
      color: "white",
      background:
        "linear-gradient(135deg,#020617,#0f172a,#1e293b)",
    }}
  >
    <h1>📚 Painel do Bibliotecário</h1>

    <p>Logado como: {usuario?.nome}</p>

    <button
  onClick={() => {
    localStorage.removeItem("usuario");
    localStorage.removeItem("tipo");
    navigate("/login");
  }}
  style={{
    padding: "10px 20px",
    background: "red",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    marginBottom: "20px",
  }}
>
  🚪 Sair
</button>

    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit,minmax(220px,1fr))",
        gap: "20px",
        marginTop: "20px",
        marginBottom: "30px",
      }}
    >
      <div style={{ background:"#0f172a", padding:"20px", borderRadius:"15px" }}>
        <h3>📚 Livros</h3>
        <h1>{livros.length}</h1>
      </div>

      <div style={{ background:"#0f172a", padding:"20px", borderRadius:"15px" }}>
        <h3>👨‍🎓 Alunos</h3>
        <h1>{alunos.length}</h1>
      </div>

      <div style={{ background:"#0f172a", padding:"20px", borderRadius:"15px" }}>
        <h3>📖 Emprestados</h3>
        <h1>{livrosEmprestados}</h1>
      </div>

      <div style={{ background:"#0f172a", padding:"20px", borderRadius:"15px" }}>
        <h3>⚠️ Atrasados</h3>
        <h1>{livrosAtrasados}</h1>
      </div>
    </div>

    <div
      style={{
        background:"#0f172a",
        padding:"20px",
        borderRadius:"15px",
      }}
    >

    <div
      style={{
        background:"#0f172a",
        padding:"20px",
        borderRadius:"15px",
      }}
    >
<h2
  style={{
    textAlign: "center",
    marginBottom: "25px",
    fontSize: "30px",
  }}
>
  {editandoId
    ? "✏️ Editar Livro"
    : "📚 Cadastrar Livro"}
</h2>

<div
  style={{
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "15px",
    marginBottom: "20px",
  }}
>
  <input
    placeholder="Título"
    value={titulo}
    onChange={(e) => setTitulo(e.target.value)}
    style={inputStyle}
  />

  <input
    placeholder="Autor"
    value={autor}
    onChange={(e) => setAutor(e.target.value)}
    style={inputStyle}
  />

  <input
    placeholder="Categoria"
    value={categoria}
    onChange={(e) => setCategoria(e.target.value)}
    style={inputStyle}
  />

  <input
    placeholder="Quantidade"
    value={quantidade}
    onChange={(e) => setQuantidade(e.target.value)}
    style={inputStyle}
  />
</div>

<input
  placeholder="🔍 Buscar livro..."
  value={busca}
  onChange={(e) => setBusca(e.target.value)}
  style={{
    ...inputStyle,
    width: "100%",
    marginBottom: "15px",
  }}
/>

<select
  value={alunoSelecionado}
  onChange={(e) =>
    setAlunoSelecionado(e.target.value)
  }
  style={{
    ...inputStyle,
    width: "100%",
    marginBottom: "20px",
  }}
>
  <option value="">
    Selecione um aluno
  </option>

  {alunos.map((aluno) => (
    <option
      key={aluno.id}
      value={aluno.nome}
    >
      {aluno.nome}
    </option>
  ))}
</select>

<button
  onClick={
    editandoId
      ? salvarAlteracoes
      : cadastrarLivro
  }
  style={{
    width: "100%",
    padding: "15px",
    border: "none",
    borderRadius: "12px",
    background:
      "linear-gradient(90deg,#06b6d4,#2563eb)",
    color: "white",
    fontWeight: "bold",
    fontSize: "16px",
    cursor: "pointer",
  }}
>
  {editandoId
    ? "Salvar Alterações"
    : "Cadastrar Livro"}
</button>
    </div>

  <h2 style={{ marginTop: "30px" }}>
  Livros Cadastrados
</h2>

{livros
  .filter(
    (livro) =>
      livro.titulo
        .toLowerCase()
        .includes(busca.toLowerCase()) ||
      livro.autor
        .toLowerCase()
        .includes(busca.toLowerCase()) ||
      livro.categoria
        .toLowerCase()
        .includes(busca.toLowerCase())
  )
  .map((livro) => (
    <div
      key={livro.id}
      style={{
        background: "#1e293b",
        padding: "15px",
        marginTop: "10px",
        borderRadius: "10px",
      }}
    >
      <h3>
        #{livro.id} - {livro.titulo}
      </h3>

      <p>Autor: {livro.autor}</p>

      <p>Categoria: {livro.categoria}</p>

      <p>Quantidade: {livro.quantidade}</p>

      <p>
        Status:
        {livro.disponivel
          ? " ✅ Disponível"
          : " ❌ Emprestado"}
      </p>

      {!livro.disponivel && (
        <>
          <p>Aluno: {livro.aluno}</p>

          <p>
            Devolver até:
            {" "}
            {livro.dataDevolucao}
          </p>
        </>
      )}

      <button
        onClick={() =>
          emprestarLivro(livro.id)
        }
        disabled={!livro.disponivel}
      >
        📖 Emprestar
      </button>

      {!livro.disponivel && (
        <button
          onClick={() =>
            devolverLivro(livro.id)
          }
          style={{
            marginLeft: "10px",
          }}
        >
          ↩️ Devolver
        </button>
      )}

      <button
        onClick={() => {
          setTitulo(livro.titulo);
          setAutor(livro.autor);
          setCategoria(livro.categoria);
          setQuantidade(livro.quantidade);
          setEditandoId(livro.id);
        }}
        style={{
          marginLeft: "10px",
        }}
      >
        ✏️ Editar
      </button>

      <button
        onClick={() =>
          excluirLivro(livro.id)
        }
        style={{
          marginLeft: "10px",
          background: "red",
          color: "white",
        }}
      >
        🗑️ Excluir
      </button>
    </div>
  ))}

</div>
</div>
);
}