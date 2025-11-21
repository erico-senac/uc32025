// const pi = 3.14;
// let nome; //String
// let idade; //number
// let habilitado; //boolean

// nome = prompt('Qual seu nome?');
// idade = prompt('Qual sua idade?');
// habilitado = prompt('É habilitado?');//como retorna boolean

// if(habilitado.toLowerCase() == 'sim'){
//     habilitado = true;
// } else {
//     habilitado = false;
// }

//Operações
// let numero1, numero2;
let numero1 = parseInt(prompt('Digite o primeiro número: '));
// numero2 = parseInt(prompt('Digite o segundo número: '));
//let op = prompt('Informe a operação desejada (+ , - , * , / )');

// switch (op) {
//     case '+' :
//         console.info(numero1 + numero2);
//         break;
//     case '-' :
//         console.info(numero1 - numero2);
//         break;
//     case '*' :
//         console.info(numero1 * numero2);
//         break;
//     case '/' :
//         console.info(numero1 / numero2);
//         break;
//     default:
//         console.error('Operação não reconhecida!');
// }

// while (numero2 < numero1) {
//     numero2++;
//     numero1 += 2;
//     console.info(numero1, numero2);
// }

// do{
//     numero2 += 2;
//     numero1++;
//     console.info(numero1, numero2);
// }while (numero2 < numero1)

// console.log(numero1, numero2);

for(let i = 0; i < numero1; i++){
    console.info(i+1);
}