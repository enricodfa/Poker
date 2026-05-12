import React from 'react';

/**
 * SessionTable
 * Tabela de sessões do usuário com ações de edição e exclusão.
 *
 * Props:
 * - sessions: Object[] — lista de sessões a exibir
 * - onEdit: Function   — callback ao clicar em Editar. Assinatura: onEdit(session)
 * - onDelete: Function — callback ao clicar em Deletar. Assinatura: onDelete(id)
 *
 * Colunas: Data | Tipo | Buy-in | Resultado | Duração | Lucro/h | Notas | Ações
 * Cor da linha: verde se resultado positivo, vermelho se negativo.
 */
function SessionTable({ sessions = [], onEdit, onDelete }) {
  const columns = ['Data', 'Tipo', 'Buy-in', 'Resultado', 'Duração', 'Lucro/h', 'Notas', 'Ações'];

  return (
    <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-900 text-gray-400 uppercase text-xs">
            <tr>
              {columns.map((col) => (
                <th key={col} className="px-4 py-3 font-medium tracking-wide">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sessions.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-10 text-center text-gray-500">
                  {/* TODO: Mostrar estado vazio com CTA para adicionar primeira sessão */}
                  Nenhuma sessão registrada ainda.
                </td>
              </tr>
            ) : (
              sessions.map((session) => (
                <tr
                  key={session.id}
                  className="border-t border-gray-700 hover:bg-gray-700/40 transition-colors"
                >
                  {/* TODO: Renderizar células com formatters.js */}
                  <td className="px-4 py-3 text-gray-300">—</td>
                  <td className="px-4 py-3 text-gray-300">—</td>
                  <td className="px-4 py-3 text-gray-300">—</td>
                  <td className="px-4 py-3 font-medium">—</td>
                  <td className="px-4 py-3 text-gray-300">—</td>
                  <td className="px-4 py-3 text-gray-300">—</td>
                  <td className="px-4 py-3 text-gray-500 max-w-xs truncate">—</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => onEdit?.(session)}
                        className="text-xs text-accent hover:underline"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => onDelete?.(session.id)}
                        className="text-xs text-danger hover:underline"
                      >
                        Deletar
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default SessionTable;
