import estilos from './loading.module.css'
import { FourSquare } from 'react-loading-indicators'

export default function Loading() {
    return (
        <section className={estilos.carregamento}>
            <FourSquare color="#77fc77" size="medium" text="" textColor="" />
        </section>
    )
}