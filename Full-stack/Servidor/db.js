const path = require("path");
const sqlite3 = require("sqlite3").verbose();

// O arquivo do banco é criado automaticamente na pasta Servidor
const db = new sqlite3.Database(path.join(__dirname, "blog.db"));

db.run(`
    CREATE TABLE IF NOT EXISTS posts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titulo TEXT NOT NULL,
        resumo TEXT NOT NULL,
        conteudo TEXT NOT NULL,
        data_criacao TEXT DEFAULT CURRENT_TIMESTAMP
    )
`);

// Cadastra um novo post e devolve o id gerado
function cadastrarPost(titulo, resumo, conteudo) {
    return new Promise((resolve, reject) => {
        db.run(
            "INSERT INTO posts (titulo, resumo, conteudo) VALUES (?, ?, ?)",
            [titulo, resumo, conteudo],
            function (erro) {
                if (erro) reject(erro);
                else resolve(this.lastID);
            }
        );
    });
}

// Busca todos os posts (do mais novo para o mais antigo)
function buscarPosts() {
    return new Promise((resolve, reject) => {
        db.all("SELECT * FROM posts ORDER BY id DESC", [], (erro, linhas) => {
            if (erro) reject(erro);
            else resolve(linhas);
        });
    });
}

module.exports = { cadastrarPost, buscarPosts };
