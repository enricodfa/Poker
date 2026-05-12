import React from 'react';
import { GAME_TYPES } from '../utils/constants.js';

/**
 * SessionForm
 * Modal / formulário para adicionar ou editar uma sessão.
 *
 * Props:
 * - onClose: Function   — fecha o modal sem salvar
 * - onSubmit: Function  — callback com os dados da sessão
 *   Assinatura: onSubmit({ date, type, buyin, result, duration, location, notes, opponents })
 * - initialData: Object — preenche o form para edição (opcional)
 *
 * Campos:
 * - Data            (date input)
 * - Tipo            (select: Cash, MTT, SNG)
 * - Buy-in          (number, R$)
 * - Resultado       (number, R$ — positivo ou negativo)
 * - Duração         (number, minutos)
 * - Local           (text)
 * - Notas           (textarea)
 * - Nº Opponents    (number)
 */
function SessionForm({ onClose, onSubmit, initialData = {} }) {
  // TODO: Estado do formulário e validação com validators.js

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-2xl w-full max-w-lg border border-gray-700 p-6">
        <h2 className="text-lg font-semibold text-white mb-6">
          {initialData.id ? 'Editar Sessão' : 'Nova Sessão'}
        </h2>

        <div className="space-y-4">
          {/* TODO: Input Data */}
          <div className="component-placeholder">Campo: Data</div>

          {/* TODO: Select Tipo */}
          <div className="component-placeholder">Campo: Tipo (Cash / MTT / SNG)</div>

          {/* TODO: Input Buy-in */}
          <div className="component-placeholder">Campo: Buy-in (R$)</div>

          {/* TODO: Input Resultado */}
          <div className="component-placeholder">Campo: Resultado (R$)</div>

          {/* TODO: Input Duração */}
          <div className="component-placeholder">Campo: Duração (minutos)</div>

          {/* TODO: Input Local */}
          <div className="component-placeholder">Campo: Local</div>

          {/* TODO: Textarea Notas */}
          <div className="component-placeholder">Campo: Notas</div>

          {/* TODO: Input nº opponents */}
          <div className="component-placeholder">Campo: Nº de Oponentes</div>
        </div>

        {/* Botões */}
        <div className="flex gap-3 mt-6 justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={() => {/* TODO: Validar e chamar onSubmit */}}
            className="bg-primary text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-green-600 transition-colors"
          >
            Salvar
          </button>
        </div>
      </div>
    </div>
  );
}

export default SessionForm;
