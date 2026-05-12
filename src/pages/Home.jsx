import React from 'react';
import { Link } from 'react-router-dom';
import { Calculator, BarChart3, Zap, ArrowRight, TrendingUp, Shield } from 'lucide-react';

function FeatureCard({ icon: Icon, title, description, badge }) {
  return (
    <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 hover:border-gray-600 transition-colors">
      <div className="w-10 h-10 bg-primary/15 rounded-xl flex items-center justify-center mb-4">
        <Icon size={20} className="text-primary" />
      </div>
      {badge && (
        <span className="text-[10px] font-bold bg-gray-700 text-gray-400 px-2 py-0.5 rounded mb-2 inline-block">
          {badge}
        </span>
      )}
      <h3 className="text-white font-semibold text-base mb-2">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
    </div>
  );
}

function Home() {
  return (
    <div className="px-6 py-10 max-w-5xl mx-auto">

      {/* Hero */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
          <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
          Plataforma de análise de poker
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
          Bem-vindo ao <span className="text-primary">PokerLab</span>
        </h1>
        <p className="text-gray-400 text-lg max-w-xl mx-auto mb-8 leading-relaxed">
          Eleve seu jogo de poker com dados e análise. Calcule equity, acompanhe sessões e veja seu progresso evoluir.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/equity"
            className="inline-flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-600 transition-colors"
          >
            <Calculator size={18} />
            Calcular Equity Agora
          </Link>
          <Link
            to="/register"
            className="inline-flex items-center justify-center gap-2 bg-gray-800 border border-gray-700 text-gray-200 px-6 py-3 rounded-xl font-semibold hover:border-gray-500 hover:text-white transition-all"
          >
            Criar Conta Grátis
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* Stats rápidos */}
      <div className="grid grid-cols-3 gap-4 mb-16">
        {[
          { label: 'Jogadores ativos', value: '—' },
          { label: 'Sessões registradas', value: '—' },
          { label: 'Cálculos realizados', value: '—' },
        ].map(({ label, value }) => (
          <div key={label} className="text-center bg-gray-800/50 rounded-xl p-4 border border-gray-700/50">
            <p className="text-2xl font-bold text-white mb-1">{value}</p>
            <p className="text-gray-500 text-xs">{label}</p>
          </div>
        ))}
      </div>

      {/* Features */}
      <div className="mb-12">
        <h2 className="text-xl font-bold text-white mb-2 text-center">Tudo que você precisa</h2>
        <p className="text-gray-500 text-sm text-center mb-8">Em um só lugar, de graça</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <FeatureCard
            icon={Calculator}
            title="Calcular Equity"
            description="Saiba suas chances em tempo real. Compare mãos e tome decisões baseadas em probabilidade."
          />
          <FeatureCard
            icon={BarChart3}
            title="Acompanhe Resultados"
            description="Registre sessões, visualize gráficos de evolução e monitore seus ganhos e perdas."
            badge="Requer login"
          />
          <FeatureCard
            icon={Zap}
            title="Recomendações GTO"
            description="Veja o melhor play em cada situação baseado em estratégia ótima de jogo."
            badge="Em breve"
          />
        </div>
      </div>

      {/* CTA final */}
      <div className="bg-gradient-to-r from-primary/10 via-gray-800 to-accent/10 rounded-2xl border border-gray-700 p-8 text-center">
        <TrendingUp size={32} className="text-primary mx-auto mb-3" />
        <h2 className="text-white text-xl font-bold mb-2">Pronto para jogar com mais inteligência?</h2>
        <p className="text-gray-400 text-sm mb-6">
          Comece agora com a calculadora de equity — sem precisar criar conta.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/equity" className="bg-primary text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-green-600 transition-colors">
            Calculadora Gratuita
          </Link>
          <Link to="/register" className="border border-gray-600 text-gray-300 px-6 py-2.5 rounded-lg font-semibold hover:border-gray-400 hover:text-white transition-all">
            Criar Conta
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
