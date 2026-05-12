import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import NavBar from './NavBar.jsx';
import Sidebar from './Sidebar.jsx';

/**
 * AppLayout
 * Layout principal do app com navbar fixa + sidebar lateral.
 *
 * isLoggedIn é controlado aqui como estado de demonstração visual.
 * Quando useAuth estiver implementado, substituir por:
 *   const { user } = useAuth();
 *   const isLoggedIn = !!user;
 */
function AppLayout() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#111827]">
      {/* Navbar fixa no topo */}
      <NavBar
        isLoggedIn={isLoggedIn}
        onToggleAuth={() => setIsLoggedIn(v => !v)}
        onMenuOpen={() => setMobileSidebarOpen(v => !v)}
      />

      {/* Overlay mobile */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-30 md:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* Sidebar lateral */}
      <Sidebar
        isLoggedIn={isLoggedIn}
        mobileOpen={mobileSidebarOpen}
        onClose={() => setMobileSidebarOpen(false)}
      />

      {/* Conteúdo principal */}
      <main className="md:ml-[280px] mt-16 min-h-[calc(100vh-64px)]">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
