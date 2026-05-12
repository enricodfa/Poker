import React, { useState } from 'react';
import { ChevronRight, User, Bell, Shield, Database } from 'lucide-react';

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

const TABS = [
  { id: 'conta',        label: 'Conta',          icon: User },
  { id: 'notificacoes', label: 'Notificações',    icon: Bell },
  { id: 'privacidade',  label: 'Privacidade',     icon: Shield },
  { id: 'dados',        label: 'Dados',           icon: Database },
];

function SettingsPage() {
  const [tab, setTab] = useState('conta');

  return (
    <div className="px-6 py-8 max-w-3xl mx-auto">
      <Breadcrumb items={['Início', 'Configurações']} />
      <h1 className="text-2xl font-bold text-white mb-8">Configurações</h1>

      <div className="flex gap-6">
        {/* Tab list vertical */}
        <div className="w-44 shrink-0">
          <div className="space-y-1">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`flex items-center gap-2.5 w-full px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  tab === id
                    ? 'bg-primary text-white'
                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                }`}
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Conteúdo */}
        <div className="flex-1">
          {tab === 'conta' && (
            <div className="bg-gray-800 rounded-2xl border border-gray-700 p-6 space-y-5">
              <h2 className="text-white font-semibold text-sm">Conta</h2>
              <div>
                <label className="block text-xs text-gray-400 mb-1.5">E-mail</label>
                <input defaultValue="joao@email.com" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2.5 text-gray-300 text-sm focus:outline-none focus:border-primary" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1.5">Senha atual</label>
                <input type="password" placeholder="••••••••" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2.5 text-gray-300 text-sm focus:outline-none focus:border-primary placeholder-gray-600" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1.5">Nova senha</label>
                <input type="password" placeholder="••••••••" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2.5 text-gray-300 text-sm focus:outline-none focus:border-primary placeholder-gray-600" />
              </div>
              <div className="flex justify-between items-center pt-2">
                <button className="bg-primary text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-green-600 transition-colors">Salvar Alterações</button>
                <button className="text-danger text-sm hover:underline">Deletar minha conta</button>
              </div>
            </div>
          )}

          {tab === 'notificacoes' && (
            <div className="bg-gray-800 rounded-2xl border border-gray-700 p-6">
              <h2 className="text-white font-semibold text-sm mb-4">Notificações</h2>
              <div className="space-y-3">
                {['Metas atingidas', 'Resumo semanal', 'Dicas de estratégia', 'Novidades'].map(n => (
                  <div key={n} className="flex items-center justify-between py-2 border-b border-gray-700 last:border-0">
                    <span className="text-gray-400 text-sm">{n}</span>
                    <input type="checkbox" disabled className="cursor-not-allowed opacity-50" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'privacidade' && (
            <div className="bg-gray-800 rounded-2xl border border-gray-700 p-6">
              <h2 className="text-white font-semibold text-sm mb-4">Privacidade</h2>
              <div className="space-y-3">
                {['Perfil público', 'Compartilhar estatísticas', 'Permitir comparativos anônimos'].map(p => (
                  <div key={p} className="flex items-center justify-between py-2 border-b border-gray-700 last:border-0">
                    <span className="text-gray-400 text-sm">{p}</span>
                    <input type="checkbox" disabled className="cursor-not-allowed opacity-50" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'dados' && (
            <div className="bg-gray-800 rounded-2xl border border-gray-700 p-6 space-y-4">
              <h2 className="text-white font-semibold text-sm">Gerenciar Dados</h2>
              <div className="space-y-3">
                {[
                  { label: 'Exportar Dados (CSV)',     desc: 'Baixe todas as suas sessões em CSV', action: 'Exportar', color: 'bg-accent' },
                  { label: 'Backup Completo (JSON)',   desc: 'Faça backup de todos os seus dados', action: 'Backup', color: 'bg-gray-700' },
                  { label: 'Importar Sessões (CSV)',   desc: 'Importe sessões de outra plataforma', action: 'Importar', color: 'bg-gray-700' },
                ].map(({ label, desc, action, color }) => (
                  <div key={label} className="flex items-center justify-between py-3 border-b border-gray-700 last:border-0">
                    <div>
                      <p className="text-white text-sm font-medium">{label}</p>
                      <p className="text-gray-500 text-xs">{desc}</p>
                    </div>
                    <button disabled className={`${color} text-white text-xs font-semibold px-3 py-1.5 rounded-lg opacity-50 cursor-not-allowed`}>
                      {action}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SettingsPage;
