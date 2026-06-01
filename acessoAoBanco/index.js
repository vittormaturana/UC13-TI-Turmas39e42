import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dbConnection from './bd.js';
import dotenv from 'dotenv'

dotenv.config()
const PORT = process.env.PORT || 3000
const __dirname = path.dirname(fileURLToPath(import.meta.url)) 
const baseDir = path.join(__dirname, 'templates')
const app = express()

app.use(express.urlencoded({ extended: true }))
app.use(express.json())

app.get('/', (req, res)=>{
    res.sendFile(path.join(baseDir, 'index.html'))
})
app.get('/cadastrar', (req, res)=> {
    res.sendFile(path.join(baseDir, 'cadastrar.html'))
})

app.listen(PORT, () => console.log(`http://localhost:${PORT}`))

app.post('/cadastrar/pets', async (req, res)=> {
    try{
        const con = await dbConnection()
        const sql = 'SELECT * FROM pets'
        const [rows] = await con.query(sql)
        await con.end()
        res.json[rows]
    }
    catch(e){
        res.status(500).json({ erro: e.message })
    }
})

app.get('cadastrar/pets/:id', async (req, res)=> {
    try{
        const con = await dbConnection()
        const sql = 'SELECT * FROM pets WHERE id=?'
        const [rows] = await con.execute(sql, [req.params.id])
        await con.end()
        res.json(rows[0] || { msg: 'Não encontrado' })
    }catch (e) {
        res.status(500).json({ erro:` Erro: ${e.message}`})
    }
})