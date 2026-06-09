import { request } from './apiClient';

/**
 * Get items available in the shop
 */
export const getShopItems = (gameId) => request(`/${gameId}/shop`);

/**
 * Purchase an item from the shop
 */
export const purchaseItem = (gameId, itemId) => 
  request(`/${gameId}/shop/buy/${itemId}`, { method: 'POST' });