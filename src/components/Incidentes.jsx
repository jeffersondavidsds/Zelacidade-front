import axios from 'axios';


import { useState, useEffect } from 'react';


export default function Incidentes() {


  const [listaIncidentes, setListaIncidentes] = useState([]);

  const carregarDados = async () => {
    const resposta = await axios.get('https://zelacidade-8fqf.onrender.com/incidentes');
    setListaIncidentes(resposta.data);
  }

  useEffect(() => {
    carregarDados();
  })
  

  return (
    <section class="incidentes">
      <h2>Problemas Reportados</h2>

      <section className='container-cards'>
        {
        listaIncidentes.map( (item) => (
          <article key={item.id} className='card'>
            <img src={item.imagem_problema} alt={item.tipo_problema} />
            <h3>{item.tipo_problema}</h3>
            <p>{item.descricao}</p>
            <h4>{item.data_registro}</h4>
            <h4>{item.hora_registro}</h4>
            <h3>{item.status_resolucao}</h3>
            </article>
        ) )
        
        }
        
      </section>
    </section>
  );
}