async function buscarCEP() {
    const cep = document.getElementById("cep").value.trim();
    const erro = document.getElementById("erro");

    erro.textContent = ""; // limpar mensagens

    // validação simples
    if (!/^[0-9]{8}$/.test(cep)) {
        erro.textContent = "CEP inválido. Digite apenas 8 números.";
        return;
    }

    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();

        if (data.erro) {
            erro.textContent = "CEP não encontrado.";
            return;
        }

        document.getElementById("logradouro").value = data.logradouro || "";
        document.getElementById("bairro").value = data.bairro || "";
        document.getElementById("cidade").value = data.localidade || "";
        document.getElementById("uf").value = data.uf || "";

    } catch (e) {
        erro.textContent = "Erro ao consultar o CEP.";
    }
}


document.getElementById("cep").addEventListener("blur", buscarCEP);


document.getElementById("buscar").addEventListener("click", buscarCEP);
