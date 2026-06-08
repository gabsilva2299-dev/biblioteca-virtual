const express = require("express");
const cors = require("cors");
const db = require("./database");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    mensagem: "API da Biblioteca Virtual funcionando!"
  });
});

app.post("/livros", (req, res) => {
  const { titulo, autor, categoria, quantidade } = req.body;

  db.run(
    `
    INSERT INTO livros
    (titulo, autor, categoria, quantidade)
    VALUES (?, ?, ?, ?)
    `,
    [titulo, autor, categoria, quantidade],
    function (err) {
      if (err) {
        return res.status(500).json({
          erro: err.message
        });
      }

      res.json({
        mensagem: "Livro cadastrado com sucesso!",
        id: this.lastID
      });
    }
  );
});

app.get("/livros", (req, res) => {
  db.all(
    "SELECT * FROM livros",
    [],
    (err, rows) => {
      if (err) {
        return res.status(500).json({
          erro: err.message
        });
      }

      res.json(rows);
    }
  );
});
app.delete("/livros/:id", (req, res) => {
  const id = req.params.id;

  db.run(
    "DELETE FROM livros WHERE id = ?",
    [id],
    function (err) {
      if (err) {
        return res.status(500).json({
          erro: err.message
        });
      }

      res.json({
        mensagem: "Livro excluído com sucesso!"
      });
    }
  );
});

app.put("/livros/:id", (req, res) => {
  const id = req.params.id;

  const {
    titulo,
    autor,
    categoria,
    quantidade
  } = req.body;

  db.run(
    `
    UPDATE livros
    SET titulo = ?,
        autor = ?,
        categoria = ?,
        quantidade = ?
    WHERE id = ?
    `,
    [
      titulo,
      autor,
      categoria,
      quantidade,
      id
    ],
    function (err) {
      if (err) {
        return res.status(500).json({
          erro: err.message
        });
      }

      res.json({
        mensagem: "Livro atualizado com sucesso!"
      });
    }
  );
});

app.put("/emprestar/:id", (req, res) => {
  const id = req.params.id;

  const { aluno, dataDevolucao } = req.body;

  db.run(
    `
    UPDATE livros
    SET
      disponivel = 0,
      aluno = ?,
      dataDevolucao = ?
    WHERE id = ?
    `,
    [aluno, dataDevolucao, id],
    function (err) {
      if (err) {
        return res.status(500).json({
          erro: err.message,
        });
      }

      res.json({
        mensagem: "Livro emprestado com sucesso!",
      });
    }
  );
});

app.put("/devolver/:id", (req, res) => {
  const id = req.params.id;

  db.run(
    `
    UPDATE livros
    SET
      disponivel = 1,
      aluno = NULL,
      dataDevolucao = NULL
    WHERE id = ?
    `,
    [id],
    function (err) {
      if (err) {
        return res.status(500).json({
          erro: err.message,
        });
      }

      res.json({
        mensagem: "Livro devolvido com sucesso!",
      });
    }
  );
});

app.get("/emprestados", (req, res) => {
  db.all(
    `
    SELECT *
    FROM livros
    WHERE disponivel = 0
    `,
    [],
    (err, rows) => {
      if (err) {
        return res.status(500).json({
          erro: err.message,
        });
      }

      res.json(rows);
    }
  );
});

app.post("/cadastro", (req, res) => {
  const { nome, email, senha } = req.body;

  db.run(
    `
    INSERT INTO usuarios
    (nome, email, senha)
    VALUES (?, ?, ?)
    `,
    [nome, email, senha],
    function (err) {
      if (err) {
        return res.status(500).json({
          erro: "Email já cadastrado."
        });
      }

      res.json({
        mensagem: "Usuário cadastrado com sucesso!"
      });
    }
  );
});

app.get("/criar-admin", (req, res) => {
  db.run(
    `
    INSERT INTO usuarios
    (nome, email, senha, tipo)
    VALUES (?, ?, ?, ?)
    `,
    [
      "Bibliotecario",
      "admin@biblioteca.com",
      "123456",
      "admin"
    ],
    function (err) {
      if (err) {
        return res.json({
          mensagem: "Admin já existe"
        });
      }

      res.json({
        mensagem: "Admin criado"
      });
    }
  );
});

app.post("/login", (req, res) => {
  const { email, senha } = req.body;

  db.get(
    `
    SELECT * FROM usuarios
    WHERE email = ? AND senha = ?
    `,
    [email, senha],
    (err, usuario) => {
      if (err) {
        return res.status(500).json({
          erro: err.message,
        });
      }

      if (!usuario) {
        return res.status(401).json({
          erro: "Email ou senha inválidos",
        });
      }

      res.json({
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        tipo: usuario.tipo,
      });
    }
  );
});

app.get("/alunos", (req, res) => {
  db.all(
    `
    SELECT id, nome, email
    FROM usuarios
    WHERE tipo = 'aluno'
    `,
    [],
    (err, rows) => {
      if (err) {
        return res.status(500).json({
          erro: err.message,
        });
      }

      res.json(rows);
    }
  );
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});