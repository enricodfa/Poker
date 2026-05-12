import React from 'react';
import StatsCards from './StatsCards.jsx';
import Charts from './Charts.jsx';
import FilterBar from './FilterBar.jsx';
import SessionTable from './SessionTable.jsx';
import SessionForm from './SessionForm.jsx';
import GoalsSection from './GoalsSection.jsx';

/**
 * DashboardMain
 * Componente principal do dashboard — orquestra todos os sub-componentes.
 *
 * Não recebe props: gerencia seu próprio estado via hooks quando implementados.
 *
 * Estado previsto:
 * - sessions        → useSessions()
 * - stats           → useStats(sessions)
 * - goals           → useGoals()
 * - showForm        → boolean (modal de adicionar sessão)
 * - editingSession  → Object|null (sessão em edição)
 */
function DashboardMain() {
  // TODO: const { sessions, addSession, updateSession, deleteSession } = useSessions();
  // TODO: const { stats, statsByType } = useStats(sessions);
  // TODO: const { goals, progress } = useGoals();
  // TODO: const [showForm, setShowForm] = useState(false);
  // TODO: const [editingSession, setEditingSession] = useState(null);

  const showForm = false; // placeholder

  return (
    <div className="space-y-8">
      {/* Cabeçalho do dashboard */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-gray-400 text-sm mt-0.5">Acompanhe sua evolução no poker</p>
        </div>
        <button
          onClick={() => {/* TODO: setShowForm(true) */}}
          className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-600 transition-colors"
        >
          + Nova Sessão
        </button>
      </div>

      {/* KPI Cards */}
      <StatsCards stats={{}} />

      {/* Gráficos */}
      <Charts data={{}} />

      {/* Filtros + Tabela */}
      <div className="space-y-4">
        <FilterBar onFilter={() => {/* TODO */}} />
        <SessionTable
          sessions={[]}
          onEdit={(session) => {/* TODO: setEditingSession(session); setShowForm(true) */}}
          onDelete={(id) => {/* TODO: deleteSession(id) */}}
        />
      </div>

      {/* Metas */}
      <GoalsSection goals={[]} />

      {/* Modal de sessão */}
      {showForm && (
        <SessionForm
          onClose={() => {/* TODO: setShowForm(false); setEditingSession(null) */}}
          onSubmit={(data) => {/* TODO: addSession ou updateSession */}}
        />
      )}
    </div>
  );
}

export default DashboardMain;
