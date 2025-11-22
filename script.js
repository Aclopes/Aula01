let dados = []

async function iniciarBusca() {
    let reposta = await fetch("data.json");
    dados = await reposta.json();
    console.log(dados);

}