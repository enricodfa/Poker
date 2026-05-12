// TODO: Implementar todas as funções de cálculo de estatísticas
// Este service opera sobre arrays locais de sessões (sem chamadas ao Supabase)

/**
 * Calcula o conjunto completo de estatísticas a partir das sessões
 * @param {Object[]} sessions
 * @returns {{ totalProfit, totalSessions, winRate, hourlyRate, last7d, last30d }}
 */
export function calculateStats(sessions) {}

/**
 * Calcula win rate (% de sessões com lucro positivo)
 * @param {Object[]} sessions
 * @returns {number} - ex: 0.62 (62%)
 */
export function calculateWinRate(sessions) {}

/**
 * Soma o lucro total de todas as sessões
 * @param {Object[]} sessions
 * @returns {number}
 */
export function calculateTotalProfit(sessions) {}

/**
 * Calcula lucro por hora (lucro total / horas totais)
 * @param {Object[]} sessions
 * @returns {number}
 */
export function calculateHourlyRate(sessions) {}

/**
 * Agrupa estatísticas por tipo de jogo
 * @param {Object[]} sessions
 * @param {'Cash'|'MTT'|'SNG'} type
 * @returns {Object}
 */
export function getStatsByType(sessions, type) {}
