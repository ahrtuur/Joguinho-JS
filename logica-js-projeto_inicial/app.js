alert("Tente adivinhar o número certo!!");
let numeroSecreto = parseInt = (Math.random() * 100 + 1); 
console.log(numeroSecreto); 
let chute; 
let tentativas = 1; 



//enquanto chute nao for igual numero secreto 
while (chute != numeroSecreto) {
    chute = prompt("Escolha um numero entre 1 e 100");
    // Se o chute for igual o numero secreto vc acerta
    if (chute == numeroSecreto) {
        break; 
    } else {
        if (chute > numeroSecreto) {
            alert(`O número secreto é menor que ${chute}`);
        } else {
            alert(`O número secreto é maior que ${chute}`);
        }
        //tentativas = tentativas + 1; 
        tentativas++; 
    }
}

let palaavraTentativa = tentativas > 1 ? "tentativas" : "tentativa" 
alert(`Acertou!! O numero era ${numeroSecreto} com ${tentativas} ${palaavraTentativa}!`);


// if (tentativas > 1) { 
//     alert(`Acertou!! O numero era ${numeroSecreto} com ${tentativas} tentativas!!`);
// } else { 
//     alert(`Acertou!! O numero era ${numeroSecreto} com ${tentativas} tentativas!!`);
// }
