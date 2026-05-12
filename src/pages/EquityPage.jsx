import React from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Plus, Minus, ChevronRight, Clock } from 'lucide-react';

function CardInput({ label }) {
  return (
    <div className="bg-gray-800 border-2 border-dashed border-gray-600 rounded-xl p-4 flex items-center justify-center cursor-pointer hover:border-primary/50 hover:bg-gray-800/80 transition-all min-h-[60px]">
      <span className="text-gray-500 text-sm">{label}</span>
    </div>
  );
}

function Breadcrumb({ items }) {
  return (
    <nav className="flex items-center gap-1.5 text-xs text-gray-500 mb-6">
      {items.map((item, i) => (
        <React.Fragment key={item}>
          {i > 0 && <ChevronRight size={12} />}
          <span className={i === items.length - 1 ? 'text-gray-300' : 'hover:text-gray-300 cursor-pointer'}>{item}</span>
        </React.Fragment>
      ))}
    </nav>
  );
}

function EquityPage() {
  return (
    <div className="px-6 py-8 max-w-5xl mx-auto">
      <Breadcrumb items={['Início', 'Calcular Equity']} />

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-1">Calcular Equity de Poker</h1>
        <p className="text-gray-400 text-sm">
          Descubra sua probabilidade de ganhar em qualquer situação — gratuitamente, sem login.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Coluna 1: Inputs */}
        <div className="space-y-5">

          {/* Suas cartas */}
          <div className="bg-gray-800 rounded-2xl border border-gray-700 p-5">
            <h2 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
              <span className="w-5 h-5 bg-primary rounded-full flex items-center justify-center text-[10px] text-white font-bold">1</span>
              Suas Cartas
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <CardInput label="Carta 1 — ex: As" />
              <CardInput label="Carta 2 — ex: Kd" />
            </div>
          </div>

          {/* Oponentes */}
          <div className="bg-gray-800 rounded-2xl border border-gray-700 p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white font-semibold text-sm flex items-center gap-2">
                <span className="w-5 h-5 bg-accent rounded-full flex items-center justify-center text-[10px] text-white font-bold">2</span>
                Oponentes
              </h2>
              <button className="flex items-center gap-1 text-xs text-primary hover:text-green-400 transition-colors">
                <Plus size={13} /> Adicionar
              </button>
            </div>
            <div className="space-y-2">
              {[1, 2].map((n) => (
                <div key={n} className="flex gap-2 items-center">
                  <div className="flex-1 grid grid-cols-2 gap-2">
                    <CardInput label={`Op. ${n} — C1`} />
                    <CardInput label={`Op. ${n} — C2`} />
                  </div>
                  <button className="text-gray-600 hover:text-danger transition-colors shrink-0">
                    <Minus size={15} />
                  </button>
                </div>
              ))}
            </div>
            <p className="text-gray-600 text-xs mt-3">Máximo 5 oponentes</p>
          </div>

          {/* Board */}
          <div className="bg-gray-800 rounded-2xl border border-gray-700 p-5">
            <h2 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
              <span className="w-5 h-5 bg-gray-600 rounded-full flex items-center justify-center text-[10px] text-white font-bold">3</span>
              Board <span className="text-gray-500 font-normal">(opcional)</span>
            </h2>
            <div className="grid grid-cols-5 gap-2">
              <CardInput label="Flop 1" />
              <CardInput label="Flop 2" />
              <CardInput label="Flop 3" />
              <CardInput label="Turn" />
              <CardInput label="River" />
            </div>
          </div>

          {/* Botão calcular */}
          <button className="w-full bg-primary text-white font-bold py-3.5 rounded-xl hover:bg-green-600 transition-colors flex items-center justify-center gap-2 text-sm">
            <Calculator size={18} />
            Calcular Equity
          </button>
        </div>

        {/* Coluna 2: Resultado */}
        <div className="space-y-5">

          {/* Resultado */}
          <div className="bg-gray-800 rounded-2xl border border-gray-700 p-5">
            <h2 className="text-white font-semibold text-sm mb-4">Resultado</h2>

            {/* Placeholder de resultado */}
            <div className="text-center py-6">
              <p className="text-gray-600 text-sm">Preencha os campos e clique em "Calcular"</p>
            </div>

            {/* Barras de equity (placeholder) */}
            <div className="space-y-3 mt-2">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-400">Você</span>
                  <span className="text-primary font-bold">—%</span>
                </div>
                <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: '0%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-400">Oponente 1</span>
                  <span className="text-danger font-bold">—%</span>
                </div>
                <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full bg-danger rounded-full" style={{ width: '0%' }} />
                </div>
              </div>
            </div>

            {/* Explicação */}
            <div className="mt-4 bg-gray-900 rounded-xl p-3 border border-gray-700">
              <p className="text-gray-500 text-xs text-center italic">
                A explicação do resultado aparecerá aqui
              </p>
            </div>
          </div>

          {/* Histórico */}
          <div className="bg-gray-800 rounded-2xl border border-gray-700 p-5">
            <h2 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
              <Clock size={14} className="text-gray-500" />
              Histórico Recente
            </h2>
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between bg-gray-900 rounded-lg px-3 py-2.5 border border-gray-700/50">
                  <span className="text-gray-500 text-xs">As Kd vs Jh Jc</span>
                  <span className="text-primary text-xs font-semibold">—%</span>
                </div>
              ))}
            </div>
            <p className="text-gray-600 text-[11px] mt-3">Salvo no dispositivo (sem login)</p>
          </div>

          {/* CTA conta */}
          <div className="bg-gradient-to-br from-primary/10 to-accent/5 rounded-2xl border border-primary/20 p-5 text-center">
            <p className="text-white font-semibold text-sm mb-1">Quer salvar esses cálculos?</p>
            <p className="text-gray-400 text-xs mb-4">
              Crie uma conta gratuita e tenha acesso ao histórico completo e ao dashboard de sessões.
            </p>
            <Link
              to="/register"
              className="inline-block bg-primary text-white text-sm font-semibold px-6 py-2 rounded-lg hover:bg-green-600 transition-colors"
            >
              Criar Conta Grátis
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EquityPage;
