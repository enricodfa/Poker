import React from 'react';
import { Link } from 'react-router-dom';

/**
 * NotFoundPage
 * Página 404 para rotas não encontradas.
 */
function NotFoundPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="text-center">
        <p className="text-primary text-6xl font-bold mb-4">404</p>
        <h1 className="text-white text-2xl font-semibold mb-2">Página não encontrada</h1>
        <p className="text-gray-400 mb-8">
          A página que você procura não existe ou foi removida.
        </p>
        <Link
          to="/"
          className="bg-primary text-white px-6 py-2.5 rounded-lg font-medium hover:bg-green-600 transition-colors"
        >
          Voltar para o início
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
