/**
 * Módulo: Carro
 * Exporta uma classe que representa um carro.
 */

/**
 * Representa um veículo automotivo.
 */
export class Carro {
  /**
   * Cria uma instância de Carro.
   * @param {string} marca - A marca do carro (ex: Toyota).
   * @param {string} modelo - O modelo do carro (ex: Corolla).
   * @param {number} ano 
   */
  constructor(marca, modelo, ano) {
    this.marca = marca;
    this.modelo = modelo;
    this.ano = ano;
  }

  /**
   * Retorna uma descrição formatada do carro.
   * @returns {string} A descrição do carro.
   */
  getDescription() {
    return `Este é um ${this.marca} ${this.modelo}, ano ${this.ano}.`;
  }
}
