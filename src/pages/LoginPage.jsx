import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';

function LoginPage() {
  // TODO: const { login, loading, error } = useAuth();

  return (
    <div className="min-h-screen bg-[#0F172A] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">P</span>
            </div>
            <span className="text-white font-bold text-xl">PokerLab</span>
          </div>
          <p className="text-gray-400 text-sm">Entre na sua conta</p>
        </div>

        <div className="bg-gray-800 rounded-2xl border border-gray-700 p-6">
          {/* TODO: Exibir erro do useAuth */}

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1.5">E-mail</label>
              <input
                type="email"
                placeholder="seu@email.com"
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-primary placeholder-gray-600"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-medium text-gray-400">Senha</label>
                <button className="text-primary text-xs hover:underline">Esqueci a senha</button>
              </div>
              <div className="relative">
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-primary placeholder-gray-600 pr-10"
                />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300">
                  <Eye size={15} />
                </button>
              </div>
            </div>

            <button className="w-full bg-primary text-white font-semibold py-2.5 rounded-lg text-sm hover:bg-green-600 transition-colors mt-2">
              {/* TODO: spinner quando loading */}
              Entrar
            </button>
          </div>
        </div>

        <p className="text-center text-sm text-gray-500 mt-5">
          Não tem conta?{' '}
          <Link to="/register" className="text-primary hover:underline font-medium">
            Registre-se grátis
          </Link>
        </p>

        <p className="text-center mt-4">
          <Link to="/" className="text-gray-600 text-xs hover:text-gray-400 transition-colors">
            ← Voltar para o início
          </Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
