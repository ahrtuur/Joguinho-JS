alert("Tente adivinhar o número certo!!"); 
let numeroSecreto = 67; 
console.log(numeroSecreto)
let chute = prompt("Escolha um numero entre 1 e 100"); 


// Se o chute for igual o numero secreto vc acerta
if (chute == numeroSecreto) {
    alert(`Acertou!! O numero era ${numeroSecreto}!!`); 
} else { 
    alert("Errou!")
}