import express from "express"
const app = express()

const PORTA = `3000`

//Rota raiz
app.get(`/`, (req, res)=> res.send(`<h1 style="color:purple">Olá mundo!</h1>`) )

//Rota bem-vindo
app.get(['/bemvindo', '/bemvindo/:nome'], (req, res)=>{
    let { nome='' } = req.params
    res.send(`<p>Olá ${nome}, seja bem vindo!!!</p>`)
})


//Inicia o servidor HTTP
app.listen(PORTA, ()=>console.log(`Servidor rodando em http://localhost:${PORTA}`))

