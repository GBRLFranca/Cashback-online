import estilos from './historico.module.css'

export default function Historico({ dados }) {
    return (
        <div className={estilos.container_tabela}>
            <h3 className={estilos.h3}>Histórico de pesquisas anteriores</h3>
            <table className={estilos.tabela}>
                <thead>
                    <tr className={estilos.linha}>
                        <th>Data/Hora</th>
                        <th>Valor da Compra</th>
                        <th>Tipo de Cliente</th>
                        <th>Cashback</th>
                    </tr>
                </thead>
                <tbody>
                    {dados.map((d) => {
                        const data = d.data_hora_consulta.split('T')[0];
                        const [ano, mes, dia] = data.split("-")
                        const horario = d.data_hora_consulta.split('T')[1]
                        const [hora, minuto, segundo] = horario.split(":")
                        const diaEditado = `${dia}/${mes} - ${hora}:${minuto}`
                        const vip = (d.vip === 1 || d.vip === true) ? "Vip" : "Não Vip"
                        return (
                            <tr key={d.id} className={estilos.linha}>
                                <td>{diaEditado}</td>
                                <td>R$ {d.valor_compra}</td>
                                <td>{vip}</td>
                                <td>R$ {d.cashback_calculado}</td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    )
}