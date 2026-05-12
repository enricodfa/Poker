import { useState, useEffect } from 'react';

// TODO: Implementar hook de estatísticas
// Importar statsService quando os métodos estiverem prontos

/**
 * Hook de estatísticas agregadas
 *
 * Recebe sessions como parâmetro para que seja reativo às mudanças
 *
 * Retorna:
 * - stats: Object       → { totalProfit, totalSessions, winRate, hourlyRate, last7d, last30d }
 * - statsByType: Object → { Cash: {...}, MTT: {...}, SNG: {...} }
 * - loading: boolean    → true enquanto calcula
 * - error: string|null  → erro de cálculo
 *
 * @param {Object[]} sessions
 */
export function useStats(sessions = []) {
  const [stats, setStats] = useState({});
  const [statsByType, setStatsByType] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // TODO: useEffect para recalcular quando sessions mudar

  return { stats, statsByType, loading, error };
}
