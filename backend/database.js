const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./biblioteca.db", (err) => {
  if (err) {
    console.error(err.message);
  } else {
    console.log("Banco de dados conectado.");
  }
});

db.run(`
CREATE TABLE IF NOT EXISTS livros (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  titulo TEXT NOT NULL,
  autor TEXT NOT NULL,
  categoria TEXT,
  quantidade INTEGER,
  disponivel INTEGER DEFAULT 1,
  aluno TEXT,
  dataDevolucao TEXT
)
`);

db.run(`
CREATE TABLE IF NOT EXISTS usuarios (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  senha TEXT NOT NULL,
  tipo TEXT DEFAULT 'aluno'
)
`);

module.exports = db;