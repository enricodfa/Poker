import { supabase } from './supabaseClient.js';

// TODO: Implementar todos os métodos de autenticação

/**
 * Faz login com e-mail e senha
 * @param {string} email
 * @param {string} password
 * @returns {Promise<{ user, error }>}
 */
export async function login(email, password) {}

/**
 * Cria nova conta com e-mail e senha
 * @param {string} email
 * @param {string} password
 * @returns {Promise<{ user, error }>}
 */
export async function register(email, password) {}

/**
 * Encerra a sessão do usuário atual
 * @returns {Promise<{ error }>}
 */
export async function logout() {}

/**
 * Retorna o usuário autenticado no momento (ou null)
 * @returns {Promise<User|null>}
 */
export async function getCurrentUser() {}
