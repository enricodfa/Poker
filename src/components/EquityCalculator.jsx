import React from 'react';

/**
 * EquityCalculator
 * Calculadora de equity pública (sem login).
 *
 * Props: nenhuma. Usa useEquity internamente quando implementado.
 *
 * Estrutura planejada:
 * 1. Inputs de cartas — hero (2 cartas) e até 4 villains
 * 2. Input de board   — flop, turn, river (opcionais)
 * 3. Botão Calcular
 * 4. Resultado        — % de ganho do hero e de cada villain
 * 5. Gráfico de barras comparativo
 * 6. Histórico        — últimos cálculos (localStorage)
 * 7. CTA              — "Quer salvar? Crie sua conta grátis!"
 */
function EquityCalculator() {
  // TODO: const { calculate, result, history, loading } = useEquity();

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-white mb-2">Calculadora de Equity</h1>
      <p className="text-gray-400 mb-8">
        Calcule a probabilidade de ganho de qualquer mão de poker, gratuitamente.
      </p>

      {/* TODO: Seção de inputs de cartas */}
      <div className="component-placeholder mb-6">
        Inputs de cartas — hero e villains
      </div>

      {/* TODO: Inputs do board (flop, turn, river) */}
      <div className="component-placeholder mb-6">
        Cartas comunitárias (board)
      </div>

      {/* TODO: Botão calcular com loading state */}
      <div className="component-placeholder mb-6">
        Botão Calcular
      </div>

      {/* TODO: Resultado numérico */}
      <div className="component-placeholder mb-6">
        Resultado — % equity de cada jogador
      </div>

      {/* TODO: Gráfico de barras */}
      <div className="component-placeholder mb-6">
        Gráfico comparativo
      </div>

      {/* TODO: Histórico localStorage */}
      <div className="component-placeholder mb-6">
        Histórico de cálculos recentes
      </div>

      {/* CTA para criar conta */}
      <div className="bg-gray-800 border border-primary/30 rounded-xl p-6 text-center">
        <p className="text-gray-300 mb-3">
          Quer salvar seus cálculos e acompanhar suas sessões?
        </p>
        {/* TODO: Link para /register */}
        <button className="bg-primary text-white px-6 py-2 rounded-lg font-medium hover:bg-green-600 transition-colors">
          Criar conta grátis
        </button>
      </div>
    </div>
  );
}

export default EquityCalculator;
