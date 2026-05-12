import { supabase } from './supabaseClient.js';

// TODO: Implementar todos os métodos de metas

/**
 * Busca todas as metas de um usuário
 * @param {string} userId
 * @returns {Promise<{ data: Goal[], error }>}
 */
export async function getGoals(userId) {}

/**
 * Cria uma nova meta
 * @param {{ userId, title, description, target, unit }} data
 * @returns {Promise<{ data, error }>}
 */
export async function createGoal(data) {}

/**
 * Atualiza uma meta existente
 * @param {string} id
 * @param {Object} data
 * @returns {Promise<{ data, error }>}
 */
export async function updateGoal(id, data) {}

/**
 * Calcula progresso atual de uma meta com base nas sessões
 * @param {string} goalId
 * @param {Object[]} sessions
 * @returns {{ current: number, target: number, percentage: number }}
 */
export function getGoalProgress(goalId, sessions) {}
