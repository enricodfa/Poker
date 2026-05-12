import React from 'react';
import { GAME_TYPES, PERIODS, FILTER_RESULTS } from '../utils/constants.js';

/**
 * FilterBar
 * Barra de filtros para a tabela de sessões.
 *
 * Props:
 * - onFilter: Function — callback chamado quando filtros mudam
 *   Assinatura: onFilter({ type, period, result })
 *
 * Estado interno gerencia os valores selecionados.
 */
function FilterBar({ onFilter }) {
  // TODO: Implementar estado local dos filtros e chamar onFilter ao mudar

  return (
    <div className="flex flex-wrap gap-3 items-center bg-gray-800 rounded-xl p-4 border border-gray-700">
      {/* Filtro por tipo de jogo */}
      <div className="component-placeholder flex-1 min-w-32">
        {/* TODO: <select> com GAME_TYPES */}
        Tipo: Cash / MTT / SNG
      </div>

      {/* Filtro por período */}
      <div className="component-placeholder flex-1 min-w-32">
        {/* TODO: <select> com PERIODS */}
        Período: 7d / 30d / 90d / Tudo
      </div>

      {/* Filtro por resultado */}
      <div className="component-placeholder flex-1 min-w-32">
        {/* TODO: <select> com FILTER_RESULTS */}
        Resultado: Ganho / Perda / Todos
      </div>

      {/* Botão limpar filtros */}
      <button
        className="text-xs text-gray-400 hover:text-white transition-colors underline"
        onClick={() => {/* TODO: Resetar filtros e chamar onFilter com valores padrão */}}
      >
        Limpar filtros
      </button>
    </div>
  );
}

export default FilterBar;
