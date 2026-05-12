import React from 'react';

/**
 * StatsCards
 * Grid com os 6 KPI cards principais do dashboard.
 *
 * Props:
 * - stats: Object — { totalProfit, totalSessions, winRate, hourlyRate, last7d, last30d }
 *
 * Cada card exibe: ícone, label, valor formatado.
 * Cor do valor: verde se positivo, vermelho se negativo.
 */
function StatsCards({ stats = {} }) {
  // TODO: Formatar valores com formatters.js quando implementado

  const cards = [
    { label: 'Lucro Total',     key: 'totalProfit',    unit: 'R$' },
    { label: 'Sessões',         key: 'totalSessions',  unit: ''   },
    { label: 'Win Rate',        key: 'winRate',        unit: '%'  },
    { label: 'Lucro / Hora',    key: 'hourlyRate',     unit: 'R$' },
    { label: 'Últimos 7 dias',  key: 'last7d',         unit: 'R$' },
    { label: 'Últimos 30 dias', key: 'last30d',        unit: 'R$' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {cards.map(({ label, key, unit }) => (
        <div key={key} className="bg-gray-800 rounded-xl p-5 border border-gray-700">
          {/* TODO: Ícone Lucide correspondente */}
          <p className="text-gray-400 text-xs font-medium uppercase tracking-wide mb-1">
            {label}
          </p>
          <p className="text-2xl font-bold text-white">
            {/* TODO: Renderizar stats[key] formatado */}
            <span className="component-placeholder text-sm py-1">—</span>
          </p>
        </div>
      ))}
    </div>
  );
}

export default StatsCards;
