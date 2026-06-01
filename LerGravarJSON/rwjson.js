import { write } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises'

export async function lerJSON(arquivo){
    try {
        const dados = await readFile(arquivo, 'utf-8')
        return JSON.parse(dados)

    } catch (erro) {
        if(erro.code == 'ENOENT') return []
        
    }
}

 
export async function salvarJSON(dados, arquivo){
    try {
        const json = JSON.stringify(dados, null, 2)
        await writeFile(arquivo, json)

    } catch (erro) {
        throw erro
    }




}