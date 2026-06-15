import axios from 'axios'

export async function consultas() {
    try {
        const historico = (await axios.get("https://fastapi-cashback.onrender.com/historico")).data;
        return historico;
    } catch (erro) {
        console.error("Erro ao buscar o histórico de consultas".erro)
        return [];
    }
}

export async function pesquisa(compra, cupom, vip) {
    const dadosEnviados = {
        compra: compra,
        cupom: cupom,
        vip: vip
    }

    try {
        const resposta = await fetch(`https://fastapi-cashback.onrender.com/calcular/`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dadosEnviados)
        })

        const respostaDoEnvio = await resposta.json()
        return respostaDoEnvio

    } catch (erro) {
        console.error("Erro de conexão:", erro)
        alert("Erro ao fazer a consulta, atualize a pagina e tente novamente!!")
        return null
    }
}