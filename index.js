import express from "express";
import Jogador from './models/Jogador.js';
import Selecao from './models/Selecao.js';

const app = express();
const PORT = 3000;



// Configura o EJS como motor de views
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
// pasta onde ficam os arquivos .ejs
app.set("views", "./views"); 
//Liberar acesso a pasta public
import { fileURLToPath } from 'url';
import { dirname } from 'path';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
app.use(express.static(__dirname + '/public'))



app.get("/", (req, res) => {
  res.render("index");
});

//Rotas de jogador
app.get("/jogador/lst", async (req, res) => {
  const jogadores = await Jogador.find()
  res.render("jogador/lst", {jogadores});
});


app.get("/jogador/add",  (req, res) => {

  res.render("jogador/add");
});

app.post("/jogador/add", async (req, res) => {
  const {nome, numero, selecao, gols, ass} = req.body;
  //grava no banco de dados(Mongo)
  await Jogador.create({nome, numero, selecao, gols, ass});
  res.render("jogador/addok");
});

//Excluir

app.get('/jogador/del/:id', async (req, res) => {
   const jogador = await Jogador.findByIdAndDelete(req.params.id)
   res.redirect("/jogador/lst")
})


//Edição

app.get('/jogador/edt/:id', async (req, res) => {

const jogador = await Jogador.findById(req.params.id)

res.render("jogador/edt", {jogador})

})
app.post('/jogador/edt/:id', async (req, res) => {

const jogador = await Jogador.findByIdAndUpdate(req.params.id, req.body)

res.render("jogador/edtok")

})
// rota para pesquisar jogador pela primeira letra
app.post('/jogador/lst', async (req, res) => {
  const { pesquisar } = req.body;

  const jogadores = await Jogador.find({
    nome: new RegExp('^' + pesquisar, 'i') // <- começa com a letra
  });

  res.render("jogador/lst", { jogadores });
});

//Rotas de seleção
app.get("/selecao/lst", async (req, res) => {
  const selecoes = await Selecao.find()
  res.render("selecao/lst", {selecoes});
});

app.get("/selecao/add",  (req, res) => {

  res.render("selecao/add");
});

app.post("/selecao/add", async (req, res) => {
  const {pais, cores, continente, titulos} = req.body;
  await Selecao.create({pais, cores, continente, titulos});
  res.render("selecao/addok");
});

//Excluir

app.get('/selecao/del/:id', async (req, res) => {
   const selecoes = await Selecao.findByIdAndDelete(req.params.id)
   res.redirect("/selecao/lst")
})


//Edição

app.get('/selecao/edt/:id', async (req, res) => {

const selecao = await Selecao.findById(req.params.id)

res.render("selecao/edt", {selecao})

})
app.post('/selecao/edt/:id', async (req, res) => {

const selecoes = await Selecao.findByIdAndUpdate(req.params.id, req.body)

res.render("selecao/edtok")

})

//rota para pesquisar selecao por títulos
app.post('/selecao/lst', async (req, res) => {
  const { pesquisar } = req.body;
  const selecoes = await Selecao.find({
  titulos: parseInt(pesquisar, 10)
  });
  res.render("selecao/lst", { selecoes });
})









app.get("/cadastro", (req, res) => {
  res.render("cadastro");
});

app.post("/cadastro", (req, res) => {
  res.render("cadastrook");
});

app.get("/detalhe", (req, res) => {
  res.render("detalhe");
});
app.get("/lista", (req, res) => {
  res.render("lista");
});


app.listen(PORT, ()=>{
 console.log(
    `Servidor rodando em http://localhost:${PORT}`)
});