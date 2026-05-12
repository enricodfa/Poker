import { useState, useEffect } from 'react';

// TODO: Implementar hook de autenticação
// Importar authService quando os métodos estiverem prontos

/**
 * Hook de autenticação
 *
 * Retorna:
 * - user: Object|null        → usuário autenticado ou null
 * - login: Function          → faz login com email/senha
 * - register: Function       → cria conta nova
 * - logout: Function         → encerra sessão
 * - loading: boolean         → true enquanto verifica sessão inicial
 * - error: string|null       → mensagem de erro da última operação
 */
export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // TODO: useEffect para escutar mudanças de sessão do Supabase Auth

  return { user, loading, error };
}
