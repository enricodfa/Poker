import React, { useState } from 'react';
import { ChevronRight, Plus, CheckCircle, Edit2, X } from 'lucide-react';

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

function GoalCard({ title, description, percent, current, target, onEdit }) {
  const color = percent >= 100 ? 'bg-primary' : percent >= 60 ? 'bg-primary' : percent >= 30 ? 'bg-yellow-500' : 'bg-danger';
  return (
    <div className="bg-gray-800 rounded-2xl border border-gray-700 p-5">
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-white font-semibold text-sm">{title}</p>
          <p className="text-gray-500 text-xs mt-0.5">{description}</p>
        </div>
        <button onClick={onEdit} className="text-gray-500 hover:text-white transition-colors p-1 -mt-1 -mr-1">
          <Edit2 size={14} />
        </button>
      </div>

      <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
        <div className={`${color} h-2 rounded-full transition-all`} style={{ width: `${Math.min(percent, 100)}%` }} />
      </div>

      <div className="flex items-center justify-between">
        <span className="text-gray-400 text-xs">{current} de {target}</span>
        <span className={`font-bold text-sm ${percent >= 100 ? 'text-primary' : 'text-white'}`}>{percent}%</span>
      </div>
    </div>
  );
}

function GoalModal({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-2xl w-full max-w-md border border-gray-700 shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700">
          <h2 className="text-white font-semibold">Nova Meta</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white"><X size={18} /></button>
        </div>
        <div className="p-6 space-y-4">
          {[
            { label: 'Nome da Meta *',   type: 'text',   placeholder: 'Ex: Ganhar R$500 no mês' },
            { label: 'Descrição',        type: 'textarea', placeholder: 'Descreva a meta...' },
            { label: 'Tipo *',           type: 'select', options: ['Lucro (R$)', 'Sessões', 'Win Rate (%)', 'Lucro/Hora (R$)'] },
            { label: 'Valor Alvo *',     type: 'number', placeholder: '500' },
            { label: 'Prazo',            type: 'date',   placeholder: '' },
          ].map(({ label, type, placeholder, options }) => (
            <div key={label}>
              <label className="block text-xs font-medium text-gray-400 mb-1.5">{label}</label>
              {type === 'select' ? (
                <select className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2.5 text-gray-300 text-sm focus:outline-none focus:border-primary">
                  {options.map(o => <option key={o}>{o}</option>)}
                </select>
              ) : type === 'textarea' ? (
                <textarea rows={2} placeholder={placeholder} className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2.5 text-gray-300 text-sm resize-none focus:outline-none focus:border-primary placeholder-gray-600" />
              ) : (
                <input type={type} placeholder={placeholder} className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2.5 text-gray-300 text-sm focus:outline-none focus:border-primary placeholder-gray-600" />
              )}
            </div>
          ))}
        </div>
        <div className="flex gap-3 px-6 py-4 border-t border-gray-700 justify-end">
          <button onClick={onClose} className="px-4 py-2 text-sm text-gray-400 hover:text-white">Cancelar</button>
          <button className="bg-primary text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-green-600 transition-colors">Salvar Meta</button>
        </div>
      </div>
    </div>
  );
}

function GoalsPage() {
  const [showModal, setShowModal] = useState(false);

  const goals = [
    { title: 'Ganhar R$500',     description: 'Lucro acumulado este mês',      percent: 65, current: 'R$325',  target: 'R$500' },
    { title: '50 Sessões',       description: 'Jogar pelo menos 50 sessões',   percent: 64, current: '32',     target: '50' },
    { title: 'Win Rate 55%',     description: 'Manter win rate acima de 55%',  percent: 70, current: '55.2%',  target: '55%' },
    { title: 'Lucro/Hora R$50',  description: 'Média de R$50 de lucro/hora',   percent: 50, current: 'R$25/h', target: 'R$50/h' },
  ];

  const completed = [
    'Ganhar R$1.000 — Completada em 15/03/2026',
    'Jogar 30 sessões — Completada em 02/04/2026',
    'Alcançar 60% win rate — Completada em 28/02/2026',
  ];

  return (
    <div className="px-6 py-8 max-w-5xl mx-auto">
      <Breadcrumb items={['Início', 'Metas']} />

      <div className="flex items-center justify-between mb-2">
        <div>
          <h1 className="text-2xl font-bold text-white">Minhas Metas</h1>
          <p className="text-gray-400 text-sm mt-0.5">Acompanhe seus objetivos e conquistas</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-primary text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-green-600 transition-colors"
        >
          <Plus size={16} /> Nova Meta
        </button>
      </div>

      {/* Metas ativas */}
      <h2 className="text-white font-semibold text-sm mb-4 mt-8">Em andamento</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
        {goals.map(g => (
          <GoalCard key={g.title} {...g} onEdit={() => setShowModal(true)} />
        ))}
      </div>

      {/* Metas concluídas */}
      <h2 className="text-white font-semibold text-sm mb-4">Metas Completadas</h2>
      <div className="flex flex-wrap gap-2">
        {completed.map(c => (
          <div key={c} className="flex items-center gap-2 bg-gray-800 border border-gray-700 rounded-xl px-3 py-2">
            <CheckCircle size={14} className="text-primary shrink-0" />
            <span className="text-gray-400 text-xs">{c}</span>
          </div>
        ))}
      </div>

      {/* FAB */}
      <button
        onClick={() => setShowModal(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-primary rounded-full shadow-lg shadow-primary/30 flex items-center justify-center hover:bg-green-600 transition-all hover:scale-105"
      >
        <Plus size={24} className="text-white" />
      </button>

      {showModal && <GoalModal onClose={() => setShowModal(false)} />}
    </div>
  );
}

export default GoalsPage;
