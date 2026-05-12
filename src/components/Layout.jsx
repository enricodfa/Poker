import React from 'react';
import NavBar from './NavBar.jsx';

/**
 * Layout
 * Wrapper para páginas protegidas (requer login).
 *
 * Props:
 * - children: ReactNode — conteúdo da página
 */
function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <NavBar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Footer opcional */}
      <footer className="border-t border-gray-700 py-4 text-center text-sm text-gray-500">
        PokerLab &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
}

export default Layout;
