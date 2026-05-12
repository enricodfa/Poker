import React from 'react';
import { ChevronRight, Plus, TrendingUp, TrendingDown, DollarSign, Target, BarChart3, Clock, Percent, Calendar } from 'lucide-react';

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

function KpiCard({ icon: Icon, label, value, delta, positive }) {
  return (
    <div className="bg-gray-800 rounded-2xl border border-gray-700 p-5">
      <div className="flex items-start justify-between mb-3">
        <div className="w-9 h-9 bg-gray-700 rounded-lg flex items-center justify-center">
          <Icon size={18} className="text-gray-400" />
        </div>
        {delta !== undefined && (
          <span className={`text-[10px] font-semibold flex items-center gap-0.5 ${positive ? 'text-primary' : 'text-danger'}`}>
            {positive ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
            {delta}
          </span>
        )}
      </div>
      <p className="text-gray-400 text-xs font-medium mb-1">{label}</p>
      <p className={`text-2xl font-bold ${positive === true ? 'text-primary' : positive === false ? 'text-danger' : 'text-white'}`}>
        {value}
      </p>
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

function GoalCard({ title, description, percent, current, target }) {
  return (
    <div className="bg-gray-800 rounded-xl border border-gray-700 p-4">
      <div className="flex justify-between items-start mb-2">
        <div>
          <p className="text-white text-sm font-semibold">{title}</p>
          <p className="text-gray-500 text-xs mt-0.5">{description}</p>
        </div>
        <span className="text-primary font-bold text-sm shrink-0">{percent}%</span>
      </div>
      <div className="w-full bg-gray-700 rounded-full h-1.5 mb-1.5">
        <div className="bg-primary h-1.5 rounded-full transition-all" style={{ width: `${percent}%` }} />
      </div>
      <p className="text-gray-500 text-[11px]">{current} de {target}</p>
    </div>
  );
}

function DashboardPage() {
  const kpis = [
    { icon: DollarSign, label: 'Lucro Total',       value: 'R$ —',  positive: undefined },
    { icon: Calendar,   label: 'Total de Sessões',  value: '—' },
    { icon: Percent,    label: 'Win Rate',           value: '—%' },
    { icon: Clock,      label: 'Lucro / Hora',       value: 'R$ —' },
    { icon: TrendingUp, label: 'Últimos 7 dias',     value: 'R$ —',  delta: '—%', positive: true },
    { icon: TrendingUp, label: 'Últimos 30 dias',    value: 'R$ —',  delta: '—%', positive: true },
  ];

  const goals = [
    { title: 'Ganhar R$500',    description: 'Lucro mensal',           percent: 65, current: 'R$325', target: 'R$500' },
    { title: '50 Sessões',      description: 'Sessões no mês',         percent: 64, current: '32',    target: '50' },
    { title: 'Win Rate 55%',    description: 'Meta de win rate',       percent: 70, current: '55.2%', target: '55%' },
    { title: 'R$50/h',          description: 'Lucro por hora',         percent: 50, current: 'R$25',  target: 'R$50' },
  ];

  return (
    <div className="px-6 py-8 max-w-7xl mx-auto">
      <Breadcrumb items={['Início', 'Dashboard']} />

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Seu Dashboard</h1>
          <p className="text-gray-400 text-sm mt-0.5">Visão geral do seu desempenho</p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-green-600 transition-colors">
          <Plus size={16} />
          Nova Sessão
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        {kpis.map((kpi) => <KpiCard key={kpi.label} {...kpi} />)}
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="lg:col-span-2">
          <ChartPlaceholder title="Evolução do Lucro" height="h-52" />
        </div>
        <ChartPlaceholder title="Por Tipo de Jogo" height="h-52" />
        <div className="lg:col-span-3">
          <ChartPlaceholder title="Lucro por Semana" height="h-36" />
        </div>
      </div>

      {/* Tabela de sessões */}
      <div className="bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden mb-6">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-700">
          <h3 className="text-white font-semibold text-sm">Sessões Recentes</h3>
          <a href="/sessions" className="text-primary text-xs hover:underline">Ver todas →</a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-900 text-gray-500 text-xs uppercase tracking-wide">
                {['Data', 'Tipo', 'Buy-in', 'Resultado', 'Duração', 'Lucro/h', 'Ações'].map(col => (
                  <th key={col} className="text-left px-4 py-3 font-semibold">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3].map((i) => (
                <tr key={i} className="border-t border-gray-700 hover:bg-gray-700/30 transition-colors">
                  <td className="px-4 py-3 text-gray-400">—</td>
                  <td className="px-4 py-3">
                    <span className="bg-accent/20 text-accent text-xs font-semibold px-2 py-0.5 rounded">Cash</span>
                  </td>
                  <td className="px-4 py-3 text-gray-400">R$ —</td>
                  <td className="px-4 py-3 font-semibold text-gray-500">R$ —</td>
                  <td className="px-4 py-3 text-gray-400">— min</td>
                  <td className="px-4 py-3 text-gray-400">R$ —</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-3">
                      <button className="text-xs text-accent hover:underline">Editar</button>
                      <button className="text-xs text-danger hover:underline">Deletar</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-gray-700 text-center text-gray-600 text-xs">
          Nenhuma sessão registrada ainda
        </div>
      </div>

      {/* Metas */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-semibold text-sm">Minhas Metas</h3>
          <a href="/goals" className="text-primary text-xs hover:underline">Ver todas →</a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {goals.map((g) => <GoalCard key={g.title} {...g} />)}
        </div>
      </div>

      {/* FAB */}
      <button className="fixed bottom-6 right-6 w-14 h-14 bg-primary rounded-full shadow-lg shadow-primary/30 flex items-center justify-center hover:bg-green-600 transition-all hover:scale-105">
        <Plus size={24} className="text-white" />
      </button>
    </div>
  );
}

export default DashboardPage;
