import React from 'react';

/**
 * GoalsSection
 * Grade de cards de metas do jogador.
 *
 * Props:
 * - goals: Object[] — lista de metas com progresso
 *   Cada goal: { id, title, description, current, target, unit, percentage }
 *
 * Cada card exibe:
 * - Título e descrição
 * - Barra de progresso visual
 * - Valor atual / meta + percentual
 */
function GoalsSection({ goals = [] }) {
  // Placeholder de metas enquanto o serviço não está pronto
  const placeholderGoals = [
    { id: 1, title: 'Lucro Mensal',        description: 'Meta de R$ por mês' },
    { id: 2, title: 'Sessões no Mês',      description: 'Nº de sessões jogadas' },
    { id: 3, title: 'Win Rate',            description: '% de sessões positivas' },
    { id: 4, title: 'Lucro por Hora',      description: 'Média de R$/h no período' },
  ];

  const items = goals.length > 0 ? goals : placeholderGoals;

  return (
    <div>
      <h2 className="text-base font-semibold text-white mb-4">Metas</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {items.map((goal) => (
          <div
            key={goal.id}
            className="bg-gray-800 rounded-xl p-5 border border-gray-700"
          >
            <p className="font-medium text-white text-sm mb-0.5">{goal.title}</p>
            <p className="text-xs text-gray-400 mb-3">{goal.description}</p>

            {/* Barra de progresso */}
            <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
              {/* TODO: width = goal.percentage + '%' */}
              <div
                className="bg-primary h-2 rounded-full transition-all"
                style={{ width: '0%' }}
              />
            </div>

            <div className="flex justify-between text-xs text-gray-400">
              {/* TODO: Mostrar current / target formatados */}
              <span>0 / —</span>
              <span className="font-medium text-primary">0%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GoalsSection;
