import React from 'react';
import { Link } from 'react-router-dom';
import { Bell, Search, ChevronDown, Menu } from 'lucide-react';

function NavBar({ isLoggedIn, onToggleAuth, onMenuOpen }) {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-[#0F172A] border-b border-gray-700/80 flex items-center px-4 gap-4 z-50">

      {/* Logo + hamburger */}
      <div className="flex items-center gap-3 w-[280px] shrink-0">
        {/* Hamburger — mobile only */}
        <button
          onClick={onMenuOpen}
          className="md:hidden text-gray-400 hover:text-white p-1 rounded"
        >
          <Menu size={20} />
        </button>

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center shrink-0">
            <span className="text-white font-bold text-sm leading-none">P</span>
          </div>
          <div>
            <span className="text-white font-bold text-base leading-tight">PokerLab</span>
            <span className="text-gray-500 text-[10px] block leading-none -mt-0.5 hidden md:block">Poker Intelligence</span>
          </div>
        </div>
      </div>

      {/* Search — desktop */}
      <div className="flex-1 max-w-sm hidden md:block">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
          <input
            type="text"
            placeholder="Buscar..."
            disabled
            className="w-full bg-gray-800/60 text-gray-400 placeholder-gray-600 text-sm pl-9 pr-4 py-2 rounded-lg border border-gray-700/60 cursor-not-allowed focus:outline-none"
          />
        </div>
      </div>

      {/* Right actions */}
      <div className="ml-auto flex items-center gap-2">

        {/* Dev toggle — simulação de estado de login */}
        <button
          onClick={onToggleAuth}
          title="Alternar estado de login (desenvolvimento)"
          className="hidden md:flex items-center gap-2 bg-gray-800/80 border border-gray-700 text-gray-400 text-xs px-3 py-1.5 rounded-lg hover:border-gray-500 hover:text-gray-300 transition-all"
        >
          <span className={`w-2 h-2 rounded-full transition-colors ${isLoggedIn ? 'bg-primary' : 'bg-gray-600'}`} />
          {isLoggedIn ? 'Logado' : 'Não logado'}
        </button>

        {isLoggedIn ? (
          <>
            {/* Notificações */}
            <button className="relative p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-all">
              <Bell size={18} />
              <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-danger text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                3
              </span>
            </button>

            {/* Avatar */}
            <button className="flex items-center gap-2 bg-gray-800 border border-gray-700 rounded-lg px-2.5 py-1.5 hover:border-gray-500 transition-all">
              <div className="w-6 h-6 bg-primary/20 border border-primary/40 rounded-full flex items-center justify-center">
                <span className="text-primary text-xs font-bold">J</span>
              </div>
              <span className="text-gray-300 text-sm hidden md:block">João</span>
              <ChevronDown size={13} className="text-gray-500" />
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="text-gray-300 hover:text-white text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-gray-800 transition-all"
            >
              Entrar
            </Link>
            <Link
              to="/register"
              className="bg-primary text-white text-sm font-semibold px-4 py-1.5 rounded-lg hover:bg-green-600 transition-colors"
            >
              Registrar
            </Link>
          </>
        )}
      </div>
    </header>
  );
}

export default NavBar;
