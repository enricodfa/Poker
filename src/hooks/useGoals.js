import { useState, useEffect } from 'react';

// TODO: Implementar hook de metas
// Importar goalsService quando os métodos estiverem prontos

/**
 * Hook de metas do jogador
 *
 * Retorna:
 * - goals: Object[]        → lista de metas do usuário
 * - createGoal: Function   → cria nova meta
 * - updateGoal: Function   → atualiza meta existente
 * - progress: Object       → mapa goalId → { current, target, percentage }
 * - loading: boolean       → true enquanto carrega do Supabase
 * - error: string|null     → erro da última operação
 */
export function useGoals() {
  const [goals, setGoals] = useState([]);
  const [progress, setProgress] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // TODO: useEffect para buscar metas ao montar e calcular progresso

  return { goals, progress, loading, error };
}
