import { request } from './apiClient';

/**
 * Starts new game
 */
export const startGame = () => request('/game/start', { method: 'POST' });

/**
 * Get reputation records
 */
export const investigateReputation = (gameId) =>
  request(`/${gameId}/investigate/reputation`, { method: 'POST' });

/**
 * Get ads... or messages
 */
export const getMessages = (gameId) => request(`/${gameId}/messages`);

/**
 * Try to complete the task
 */
export const solveMessage = (gameId, adId) =>
  request(`/${gameId}/solve/${adId}`, { method: 'POST' });
