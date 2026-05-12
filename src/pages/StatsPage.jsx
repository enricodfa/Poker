import React, { useState } from 'react';
import { ChevronRight, BarChart3 } from 'lucide-react';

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

function StatCard({ label, value, sub }) {
  return (
    <div className="bg-gray-800 rounded-xl border border-gray-700 p-4">
      <p className="text-gray-500 text-xs font-medium mb-1">{label}</p>
      <p className="text-white font-bold text-xl">{value}</p>
      {sub && <p className="text-gray-600 text-[11px] mt-0.5">{sub}</p>}
    </div>
  );
}

function ChartPlaceholder({ title, height = 'h-48' }) {
  return (
    <div className="bg-gray-800 rounded-2xl border border-gray-700 p-5">
      <h3 className="text-white font-semibold text-sm mb-4">{title}</h3>
      <div className={`${height} bg-gray-900 rounded-xl border border-dashed border-gray-700 flex flex-col items-center justify-center gap-2`}>
        <BarChart3 size={28} className="text-gray-700" />
        <p className="text-gray-600 text-xs">Gráfico será exibido aqui</p>
      </div>
    </div>
  );
}

const TABS = ['Cash', 'MTT', 'SNG'];

function StatsPage() {
  const [activeTab, setActiveTab] = useState('Cash');

  const summary = [
    { label: 'Sessões Totais',    value: '—',      sub: 'todas as modalidades' },
    { label: 'Horas Jogadas',     value: '—',      sub: 'tempo total em mesa' },
    { label: 'Total Investido',   value: 'R$ —',   sub: 'soma dos buy-ins' },
    { label: 'Total Recuperado',  value: 'R$ —',   sub: 'soma dos resultados' },
    { label: 'Lucro / Perda',     value: 'R$ —',   sub: 'resultado líquido' },
    { label: 'Maior Win',         value: 'R$ —',   sub: 'melhor sessão' },
    { label: 'Maior Loss',        value: 'R$ —',   sub: 'pior sessão' },
    { label: 'Maior Sequência',   value: '—',      sub: 'vitórias consecutivas' },
  ];

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto">
      <Breadcrumb items={['Início', 'Estatísticas']} />

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Análise Detalhada</h1>
        <p className="text-gray-400 text-sm mt-0.5">Visão aprofundada do seu desempenho</p>
      </div>

      {/* Cards resumo */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {summary.map(s => <StatCard key={s.label} {...s} />)}
      </div>

      {/* Por tipo de jogo */}
      <div className="bg-gray-800 rounded-2xl border border-gray-700 p-5 mb-6">
        <h2 className="text-white font-semibold text-sm mb-4">Por Tipo de Jogo</h2>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-900 rounded-xl p-1 w-fit mb-6">
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Conteúdo da aba */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          {[
            { label: 'Sessões',         value: '—' },
            { label: 'Win Rate',        value: '—%' },
            { label: 'Lucro Total',     value: 'R$ —' },
            { label: 'Média/Sessão',    value: 'R$ —' },
          ].map(s => <StatCard key={s.label} {...s} />)}
        </div>

        <div className="h-36 bg-gray-900 rounded-xl border border-dashed border-gray-700 flex items-center justify-center">
          <p className="text-gray-600 text-xs">Mini-gráfico — {activeTab}</p>
        </div>
      </div>

      {/* Timeline */}
      <ChartPlaceholder title="Timeline de Resultados (Evolução do Bankroll)" height="h-56" />
    </div>
  );
}

export default StatsPage;
