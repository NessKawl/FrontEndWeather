import axios from 'axios';
import { useState } from 'react';
import { useEffect } from 'react';

const Dados = () => {

    const [estados, setEstados] = useState([])
    const [estadoSelecionado, setEstadoSelecionado] = useState("")

    const [cidades, setCidades] = useState([])
    const [cidadeSelecionada, setCidadeSelecionada] = useState("")

    const [clima, setClima] = useState(null)

    useEffect(() => {
        axios.get('http://localhost:3000/estado')
            .then(response => setEstados(response.data))
            .catch(error => console.error(error))
    }, [])


    useEffect(() => {
        if (!estadoSelecionado) return

        axios.get(`http://localhost:3000/cidade?uf=${estadoSelecionado}`)
            .then(response => setCidades(response.data))
            .catch(error => console.error(error))

    }, [estadoSelecionado])


    const buscaClima = () => {
        if (!cidadeSelecionada) return

        axios.get(`http://localhost:3000/clima?city=${cidadeSelecionada}`)
            .then(response => setClima(response.data))
            .catch(error => console.error(error))

    }

    return (
        <div>
            <h1>Consulta de clima</h1>

            <select value={estadoSelecionado}
                onChange={(e) => setEstadoSelecionado(e.target.value)}
            >
                {estados.map((e, i) => (
                    <option key={i} value={e.sigla}>{e.nome}</option>
                ))}

            </select>

            <select value={cidadeSelecionada}
                onChange={(e) => setCidadeSelecionada(e.target.value)}
            >
                {cidades.map((c, i) => (
                    <option key={i} value={c}>{c}</option>
                ))}

            </select>

            <button onClick={buscaClima}>Buscar clima</button>

            {
                clima && (
                    <div>
                        <h2>{clima.cidade}</h2>
                        <p>Tempertaura: {clima.temperatura}°C</p>
                        <p>Sensação: {clima.sensacao}°C</p>
                        <p>Clima: {clima.descricao}</p>
                    </div>
                )
            }
        </div >
    )

}

export default Dados;