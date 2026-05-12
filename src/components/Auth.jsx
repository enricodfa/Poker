import React from 'react';
import { Navigate } from 'react-router-dom';

/**
 * Auth
 * Guard de rota protegida.
 *
 * Props:
 * - children: ReactNode — componente a proteger
 *
 * Comportamento:
 * - Se user estiver logado → renderiza children
 * - Se não estiver         → redireciona para /login
 * - Durante loading        → mostra tela de carregamento
 */
function Auth({ children }) {
  // TODO: const { user, loading } = useAuth();
  const user = null;   // placeholder — remover quando useAuth estiver pronto
  const loading = false;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-gray-400 text-sm">Verificando sessão...</p>
      </div>
    );
  }

  if (!user) {
    // TODO: Descomentar quando useAuth estiver implementado
    // return <Navigate to="/login" replace />;
  }

  return children;
}

export default Auth;
