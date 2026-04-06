
const precoGasolina = 6.69;
const precoEtanol = 5.85;
const precoDiesel = 6.10;

const formatarMoeda = valor => {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
};


const atualizarValor = () => {
    const tipo = document.getElementById("combustivel").value;
    const litros = parseFloat(document.getElementById("litros").value);

    if (!tipo) {
        alert("Por favor, escolha um tipo de combustível.");
        return;
    }
    if (isNaN(litros) || litros <= 0) {
        alert("Digite uma quantidade válida de litros.");
        return;
    }

    let precoPorLitro;
    switch (tipo) {
        case "gasolina":
            precoPorLitro = precoGasolina;
            break;
        case "etanol":
            precoPorLitro = precoEtanol;
            break;
        case "diesel":
            precoPorLitro = precoDiesel;
            break;
        default:
            return;
    }

    calcularAbastecimento(precoPorLitro, litros);
};


const calcularAbastecimento = (precoCombustivel, litros) => {
    const valorTotal = precoCombustivel * litros;
    document.getElementById("resultado").textContent = formatarMoeda(valorTotal);
};


document.getElementById("combustivel").addEventListener("change", atualizarValor);
document.getElementById("litros").addEventListener("input", atualizarValor);


document.getElementById("formCombustivel").addEventListener("submit", e => {
    e.preventDefault();
    atualizarValor();
});
