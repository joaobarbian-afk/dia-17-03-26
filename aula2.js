// let calculo = PG * (KmV / GC);
const prompt = require("prompt-sync")();



// let PE = prompt("Digite o preço do etanol  : ");

// let PG = prompt("Digite o preço da gasolia : ");

// let GC = prompt("Qual a distância (km) média que seu carro faz por litro : ")

// let KmV = prompt("Qual a distância da viagem : ")

// let CdC = prompt("qual o combustivel que está no carro ? ")

// if (CdC == "gasolina") {
//     let calculo = PG * (KmV / GC);
//     console.log("o gasto da viagem será de : " + calculo)
// }
// else if (CdC === "nada" || CdC === "nenhum") {
//     console.log("Voçê não consiguira fazer a viagem de carro até colocar gasolina.")
// }
// else {
//     let calculo2 = PE * (KmV / GC);
//     console.log("o gasto da viagem será de : " + calculo2)
// }




////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// 1) Faça um algorítimo que dado as 3 notas tiradas por um aluno em um semestre da faculdade calcule e imprima a sua média e a sua classificação conforme a tabela abaixo.

// Média = (nota 1 + nota 2 + nota 3) / 3;

// Classificação:
// - Média menor que 5, reprovação;
// - Média entre 5 e 7, recuperação;
// - Média acima de 7, passou de semestre;


// let notaUm = Number(prompt("entre com a 1º nota do aluno : "))


// let notaDois = Number(prompt("entre com a 2º nota do aluno : "))


// let notaTres = Number(prompt("entre com a 3º nota do aluno : "))


// let media = (notaUm + notaDois + notaTres) / 3;
// if (media >= 8) {
//     console.log("voçê passou ! " + media.toFixed(2))

// }
// else if (media > 5 && media >7) {
//     console.log("voçê foi passa mas com progreção , se esforçe mais ! " + media.toFixed(2))
// }
// else {
//     console.log("reprovado , melhore muito! " + media.toFixed(2)) 
// }

/////////////////////////////////////////////////////////////////////////////////////////////////////
// 2) O IMC – Indice de Massa Corporal é um critério da Organização Mundial de Saúde para dar uma indicação sobre a condição de peso de uma pessoa adulta.

// Formula do IMC:
// IMC = peso / (altura * altura)

// Elabore um algoritmo que dado o peso e a altura de um adulto mostre sua condição de acordo com a tabela abaixo.

// IMC em adultos Condição:
// - Abaixo de 18.5 Abaixo do peso;
// - Entre 18.5 e 25 Peso normal;
// - Entre 25 e 30 Acima do peso;
// - Entre 30 e 40 Obeso;
// - Acima de 40 Obsesidade Grave;


// let altura = Number(prompt("entre com a altura: "))

// let peso = Number(prompt("entre com o peso : "))

// let IMC = peso / (altura * altura)

// if (IMC > 40) {
//     console.log("- Acima de 40 Obsesidade Grave |" + IMC.toFixed(2)+"|")
// }
// else if (IMC > 30 && IMC < 40) {
//     console.log("- Entre 30 e 40 Obeso | " + IMC.toFixed(2)+"|")
// }
// else if (IMC > 25 && IMC < 30) {
//     console.log("- Entre 25 e 30 Acima do peso |" + IMC.toFixed(2)+"|")
// }
// else if (IMC > 18.5 && IMC < 25) {
//     console.log("- Entre 18.5 e 25 Peso normal | " + IMC.toFixed(2)+"|")
// }
// else{
//     console.log(" -\n Abaixo de 18.5 Abaixo do peso |" + IMC.toFixed(2) + "|")
// }
////////////////////////////////////////////////////////////////////////////////////

// 3) Elabore um algoritmo que calcule o que deve ser pago por um produto, considerando o preço normal de etiqueta e a escolha da condição de pagamento.
// Utilize os códigos da tabela a seguir para ler qual a condição de pagamento escolhida e efetuar o cálculo adequado.

// Código Condição de pagamento:
// - À vista Débito, recebe 10% de desconto;
// - À vista no Dinheiro ou PIX, recebe 15% de desconto;
// - Em duas vezes, preço normal de etiqueta sem juros;
// - Acima de duas vezes, preço normal de etiqueta mais juros de 10%;





// let preco = Number(prompt("\nDigite o preço do produto: "));
// let codigo = Number(prompt("\nEscolha a forma de pagamento:\n 1 - Débito (10% desconto)\n 2 - Dinheiro ou PIX (15% desconto)\n 3 - 2x sem juros \n 4 - Acima de 2x (10% juros)\n Digite o código: "));

// let valorFinal;

// if (codigo === 1) {
//     valorFinal = preco * 0.90;
// } else if (codigo === 2) {
//     valorFinal = preco * 0.85;
// } else if (codigo === 3) {
//     valorFinal = preco / 2 ;

// } else if (codigo === 4) {
//     valorFinal = preco * 1.10;
// } else {
//     console.log("\n Código inválido!");
// }

// if (valorFinal) {
//     console.log("Valor a pagar: R$: $" + valorFinal.toFixed(2));
// }
