function rampa(soma) {
    if (soma < 0) {
        return 0;
    }
    if (soma > 1) {
        return 1;
    }
    return soma;
}

function limiteRapido(soma) {
    if (soma <= 0) {
        return -1;
    }
    return 1;
}

function sigmoide(soma) {
    if (soma >= 0) {
        return 1 - (1 / (1 + soma));
    }
    return -1 + (1 / (1 - soma));
}

console.log("Função Rampa:");

let soma1 = 1 * -1;
console.log("A) Soma: " + soma1 + " | Saida Sigmoide: " + sigmoide(soma1));

soma1 = (1 * -1) + (-1 * 1);
console.log("B) Soma: " + soma1 + " | Saida Sigmoide: " + sigmoide(soma1));

soma1 = (-1 * 0) + (1 * -1) + (1 * 2);
console.log("C) Soma: " + soma1 + " | Saida Sigmoide: " + sigmoide(soma1));

soma1 = 0 * 1;
console.log("D) Soma: " + soma1 + " | Saida Sigmoide: " + sigmoide(soma1));

let y1 = sigmoide(1 * 1); 

soma1 = y1 * -2; 
let soma2 = y1 * 2;  

console.log("E) Saída Topo: " + sigmoide(soma1));
console.log("   Saída Base: " + sigmoide(soma2));

let yF1 = sigmoide(3 * 1);

soma1 = yF1 * 0;
soma2 = yF1 * -1;

let yMeio1 = sigmoide(soma1);
let yMeio2 = sigmoide(soma2);

soma1 = (yMeio1 * 1) + (yMeio2 * -2);
console.log("F) Resultado Final da Rede: " + sigmoide(soma1));