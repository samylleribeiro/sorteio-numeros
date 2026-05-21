function sortear() {
    // pega os valores que o usuário digitou
let minimo = parseInt(document.getElementById("minimo").value);
let maximo = parseInt(document.getElementById("maximo").value);
let resultado = document.getElementById("resultado");
  // conferir de os campos estão vazios
   if (isNaN(minimo) || isNaN(maximo) ) {
      resultado.innerHTML = "Por favor, insira os dois números para o sorteio ❌.";
      document.body.style.backgroundColor = "#ffebee"; 
      resultado.style.color = "#c62828"; 
      return;
   }
   // conferir se o número maximo e realmente maior qoe o menor
   if  (maximo < minimo) {
      resultado.innerHTML = "Número maximo precisa ser maior que o minimo ❌.";
      document.body.style.backgroundColor = "#ffebee"; 
      resultado.style.color = "#c62828"; 
      return;
   }
     // voltando a cor padrão caso tenha dado erro
    document.body.style.backgroundColor = ""; 
    resultado.style.color = "";
    // sorteio        Math.random = sorteia um numero   Math.Floor = arrwdonda o numero sorteado
    // * maximo - minimo = gera a quantidade de numero pro sorteio 
    let numeroSorteado = Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
    //  resultado na tela
    resultado.innerHTML = `O número sorteado é: <strong>${numeroSorteado}</strong> 🎲`;
}
function limpar() {
    document.getElementById("minimo").value = "";               // limpa o número minimo
    document.getElementById("maximo").value = "";               // limpa o número maximo
    document.getElementById("resultado").innerHTML = "";        // limpa o texto
    document.body.style.backgroundColor = "";                   // limpa o fundo 
    document.getElementById("resultado").style.color = "";      // limpa a cor da letra
   document.getElementById("minimo").focus();                   // vai direto para digitar sem precisar clicar no input
}
function toggleDarkMode() {
   // lida e desliga o modo noturno
   document.body.classList.toggle("dark-mode");
   // 2. Pega o botão lá no HTML pelo ID dele
    let botao = document.getElementById("btn-noturno");   
    // 3. Verifica se o body ESTÁ com o modo noturno ativado
    if (document.body.classList.contains("dark-mode")) {
        botao.innerText = "☀️"; //  o botão vira Sol
    } else {
        botao.innerText = "🌙"; // o botão vira Lua
    }
}
