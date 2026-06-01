import express from "express"
const app = express()

const PORTA = `3000`

//Rota raiz
app.get(`/`, (req, res)=> res.send(`<h1 style="color:purple">Olá mundo!</h1>`) )

//Rota bem-vindo
app.get(['/bemvindo', '/bemvindo/:nome'], (req, res)=>{
    let { nome } = req.query
    let mensagem = nome? `<p>Olá ${nome}, seja bem vindo!!!</p>`:`
        <form action="/bemvindo">
            <label>Nome</label>
            <input type="text" name="nome" />
            <input type="submit">
        </form>`
    res.send(mensagem)
})


//Inicia o servidor HTTP
app.listen(PORTA, ()=>console.log(`Servidor rodando em http://localhost:${PORTA}`))