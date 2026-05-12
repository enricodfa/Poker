import React, { useState } from 'react';
import { ChevronRight, Plus, Filter, X } from 'lucide-react';

function Breadcrumb({ items }) {
  return (
    <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-6">
      {items.map((item, i) => (
        <React.Fragment key={item}>
          {i > 0 && <ChevronRight size={12} />}
          <span className={i === items.length - 1 ? 'text-gray-300' : ''}>{item}</span>
        </React.Fragment>
      ))}
    </nav>
  );
}

const TYPE_BADGE = {
  Cash: 'bg-accent/20 text-accent',
  MTT:  'bg-purple-500/20 text-purple-400',
  SNG:  'bg-orange-500/20 text-orange-400',
};

const SAMPLE_ROWS = [
  { date: '12/05/2026', type: 'Cash', buyin: 'R$100', result: '+R$240', duration: '180 min', hourly: 'R$80/h', notes: 'Boa sessão' },
  { date: '10/05/2026', type: 'MTT',  buyin: 'R$50',  result: '-R$50',  duration: '240 min', hourly: '-R$13/h', notes: '—' },
  { date: '08/05/2026', type: 'Cash', buyin: 'R$200', result: '+R$75',  duration: '120 min', hourly: 'R$37/h', notes: 'Tilt no final' },
  { date: '06/05/2026', type: 'SNG',  buyin: 'R$30',  result: '-R$30',  duration: '90 min',  hourly: '-R$20/h', notes: '—' },
  { date: '04/05/2026', type: 'Cash', buyin: 'R$150', result: '+R$320', duration: '210 min', hourly: 'R$91/h', notes: 'Melhor sessão do mês' },
];

function SessionModal({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-2xl w-full max-w-lg border border-gray-700 shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700">
          <h2 className="text-white font-semibold">Nova Sessão</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X size={18} />
          </button>
        </div>
        <div className="p-6 space-y-4">
          {[
            { label: 'Data *',              type: 'date',   placeholder: '' },
            { label: 'Tipo *',              type: 'select', options: ['Cash', 'MTT', 'SNG'] },
            { label: 'Buy-in (R$) *',       type: 'number', placeholder: '100' },
            { label: 'Resultado (R$) *',    type: 'number', placeholder: '+240 ou -50' },
            { label: 'Duração (min) *',     type: 'number', placeholder: '180' },
            { label: 'Local',               type: 'text',   placeholder: 'Casino, online...' },
            { label: 'Notas',               type: 'textarea', placeholder: 'Observações sobre a sessão...' },
            { label: 'Nº de Oponentes',     type: 'number', placeholder: '6' },
          ].map(({ label, type, placeholder, options }) => (
            <div key={label}>
              <label className="block text-xs font-medium text-gray-400 mb-1.5">{label}</label>
              {type === 'select' ? (
                <select className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2.5 text-gray-300 text-sm focus:outline-none focus:border-primary">
                  {options.map(o => <option key={o}>{o}</option>)}
                </select>
              ) : type === 'textarea' ? (
                <textarea
                  placeholder={placeholder}
                  rows={2}
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2.5 text-gray-300 text-sm resize-none focus:outline-none focus:border-primary placeholder-gray-600"
                />
              ) : (
                <input
                  type={type}
                  placeholder={placeholder}
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2.5 text-gray-300 text-sm focus:outline-none focus:border-primary placeholder-gray-600"
                />
              )}
            </div>
          ))}
        </div>
        <div className="flex gap-3 px-6 py-4 border-t border-gray-700 justify-end">
          <button onClick={onClose} className="px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors">
            Cancelar
          </button>
          <button className="bg-primary text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-green-600 transition-colors">
            Salvar Sessão
          </button>
        </div>
      </div>
    </div>
  );
}

function SessionsPage() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="px-6 py-8 max-w-7xl mx-auto">
      <Breadcrumb items={['Início', 'Minhas Sessões']} />

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Minhas Sessões</h1>
          <p className="text-gray-400 text-sm mt-0.5">Histórico completo das suas sessões de poker</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-primary text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-green-600 transition-colors"
        >
          <Plus size={16} /> Nova Sessão
        </button>
      </div>

      {/* Filtros */}
      <div className="bg-gray-800 rounded-2xl border border-gray-700 p-4 mb-5 flex flex-wrap gap-3 items-center">
        <Filter size={15} className="text-gray-500 shrink-0" />
        {[
          { label: 'Tipo', options: ['Todos', 'Cash', 'MTT', 'SNG'] },
          { label: 'Período', options: ['Todos', 'Últimos 7d', 'Últimos 30d', 'Últimos 90d'] },
          { label: 'Resultado', options: ['Todos', 'Ganho', 'Perda'] },
        ].map(({ label, options }) => (
          <select key={label} className="bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-gray-300 text-xs focus:outline-none focus:border-primary">
            {options.map(o => <option key={o}>{o}</option>)}
          </select>
        ))}
        <button className="text-xs text-gray-500 hover:text-white transition-colors ml-auto">
          Limpar filtros
        </button>
      </div>

      {/* Tabela */}
      <div className="bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden mb-6">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-900 text-gray-500 text-xs uppercase tracking-wide">
                {['Data', 'Tipo', 'Buy-in', 'Resultado', 'Duração', 'Lucro/h', 'Notas', 'Ações'].map(col => (
                  <th key={col} className="text-left px-4 py-3 font-semibold whitespace-nowrap">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SAMPLE_ROWS.map((row, i) => {
                const isWin = row.result.startsWith('+');
                return (
                  <tr key={i} className="border-t border-gray-700 hover:bg-gray-700/30 transition-colors">
                    <td className="px-4 py-3 text-gray-400 whitespace-nowrap">{row.date}</td>
                    <td className="px-4 py-3">
                      <span className={`${TYPE_BADGE[row.type]} text-xs font-semibold px-2 py-0.5 rounded`}>{row.type}</span>
                    </td>
                    <td className="px-4 py-3 text-gray-400">{row.buyin}</td>
                    <td className={`px-4 py-3 font-bold ${isWin ? 'text-primary' : 'text-danger'}`}>{row.result}</td>
                    <td className="px-4 py-3 text-gray-400">{row.duration}</td>
                    <td className={`px-4 py-3 font-semibold ${isWin ? 'text-primary' : 'text-danger'}`}>{row.hourly}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs max-w-[140px] truncate">{row.notes}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-3">
                        <button className="text-xs text-accent hover:underline">Editar</button>
                        <button className="text-xs text-danger hover:underline">Deletar</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Paginação */}
        <div className="flex items-center justify-between px-5 py-3 border-t border-gray-700">
          <p className="text-gray-500 text-xs">Mostrando 5 de 5 sessões</p>
          <div className="flex gap-1">
            {[1, 2, 3].map(n => (
              <button key={n} className={`w-7 h-7 rounded text-xs font-medium transition-colors ${n === 1 ? 'bg-primary text-white' : 'bg-gray-700 text-gray-400 hover:bg-gray-600'}`}>
                {n}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* FAB */}
      <button
        onClick={() => setShowModal(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-primary rounded-full shadow-lg shadow-primary/30 flex items-center justify-center hover:bg-green-600 transition-all hover:scale-105"
      >
        <Plus size={24} className="text-white" />
      </button>

      {/* Modal */}
      {showModal && <SessionModal onClose={() => setShowModal(false)} />}
    </div>
  );
}

export default SessionsPage;
