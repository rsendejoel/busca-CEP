// guarda cada campo da página em uma variável
const cep = document.getElementById("cep");
const rua = document.getElementById("rua");
const bairro = document.getElementById("bairro");
const cidade = document.getElementById("cidade");
const uf = document.getElementById("uf");
const aviso = document.getElementById("aviso");




// Função que recebe o objeto com os dados do endereço (vindo do ViaCEP)
// e escreve cada informação no campo certo do formulário
function preencher(dados) {
  // O ViaCEP responde { erro: true } quando o CEP não existe
  if (dados.erro) {
    aviso.textContent = "CEP não encontrado."; // mostra a mensagem na tela
   
  }


  // Cada campo (input) recebe o valor que veio da API
  rua.value = dados.logradouro;    // nome da rua
  bairro.value = dados.bairro;     // bairro
  cidade.value = dados.localidade; // cidade (a API chama de "localidade")
  uf.value = dados.uf;             // estado (sigla)


  aviso.textContent = ""; // deu certo, então limpa qualquer aviso antigo
}


// Função principal: valida o CEP digitado e pede o endereço para a API
function buscarCep() {
  // CEP tem sempre 8 números; se tiver mais ou menos, nem faz a busca
  if (cep.value.length !== 8) {
    aviso.textContent = "Digite 8 números.";
    return; // sai da função e não chama a API
  }


  // Avisa o usuário que a busca começou (a internet pode demorar um pouco)
  aviso.textContent = "Buscando...";


  // fetch envia o pedido para a API; o CEP digitado entra no meio do endereço
  fetch("https://viacep.com.br/ws/" + cep.value + "/json/")
    // 1º then: roda quando a resposta chega
    .then(function (resposta) {
      return resposta.json(); // converte o texto da resposta em objeto JavaScript
    })
    // 2º then: recebe o objeto convertido e entrega para a função preencher
    .then(preencher)
    // catch: roda se der problema (sem internet, servidor fora do ar...)
    .catch(function () {
      aviso.textContent = "Erro de conexão.";
    });
}


// "blur" acontece quando o usuário sai do campo CEP (clique fora ou Tab)
// Nesse momento, o navegador executa a função buscarCep
cep.addEventListener("blur", buscarCep);

