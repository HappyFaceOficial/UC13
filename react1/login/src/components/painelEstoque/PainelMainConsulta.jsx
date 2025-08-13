import {useState} from 'react'
import "./PainelMainConsulta.css"
import { CiSearch } from "react-icons/ci";

const PainelMainConsulta = () => {

    const [filtroDescricao,setFiltroDescricao]=useState("");
    const [filtroCodigoInterno,setFiltroCodigoInterno]=useState("");
    const [filtroCodigoBarra,setFiltroCodigoBarra]=useState("");
    const [filtroClassificacaoFiscal,setFiltroClassificacaoFiscal]=useState("");

    const listaNcm=[
        {cod:"0101.21.00"},
        {cod:"0101.29.00"},
        {cod:"0102.21.10"},
        {cod:"0102.21.90"}
    ]

    const produtos = [
        {
            produto: "Notebook Dell 15'",
            codigoInterno: "DLL1542",
            unidade: "UN",
            ncm: "8471.30.34",
            quantidade: 3,
            precoVenda: 4299.90,
            valorTotal: 12899.70
        },
        {
            produto: "Mouse Wireless",
            codigoInterno: "MSW2022",
            unidade: "UN",
            ncm: "8471.60.25",
            quantidade: 10,
            precoVenda: 129.90,
            valorTotal: 1299.00
        },
        {
            produto: "Teclado Mecânico",
            codigoInterno: "TKB3020",
            unidade: "UN",
            ncm: "8471.60.25",
            quantidade: 5,
            precoVenda: 349.90,
            valorTotal: 1749.50
        },
        {
            produto: "Monitor 24' LED",
            codigoInterno: "MON24LED",
            unidade: "UN",
            ncm: "8528.72.00",
            quantidade: 2,
            precoVenda: 899.90,
            valorTotal: 1799.80
        },
        {
            produto: "Impressora Multifuncional",
            codigoInterno: "IMP2021",
            unidade: "UN",
            ncm: "8443.31.00",
            quantidade: 1,
            precoVenda: 599.90,
            valorTotal: 599.90
        }
    ];

const consultaFiltrada= listaProdutos.filter((prod)=>{
    return(prod.condigoInterno.includes(filtroCodigoInterno) &&
    (prod?prod.produto===filtroDescricao:true)



    )

})

  return (

    <div className='containerConsulta'>
      
      <div className='filtro'>

            <input type="text" placeholder='Descrição do produto' value={filtroDescricao} onChange={(e)=>setFiltroDescricao(e.target.value)}/>
            <input type="text" placeholder='Codigo Interno' value={filtroCodigoInterno} onChange={(e)=>setFiltroCodigoInterno(e.target.value)}/>
            <input type="text" placeholder='Codigo de Barra' value={filtroCodigoBarra} onChange={(e)=>setFiltroCodigoBarra(e.target.value)}/>
            <input type="text" placeholder='Classificação Fiscal' value={filtroClassificacaoFiscal} onChange={(e)=>setFiltroClassificacaoFiscal(e.target.value)}/>

      </div>

      <div className='containerTableConsulta'>

        <table>

            <thead>

                <tr>
                    <th>Produto</th>
                    <th>Código <br/> Interno</th>
                    <th>Unidade</th>
                    <th>NCM</th>
                    <th>Quantidade</th>
                    <th>Preço <br/> Venda (R$)</th>
                    <th>Valor <br/> Total (R$)</th>
                </tr>

            </thead>

            <tbody>
                {consultaFiltrada.map((row,index)=>(
                    <tr>
                        <th>{row.produto}</th>
                        <th>{row.codigoInterno}</th>
                        <th>{row.unidade}</th>
                        <th>{row.ncm}</th>
                        <th>{row.quantidade}</th>
                        <th>{row.precoVenda}</th>
                        <th>{row.valorTotal}</th>
                    </tr>
                ))}

            </tbody>

        </table>

      </div>

      <select value={filtroClassificacaoFiscal} onChange={(e)=>setFiltroClassificacaoFiscal(e.target.value)}>

        <option value="">Pesquisa</option>

        {listaNcm.map((ncm,index)=>(
            <option key={index} value={ncm.cod}>{ncm.cod}</option>
        ))}

      </select>

      <button><CiSearch /> Pesquisar</button>

    </div>
  )
}

export default PainelMainConsulta
