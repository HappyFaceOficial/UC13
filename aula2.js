const lista = [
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

console.log(lista.filter((valor)=>{
    return (valor.codigoInterno.includes("W"))&&("I"?valor.produto.includes("I"):true)
}))

// node aula2.js