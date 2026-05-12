import { useState, useEffect } from 'react';

// TODO: Implementar hook de sessões
// Importar sessionService quando os métodos estiverem prontos

/**
 * Hook de sessões de poker
 *
 * Retorna:
 * - sessions: Object[]         → lista de sessões do usuário
 * - addSession: Function       → adiciona nova sessão
 * - updateSession: Function    → edita sessão existente
 * - deleteSession: Function    → remove sessão por ID
 * - loading: boolean           → true enquanto carrega do Supabase
 * - error: string|null         → erro da última operação
 */
export function useSessions() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // TODO: useEffect para buscar sessões do Supabase ao montar

  return { sessions, loading, error };
}
