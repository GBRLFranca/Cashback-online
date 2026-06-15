'use client'
import estilos from "./page.module.css";
import { useState, useEffect } from "react";
import Historico from "./componentes/tabela/historico";
import { consultas, pesquisa } from "@/API";
import Loading from "./componentes/carregando/loading";

export default function Home() {

  const [valorCompra, setValorCompra] = useState("");
  const [cliente, setCliente] = useState(null);
  const [cupom, setCupom] = useState("");
  const [historicoPesquisado, setHistoricoPesquisado] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pesquisaAtual, setPesquisaAtual] = useState([])
  useEffect(() => {
    async function exibirHistorico() {
      const dados = await consultas();
      setHistoricoPesquisado(dados?.historico || [])
    }
    exibirHistorico()
  }, []);

  async function enviarConsulta(e, compra, cupom, vip) {
    if (e) {
      e.preventDefault()
    }

    if (!compra || !cupom || vip === null) {
      alert("Preencha todos os campos.");
      return;
    }

    setLoading(true)
    const resultado = await pesquisa(compra, cupom, vip)
    setPesquisaAtual(resultado)

    const dados = await consultas()
    setHistoricoPesquisado(dados?.historico || [])
    setLoading(false)
  }

  return (
    <div className={estilos.page}>
      {loading && (<Loading />)}
      <main className={estilos.container_principal}>
        <div className={estilos.titulo}>
          <h1>CASHBACK</h1>
          <h2>Descubra o valor do seu cashback</h2>
        </div>
        <section className={estilos.gerador}>
          <div className={estilos.valores}>
            <div className={estilos.dupla_compra}>
              <label>Valor total da Compra (R$)</label>
              <input type="number" onChange={(e) => setValorCompra(e.target.value)} placeholder="ex. 150,00" required />
            </div>
            <div className={estilos.dupla}>
              <div className={estilos.dupla_check}>
                <label>Cliente Vip?</label>
                <div className={estilos.dupla}>
                  <div className={estilos.dupla_radio}>
                    <input type="radio" name="vip" onChange={() => setCliente(true)} />
                    <label>Sim</label>
                  </div>
                  <div className={estilos.dupla_radio}>
                    <input type="radio" name="vip" onChange={() => setCliente(false)} />
                    <label>Não</label>
                  </div>
                </div>
              </div>
              <div className={estilos.dupla_cupom}>
                <label>Cupom</label>
                <input className={estilos.cupom} type="number" onChange={(e) => setCupom(e.target.value)} placeholder="% desconto" min={1} max={2} required />
              </div>
            </div>
          </div>
          <button className={estilos.btn} onClick={(e) => enviarConsulta(e, valorCompra, cupom, cliente)}>Calcular</button>
          <div className={estilos.exibicao}>
            <p>Seu Cashback: </p><b>{pesquisaAtual?.cashback && `R$ ${pesquisaAtual.cashback.toFixed(2)}`}</b>
          </div>
        </section>
        {historicoPesquisado !== "" && (
          <section className={estilos.historico}>
            <Historico dados={historicoPesquisado} />
          </section>
        )}
      </main>
    </div>
  );
}
