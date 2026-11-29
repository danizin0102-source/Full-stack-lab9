let colors = require("colors");

let http = require("http");
let express = require("express");
let app = express();
app.use(express.static('./public'))

let bodyParser = require("body-parser");
app.use(bodyParser.urlencoded({extended:false}));
app.use(bodyParser.json());


let server = http.createServer(app);
server.listen(3000)

console.log('servidor rodando...'.rainbow);

app.get("/",function(req,res){
    res.render('resposta.ejs',{resposta: 'Cadastro realizado com sucesso!'});
})

app.get("/cadastrar",function(req,res){
    let nome = req.query.nome;
    let login = req.query.login;
    let senha = req.query.senha;
    console.log(nome,login,senha);

    res.render('resposta.ejs',)
        resposta: 'Cadastro realizado com sucesso!'
        metodo: 'Enviado com GET'
});

app.post("/cadastrar",function(req,res){
    let nome = req.body.nome;
    let login = req.body.login;
    let senha = req.body.senha;
    console.log(nome,login,senha);

    res.render('resposta.ejs',) 
        resposta: 'Cadastro realizado com sucesso!'
        metodo: 'Enviado com POST';
});


app.get("/for",function(req,res){
    let qtde = req.query.qtde;
    console.log(qtde);

    res.render('for.ejs',{qtde: qtde});
});