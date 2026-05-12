// TODO: Implementar cálculo de equity (Monte Carlo ou lookup table)
// Não depende do Supabase — cálculo ocorre no front-end
// Histórico pode ser salvo no localStorage (usuários sem login) ou no Supabase (logados)

/**
 * Calcula equity entre mãos usando simulação Monte Carlo
 * @param {string[]} heroCards - ex: ['Ah', 'Kd']
 * @param {string[][]} villainCards - ex: [['Jh', 'Jc']]
 * @param {string[]} board - cartas comunitárias conhecidas (pode ser vazio)
 * @returns {{ heroEquity: number, villainEquity: number[] }}
 */
export function calculateEquity(heroCards, villainCards, board) {}

/**
 * Recupera histórico de cálculos do localStorage
 * @returns {Object[]}
 */
export function getEquityHistory() {}

/**
 * Salva um cálculo de equity (localStorage para anônimos, Supabase para logados)
 * @param {Object} data - resultado do cálculo
 * @param {string|null} userId - null se anônimo
 * @returns {void}
 */
export function saveEquityCalculation(data, userId = null) {}
