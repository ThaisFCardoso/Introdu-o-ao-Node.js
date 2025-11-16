const RESET = '\x1b[0m'; // Reseta a cor para o padrão
const PINK = '\x1b[95m'; // Rosa Brilhante (Bright Magenta)
const GREEN = '\x1b[92m'; // Verde Brilhante (Bright Green)

function cuteTitle(text) {
  return `${PINK}🌸 ${text} 🎀${RESET}`;
}

function cuteLabel(text) {
  return `${PINK}${text}${RESET}`;
}

function cuteValue(text) {
  return `${GREEN}${text}${RESET}`;
}

import { calcularSalario } from './calculadoraSalario.js';

import { Carro } from './carro.js';

console.log(cuteTitle('1. Cálculo de Salário'));

const horas = 160;
const valorHora = 25.50;

try {
  const salarioTotal = calcularSalario(horas, valorHora);
  
  console.log(`${cuteLabel('Horas trabalhadas')}: ${cuteValue(horas)}`);
  console.log(`${cuteLabel('Valor por hora')}: ${cuteValue('R$'+valorHora.toFixed(2))}`);
  console.log(`${cuteLabel('Salário total')}: ${cuteValue('R$'+salarioTotal.toFixed(2))}`);
} catch (error) {
  console.error(`Erro ao calcular salário: ${error.message}`);
}

console.log('\n' + cuteTitle('2. Descrição do Carro'));

const meuCarro = new Carro('Tesla', 'Model 3', 2024);

const descricao = meuCarro.getDescription();
console.log(cuteValue(descricao)); 

const carroAntigo = new Carro('Ford', 'Mustang', 1969);
console.log(cuteValue(carroAntigo.getDescription()));