export default function Formulario() {
    return (
        <section id="form-section">
            <h2>Reportar Novo Problema</h2>
            <form className="formulario-incidente">
                <div className="grupo-entrada">
                    <label>Tipo de Problema:</label>
                    <input type="text" className="campo-texto" placeholder="Ex: Iluminação Pública" required />
                </div>

                <div className="grupo-entrada">
                    <label>Localização - Rua/Bairro:</label>
                    <input type="text" className="campo-texto" placeholder="Ex: Rua das Flores, 123" required />
                </div>

                <div className="grupo-entrada">
                    <label>Descrição Detalhada:</label>
                    <textarea className="area-texto" placeholder="Descreva o problema aqui..." required />
                </div>

                <div className="grupo-entrada">
                    <label>Prioridade:</label>
                    <select className="selecao-campo" >
                        <option value="Baixa">Baixa</option>
                        <option value="Média">Média</option>
                        <option value="Alta">Alta</option>
                    </select>
                </div>

                <div className="grupo-entrada">
                    <label>Seu Nome:</label>
                    <input type="text" className="campo-texto" required />
                </div>

                <div className="grupo-entrada">
                    <label>Seu Contato:</label>
                    <input type="text" className="campo-texto" required />
                </div>

                <div className="linha-agrupada">
                    <div className="grupo-entrada">
                        <label>Data:</label>
                        <input type="date" className="campo-data" required />
                    </div>
                    <div className="grupo-entrada">
                        <label>Hora:</label>
                        <input type="time" className="campo-hora" required />
                    </div>
                </div>

                <div className="grupo-entrada">
                    <label>Link da Imagem (URL):</label>
                    <input type="url" className="campo-url" placeholder="http://..." />
                </div>

                <button type="submit" className="botao-enviar">Registrar Problema</button>
            </form>
        </section>
    );
}
