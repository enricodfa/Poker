import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Home, Calculator, BarChart3, ListTodo, Target, TrendingUp,
  Zap, FileText, Users, User, Settings, LogOut, Lock,
} from 'lucide-react';

function Badge({ label, type }) {
  const styles = {
    public:  'bg-primary',
    premium: 'bg-accent',
    soon:    'bg-orange-500',
    beta:    'bg-purple-500',
  };
  return (
    <span className={`${styles[type] ?? 'bg-gray-600'} text-white text-[10px] font-bold px-1.5 py-0.5 rounded ml-auto shrink-0 tracking-wide`}>
      {label}
    </span>
  );
}

function SectionLabel({ label, first = false }) {
  return (
    <div className={`px-4 pt-4 pb-1.5 ${!first ? 'border-t border-gray-700 mt-2' : 'mt-1'}`}>
      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{label}</span>
    </div>
  );
}

function MenuItem({ icon: Icon, label, to, badge, disabled, tooltip }) {
  const { pathname } = useLocation();
  const active = !!to && pathname === to;

  if (disabled) {
    return (
      <div title={tooltip} className="flex items-center gap-3 px-4 py-2.5 mx-2 rounded-lg opacity-50 cursor-not-allowed select-none">
        <Icon size={18} className="text-gray-500 shrink-0" />
        <Lock size={12} className="text-gray-600 shrink-0 -ml-1" />
        <span className="text-sm text-gray-500 flex-1">{label}</span>
        {badge && <Badge {...badge} />}
      </div>
    );
  }

  return (
    <Link
      to={to}
      className={`flex items-center gap-3 px-4 py-2.5 mx-2 rounded-lg transition-all duration-150 ${
        active
          ? 'bg-primary text-white font-semibold shadow-sm shadow-primary/20'
          : 'text-gray-400 hover:bg-gray-700/60 hover:text-gray-100'
      }`}
    >
      <Icon size={18} className="shrink-0" />
      <span className="text-sm flex-1">{label}</span>
      {badge && <Badge {...badge} />}
    </Link>
  );
}

function LockedSection() {
  const items = [
    { icon: BarChart3,   label: 'Dashboard' },
    { icon: ListTodo,    label: 'Minhas Sessões' },
    { icon: Target,      label: 'Metas' },
    { icon: TrendingUp,  label: 'Estatísticas' },
  ];
  return (
    <div className="mx-2 my-1 rounded-xl bg-gray-800/50 border border-gray-700/60 p-3">
      <div className="flex items-center gap-2 mb-2.5">
        <Lock size={13} className="text-gray-500" />
        <span className="text-[11px] text-gray-500 font-semibold">Faça login para acessar</span>
      </div>
      {items.map(({ icon: Icon, label }) => (
        <div key={label} className="flex items-center gap-2.5 py-1.5 px-1 opacity-40 cursor-not-allowed">
          <Icon size={15} className="text-gray-500 shrink-0" />
          <span className="text-xs text-gray-500">{label}</span>
        </div>
      ))}
    </div>
  );
}

function Sidebar({ isLoggedIn, mobileOpen, onClose }) {
  return (
    <>
      {/* Sidebar */}
      <aside
        className={`
          fixed top-16 left-0 h-[calc(100vh-64px)] w-[280px]
          bg-[#1F2937] border-r border-gray-700
          flex flex-col overflow-hidden z-40
          transition-transform duration-300 ease-in-out
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        {/* User info — logged in */}
        {isLoggedIn && (
          <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-700 shrink-0">
            <div className="w-8 h-8 bg-primary/20 border border-primary/40 rounded-full flex items-center justify-center shrink-0">
              <span className="text-primary text-sm font-bold">J</span>
            </div>
            <div className="min-w-0">
              <p className="text-white text-sm font-semibold truncate">João Silva</p>
              <p className="text-gray-400 text-xs truncate">joao@email.com</p>
            </div>
          </div>
        )}

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-1">

          {/* Menu Principal */}
          <SectionLabel label="Menu Principal" first />
          <MenuItem icon={Home}       label="Início"           to="/" />
          <MenuItem icon={Calculator} label="Calcular Equity"  to="/equity" badge={{ label: 'PÚBLICO', type: 'public' }} />

          {/* Meu Poker */}
          <SectionLabel label="Meu Poker" />
          {isLoggedIn ? (
            <>
              <MenuItem icon={BarChart3}  label="Dashboard" to="/dashboard" />
              <MenuItem icon={ListTodo}   label="Sessões"   to="/sessions" />
              <MenuItem icon={Target}     label="Metas"     to="/goals" />
              <MenuItem icon={TrendingUp} label="Stats"     to="/stats" />
            </>
          ) : (
            <LockedSection />
          )}

          {/* Recursos */}
          <SectionLabel label="Recursos" />
          <MenuItem icon={Zap}      label="GTO Solver"    disabled badge={{ label: 'PREMIUM', type: 'premium' }} tooltip="Disponível em v2.0" />
          <MenuItem icon={FileText} label="Hand Analyzer" disabled badge={{ label: 'EM BREVE', type: 'soon' }}  tooltip="Análise automática de mãos" />
          <MenuItem icon={Users}    label="Comunidade"    disabled badge={{ label: 'BETA', type: 'beta' }}      tooltip="Compartilhe estratégias" />

          {/* Usuário — logado */}
          {isLoggedIn && (
            <>
              <SectionLabel label="Usuário" />
              <MenuItem icon={User}     label="Meu Perfil"    to="/profile" />
              <MenuItem icon={Settings} label="Configurações" to="/settings" />
              <button className="flex items-center gap-3 px-4 py-2.5 mx-2 rounded-lg w-full text-gray-400 hover:bg-red-500/10 hover:text-red-400 transition-all duration-150">
                <LogOut size={18} className="shrink-0" />
                <span className="text-sm">Sair</span>
              </button>
            </>
          )}
        </nav>

        {/* CTA Footer — não logado */}
        {!isLoggedIn && (
          <div className="p-4 border-t border-gray-700 shrink-0">
            <div className="bg-gray-800 rounded-xl p-4 text-center border border-gray-700/50">
              <p className="text-xs text-gray-400 mb-3 leading-relaxed">
                Crie uma conta para acessar todas as funcionalidades
              </p>
              <Link
                to="/register"
                className="block w-full bg-primary text-white text-sm font-semibold py-2 rounded-lg hover:bg-green-600 transition-colors"
                onClick={onClose}
              >
                Criar Conta Grátis
              </Link>
              <Link
                to="/login"
                className="block w-full mt-2 text-gray-400 text-xs hover:text-white transition-colors"
                onClick={onClose}
              >
                Já tenho conta →
              </Link>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}

export default Sidebar;
