import React from 'react';
import { ChevronRight, User, Bell, Shield } from 'lucide-react';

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

function ToggleSwitch({ disabled = true }) {
  return (
    <div className={`w-10 h-5 bg-gray-700 rounded-full relative ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}>
      <div className="w-4 h-4 bg-gray-400 rounded-full absolute top-0.5 left-0.5 transition-all" />
    </div>
  );
}

function ProfilePage() {
  const fields = [
    { label: 'Nome',                value: 'João Silva' },
    { label: 'E-mail',              value: 'joao@email.com' },
    { label: 'País',                value: 'Brasil' },
    { label: 'Data de Entrada',     value: '15 de março de 2024' },
    { label: 'Nível / Experiência', value: 'Intermediário (3–12 meses)' },
  ];

  const notifications = [
    'Alertas de metas atingidas',
    'Resumo semanal por e-mail',
    'Dicas de estratégia',
    'Novidades da plataforma',
  ];

  const privacy = [
    'Perfil público na comunidade',
    'Compartilhar estatísticas',
    'Permitir comparativos anônimos',
  ];

  return (
    <div className="px-6 py-8 max-w-2xl mx-auto">
      <Breadcrumb items={['Início', 'Meu Perfil']} />

      <h1 className="text-2xl font-bold text-white mb-8">Meu Perfil</h1>

      {/* Avatar + dados */}
      <div className="bg-gray-800 rounded-2xl border border-gray-700 p-6 mb-6">
        <div className="flex items-center gap-5 mb-6">
          <div className="w-16 h-16 bg-primary/20 border-2 border-primary/40 rounded-full flex items-center justify-center shrink-0">
            <span className="text-primary text-2xl font-bold">J</span>
          </div>
          <div>
            <p className="text-white font-bold text-lg">João Silva</p>
            <p className="text-gray-400 text-sm">Intermediário · Membro desde mar/2024</p>
          </div>
        </div>

        <div className="space-y-4">
          {fields.map(({ label, value }) => (
            <div key={label} className="flex items-center justify-between py-3 border-b border-gray-700 last:border-0">
              <span className="text-gray-400 text-sm">{label}</span>
              <span className="text-white text-sm font-medium">{value}</span>
            </div>
          ))}
        </div>

        <button className="mt-5 bg-gray-700 hover:bg-gray-600 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors">
          Editar Perfil
        </button>
      </div>

      {/* Preferências */}
      <div className="bg-gray-800 rounded-2xl border border-gray-700 p-6 mb-6">
        <h2 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
          <Bell size={16} className="text-gray-400" /> Notificações
        </h2>
        <div className="space-y-3">
          {notifications.map(n => (
            <div key={n} className="flex items-center justify-between">
              <span className="text-gray-400 text-sm">{n}</span>
              <ToggleSwitch />
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-800 rounded-2xl border border-gray-700 p-6">
        <h2 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
          <Shield size={16} className="text-gray-400" /> Privacidade
        </h2>
        <div className="space-y-3">
          {privacy.map(p => (
            <div key={p} className="flex items-center justify-between">
              <span className="text-gray-400 text-sm">{p}</span>
              <ToggleSwitch />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
