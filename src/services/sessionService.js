import { supabase } from './supabaseClient.js';

// TODO: Implementar todos os métodos de sessões

/**
 * Adiciona uma nova sessão para o usuário
 * @param {{ date, type, buyin, result, duration, location, notes, opponents }} data
 * @returns {Promise<{ data, error }>}
 */
export async function addSession(data) {}

/**
 * Busca todas as sessões de um usuário
 * @param {string} userId
 * @returns {Promise<{ data: Session[], error }>}
 */
export async function getSessions(userId) {}

/**
 * Atualiza uma sessão existente
 * @param {string} id
 * @param {Object} data
 * @returns {Promise<{ data, error }>}
 */
export async function updateSession(id, data) {}

/**
 * Remove uma sessão pelo ID
 * @param {string} id
 * @returns {Promise<{ error }>}
 */
export async function deleteSession(id) {}

/**
 * Busca sessões filtradas por tipo de jogo
 * @param {string} type - 'Cash' | 'MTT' | 'SNG'
 * @param {string} userId
 * @returns {Promise<{ data: Session[], error }>}
 */
export async function getSessionsFilteredByType(type, userId) {}
