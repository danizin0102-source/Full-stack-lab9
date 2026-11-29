const http = require("http");
const path = require("path");
const express = require("express");
const { cadastrarPost, buscarPosts } = require("./db");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Usuários cadastrados (ficam só na memória enquanto o servidor estiver ligado)
const usuarios = [];

const pagina = (...partes) => path.join(__dirname, "public", ...partes);

// ---------- LAB 8 ----------
// As rotas ficam ANTES do express.static para que "/" não abra o public/index.html

// "/" -> página de projetos
app.get("/", function (req, res) {
    res.redirect("/Lab_2/projects.html");
});

// "/cadastra" -> Cadastro.html
app.get("/cadastra", function (req, res) {
    res.sendFile(pagina("Lab_8", "Cadastro.html"));
});

app.post("/cadastra", function (req, res) {
    const { nome, login, senha } = req.body;

    if (!nome || !login || !senha) {
        return res.render("resposta.ejs", {
            titulo: "Cadastro",
            status: "erro",
            resposta: "Preencha todos os campos."
        });
    }
    if (usuarios.find(u => u.login === login)) {
        return res.render("resposta.ejs", {
            titulo: "Cadastro",
            status: "erro",
            resposta: `O login "${login}" já está em uso.`
        });
    }

    usuarios.push({ nome, login, senha });
    res.render("resposta.ejs", {
        titulo: "Cadastro",
        status: "ok",
        resposta: `Usuário ${nome} cadastrado com sucesso!`
    });
});

// "/login" -> Login.html
app.get("/login", function (req, res) {
    res.sendFile(pagina("Lab_8", "Login.html"));
});

// resposta.ejs mostra o status do login
app.post("/login", function (req, res) {
    const { login, senha } = req.body;
    const usuario = usuarios.find(u => u.login === login && u.senha === senha);

    if (usuario) {
        res.render("resposta.ejs", {
            titulo: "Login",
            status: "ok",
            resposta: `Login realizado com sucesso! Bem-vindo(a), ${usuario.nome}.`
        });
    } else {
        res.render("resposta.ejs", {
            titulo: "Login",
            status: "erro",
            resposta: "Login ou senha inválidos."
        });
    }
});

// ---------- LAB 9 (blog com banco de dados) ----------

// "/blog" -> blog.ejs com todos os posts do banco
app.get("/blog", async function (req, res) {
    const posts = await buscarPosts();
    res.render("blog.ejs", { posts: posts });
});

// formulário para criar um post
app.get("/cadastrar_post", function (req, res) {
    res.sendFile(pagina("Lab_9", "cadastrar_post.html"));
});

// grava o post no banco e volta para o blog
app.post("/cadastrar_post", async function (req, res) {
    const { titulo, resumo, conteudo } = req.body;

    if (!titulo || !resumo || !conteudo) {
        return res.redirect("/cadastrar_post");
    }

    await cadastrarPost(titulo, resumo, conteudo);
    res.redirect("/blog");
});

// ---------- Arquivos estáticos (Labs e Aulas anteriores) ----------
app.use(express.static(path.join(__dirname, "public")));

// ---------- Exemplos de aula (get, post e for com EJS) ----------
app.get("/cadastrar", function (req, res) {
    const { nome, login, senha } = req.query;
    console.log(nome, login, senha);
    res.render("resposta.ejs", {
        resposta: "Cadastro realizado com sucesso!",
        metodo: "Enviado com GET"
    });
});

app.post("/cadastrar", function (req, res) {
    const { nome, login, senha } = req.body;
    console.log(nome, login, senha);
    res.render("resposta.ejs", {
        resposta: "Cadastro realizado com sucesso!",
        metodo: "Enviado com POST"
    });
});

app.get("/for", function (req, res) {
    res.render("for.ejs", { qtde: req.query.qtde });
});

const server = http.createServer(app);
server.listen(80);
console.log("Servidor iniciado na porta 80.");
