import React from 'react';

/**
 * Charts
 * Agrupa os 3 gráficos principais do dashboard.
 *
 * Props:
 * - data: Object — {
 *     evolution: [],   // para gráfico de linha (lucro ao longo do tempo)
 *     byType: [],      // para gráfico de pizza (por tipo de jogo)
 *     byWeek: [],      // para gráfico de barras (por semana)
 *   }
 *
 * Usa Recharts internamente.
 * Cada gráfico em seu próprio card com título e container responsivo.
 */
function Charts({ data = {} }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {/* Gráfico 1: Evolução do lucro (linha) */}
      <div className="lg:col-span-2 bg-gray-800 rounded-xl p-5 border border-gray-700">
        <h3 className="text-sm font-semibold text-gray-300 mb-4">Evolução do Lucro</h3>
        <div className="component-placeholder h-48">
          {/* TODO: <LineChart data={data.evolution} /> */}
          Gráfico de linha — Recharts LineChart
        </div>
      </div>

      {/* Gráfico 2: Distribuição por tipo (pizza) */}
      <div className="bg-gray-800 rounded-xl p-5 border border-gray-700">
        <h3 className="text-sm font-semibold text-gray-300 mb-4">Por Tipo de Jogo</h3>
        <div className="component-placeholder h-48">
          {/* TODO: <PieChart data={data.byType} /> */}
          Gráfico de pizza — Recharts PieChart
        </div>
      </div>

      {/* Gráfico 3: Lucro por semana (barras) */}
      <div className="lg:col-span-3 bg-gray-800 rounded-xl p-5 border border-gray-700">
        <h3 className="text-sm font-semibold text-gray-300 mb-4">Lucro por Semana</h3>
        <div className="component-placeholder h-40">
          {/* TODO: <BarChart data={data.byWeek} /> */}
          Gráfico de barras — Recharts BarChart
        </div>
      </div>
    </div>
  );
}

export default Charts;
