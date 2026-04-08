import axios from "axios";
import { useState } from 'react'

export default function Formulario() {

    const[tipo_problema, setTipoProblema] = useState("");
    const[localizacao, setLocalizacao] = useState("");
    const[descricao, setDescricao] = useState("");
    const[prioridade, setPrioridade] = useState("Baixa");
    const[nome_solicitante, setNome] = useState("");
    const[contato_solicitante, setContato] = useState("");
    const[data_registro, setData] = useState("");
    const[hora_registro, setHora] = useState("");
    const[imagem_problema, setImagem] = useState("");


    // Função Assíncrona para envio de dados
    const enviarDados = async (e) => {
        e.preventDefault(); //impede o recarregamento da página

        const novoIncidente = {
            tipo_problema,
            localizacao,
            descricao,
            prioridade,
            nome_solicitante,
            contato_solicitante,
            data_registro,
            hora_registro,
            imagem_problema
        }

        await axios.post('https://zelacidade-8fqf.onrender.com/incidentes', novoIncidente);
        alert("Problema Registrado com Succecsso!!")
    }

    return (
        <section id="form-section">
            <h2>Reportar Novo Problema</h2>
            <form onSubmit={enviarDados} className="formulario-incidente">
                <div className="grupo-entrada">
                    <label>Tipo de Problema:</label>
                    <input type="text" className="campo-texto" valule={tipo_problema} onChange={(e) => setTipoProblema (e.target.value) } placeholder="Ex: Iluminação Pública" required />
                </div>

                <div className="grupo-entrada">
                    <label>Localização - Rua/Bairro:</label>
                    <input type="text" className="campo-texto" value={localizacao} onChange={(e) => setLocalizacao(e.target.value)} placeholder="Ex: Rua das Flores, 123" required />
                </div>

                <div className="grupo-entrada">
                    <label>Descrição Detalhada:</label>
                    <textarea className="area-texto" value={descricao} onChange={(e) => setDescricao(e.target.value)} placeholder="Descreva o problema aqui..." required />
                </div>

                <div className="grupo-entrada">
                    <label>Prioridade:</label>
                    <select value={prioridade} className="selecao-campo" onChange={(e) => setPrioridade(e.target.value)} >
                        <option value="Baixa">Baixa</option>
                        <option value="Média">Média</option>
                        <option value="Alta">Alta</option>
                    </select>
                </div>

                <div className="grupo-entrada">
                    <label>Seu Nome:</label>
                    <input type="text" className="campo-texto" value={nome_solicitante} onChange={(e) => setNome(e.target.value)} required />
                </div>

                <div className="grupo-entrada">
                    <label>Seu Contato:</label>
                    <input type="text" className="campo-texto" value={contato_solicitante} onChange={(e) => setContato(e.target.value)} required />
                </div>

                <div className="linha-agrupada">
                    <div className="grupo-entrada">
                        <label>Data:</label>
                        <input type="date" className="campo-data" value={data_registro} onChange={(e) => setData(e.target.value)} required />
                    </div>
                    <div className="grupo-entrada">
                        <label>Hora:</label>
                        <input type="time" className="campo-hora" value={hora_registro} onChange={(e) => setHora(e.target.value)} required />
                    </div>
                </div>

                <div className="grupo-entrada">
                    <label>Link da Imagem (URL):</label>
                    <input type="url" className="campo-url" value={imagem_problema} onChange={(e) => setImagem(e.target.value)} placeholder="http://..." />
                </div>

                <button type="submit" className="botao-enviar">Registrar Problema</button>
            </form>
        </section>
    );
}
