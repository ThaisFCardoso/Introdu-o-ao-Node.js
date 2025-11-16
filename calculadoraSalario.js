/**
 * Módulo: Calculadora de Salário
 * Exporta uma função para calcular o salário total com base nas horas trabalhadas e no valor por hora.
 */

/**
 * Calcula o salário total de um funcionário.
 * @param {number} horasTrabalhadas - O número de horas trabalhadas.
 * @param {number} valorPorHora - O valor pago por hora.
 * @returns {number} O salário total.
 */
export function calcularSalario(horasTrabalhadas, valorPorHora) {
  if (typeof horasTrabalhadas !== 'number' || typeof valorPorHora !== 'number' || horasTrabalhadas < 0 || valorPorHora < 0) {
    throw new Error("As horas trabalhadas e o valor por hora devem ser números positivos.");
  }
  return horasTrabalhadas * valorPorHora;
}

// Exportação nomeada da função
// export { calcularSalario }; // Já exportado inline acima