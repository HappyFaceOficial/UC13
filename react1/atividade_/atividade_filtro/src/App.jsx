import { useState } from 'react'
import './App.css'
import { useEffect } from 'react';

function App() {

  const [filtros, setFiltros] = useState({
    id:"",
    nome:"",
    email:"",
  })

  const [tabela, setTabela] = useState([]);
 
  const usuarios_cadastrados = [
    { id: 1, nome: "carlos_craft", email: "carlos@gmail.com", senha: "1234", descricao_pessoal: "eu sou o carlos" },
    { id: 2, nome: "maria", email: "maria@gmail.com", senha: "4321", descricao_pessoal: "não gosto de java" },
    { id: 3, nome: "joao_dev", email: "joao.dev@gmail.com", senha: "abcd", descricao_pessoal: "amante de programação" },
    { id: 4, nome: "ana_santos", email: "ana.santos@gmail.com", senha: "pass123", descricao_pessoal: "adoro design gráfico" },
    { id: 5, nome: "pedro_gamer", email: "pedro.gamer@gmail.com", senha: "gameon", descricao_pessoal: "viciado em FPS" },
    { id: 6, nome: "lucas_art", email: "lucas.art@gmail.com", senha: "arte2025", descricao_pessoal: "pintor digital" },
    { id: 7, nome: "julia_code", email: "julia.code@gmail.com", senha: "jsrules", descricao_pessoal: "frontend developer" },
    { id: 8, nome: "rafael_tech", email: "rafael.tech@gmail.com", senha: "senha007", descricao_pessoal: "curioso em IA" },
    { id: 9, nome: "sofia_music", email: "sofia.music@gmail.com", senha: "notas123", descricao_pessoal: "cantora de chuveiro" },
    { id: 10, nome: "marcos_vr", email: "marcos.vr@gmail.com", senha: "vrworld", descricao_pessoal: "entusiasta de realidade virtual" },
    { id: 11, nome: "aline_photo", email: "aline.photo@gmail.com", senha: "foto2025", descricao_pessoal: "amo fotografia" },
    { id: 12, nome: "felipe_bike", email: "felipe.bike@gmail.com", senha: "pedala", descricao_pessoal: "ciclista urbano" },
    { id: 13, nome: "bruna_food", email: "bruna.food@gmail.com", senha: "chef123", descricao_pessoal: "cozinheira de plantão" },
    { id: 14, nome: "gustavo_devops", email: "gustavo.devops@gmail.com", senha: "pipeline", descricao_pessoal: "faço tudo automatizado" },
    { id: 15, nome: "carla_travel", email: "carla.travel@gmail.com", senha: "mala123", descricao_pessoal: "viajante pelo mundo" },
    { id: 16, nome: "vinicius_sport", email: "vinicius.sport@gmail.com", senha: "gol2025", descricao_pessoal: "apaixonado por futebol" },
    { id: 17, nome: "patricia_books", email: "patricia.books@gmail.com", senha: "leitura", descricao_pessoal: "leitora compulsiva" },
    { id: 18, nome: "thiago_movie", email: "thiago.movie@gmail.com", senha: "cinema", descricao_pessoal: "crítico de filmes" },
    { id: 19, nome: "luana_dance", email: "luana.dance@gmail.com", senha: "samba", descricao_pessoal: "dançarina nas horas vagas" },
    { id: 20, nome: "andre_cafe", email: "andre.cafe@gmail.com", senha: "espresso", descricao_pessoal: "não vivo sem café" }
];


useEffect(()=>{
  setTabela(usuarios_cadastrados)
},[])



const filtro = () => {
  let valorFiltrado = [...usuarios_cadastrados];
  if (filtros.id) {
    valorFiltrado = valorFiltrado.filter((p) =>
      String(p.id).toLowerCase().includes(String(filtros.id).toLowerCase())
    );
  }
  if (filtros.nome) {
    valorFiltrado = valorFiltrado.filter((p) =>
      p.nome.toLowerCase().includes(filtros.nome.toLowerCase())
    );
  }
  if (filtros.email) {
    valorFiltrado = valorFiltrado.filter((p) =>
      p.email.toLowerCase().includes(filtros.email.toLowerCase())
    );
  }
  setTabela(valorFiltrado);
};



  return (
    <>
    <div className='TabelaFiltragem'>
      <div>
        <input className='filtros' type="text" placeholder='id' value={filtros.id} onChange={(e)=> setFiltros({...filtros,id:e.target.value})}/>
        <input className='filtros' type="text" placeholder='nome' value={filtros.nome} onChange={(e)=> setFiltros({...filtros,nome:e.target.value})}/>
        <input className='filtros' type="text" placeholder='email' value={filtros.email} onChange={(e)=> setFiltros({...filtros,email:e.target.value})}/>
        
        <button onClick={filtro}>Filtrar</button>
      </div>
    </div>
 
 
    <table className='tabela'>
      <thead>
        <tr>
          <th>Nome de usuario</th>
          <th>Email</th>
          <th>Senha</th>
          <th>Descrição</th>
        </tr>
      </thead>
      <tbody>
        {tabela.map((row,index)=>(
          <tr key={index}>
              <td className='blocosTabela'>{row.nome}</td>
              <td className='blocosTabela'>{row.email}</td>
              <td className='blocosTabela'>{row.senha}</td>
              <td className='blocosTabela'>{row.descricao_pessoal}</td>
          </tr>
        ))}
      </tbody>
    </table>
    </>
  )
}

export default App
