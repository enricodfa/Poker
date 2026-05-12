import { useState } from 'react';

// TODO: Implementar hook de equity
// Importar equityService quando os métodos estiverem prontos

/**
 * Hook de calculadora de equity
 *
 * Retorna:
 * - calculate: Function    → executa o cálculo de equity
 * - result: Object|null    → resultado do último cálculo
 * - history: Object[]      → histórico de cálculos (localStorage)
 * - loading: boolean       → true enquanto calcula
 * - error: string|null     → erro do último cálculo
 */
export function useEquity() {
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // TODO: Implementar função calculate que chama equityService.calculateEquity

  return { result, history, loading, error };
}
