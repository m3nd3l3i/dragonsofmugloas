import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useShop } from '../useShop';
import * as shopApi from '../../api/shopApi';

vi.hoisted(() => {
  const localStorageMock = (() => {
    let store = {};
    return {
      getItem: vi.fn(key => store[key] || null),
      setItem: vi.fn((key, value) => { store[key] = value.toString(); }),
      removeItem: vi.fn(key => { delete store[key]; }),
      clear: vi.fn(() => { store = {}; }),
    };
  })();
  vi.stubGlobal('localStorage', localStorageMock);
});

vi.mock('../../api/shopApi');
const mockHandleLeaveGame = vi.fn();
vi.mock('../useGame', () => {
  const { ref } = require('vue');
  const gameState = ref({ gameId: 'game123', gold: 1000 });
  const activeView = ref('messages');
  return {
    useGame: () => ({
      gameState,
      activeView,
      handleLeaveGame: mockHandleLeaveGame
    })
  };
});

describe('useShop', () => {
  const {
    shopItems,
    shopLoading,
    shopError,
    shopLastMessage,
    handleGetShopItems,
    handlePurchaseItem
  } = useShop();

  beforeEach(() => {
    vi.clearAllMocks();
    shopItems.value = [];
    shopLoading.value = false;
    shopError.value = null;
    shopLastMessage.value = '';
  });

  it('fetches shop items and updates the view', async () => {
    const mockItems = [{ itemId: 'armor', name: 'Scale Armor', cost: 50 }];
    shopApi.getShopItems.mockResolvedValue(mockItems);

    await handleGetShopItems();

    expect(shopItems.value).toEqual(mockItems);
    expect(shopLoading.value).toBe(false);
  });

  it('handles item purchase success', async () => {
    const purchaseResult = {
      shoppingSuccess: true,
      gold: 950,
      lives: 3,
      level: 1,
      turn: 10
    };
    shopApi.purchaseItem.mockResolvedValue(purchaseResult);

    await handlePurchaseItem('armor');

    expect(shopLastMessage.value).toBe('Item purchased successfully!');
    expect(shopLoading.value).toBe(false);
  });

  it('handles purchase failure (e.g. not enough gold)', async () => {
    const purchaseResult = {
      shoppingSuccess: false,
      gold: 10,
      lives: 3,
      level: 0,
      turn: 11
    };
    shopApi.purchaseItem.mockResolvedValue(purchaseResult);

    await handlePurchaseItem('expensive_item');

    expect(shopLastMessage.value).toBe('Failed to purchase item. Not enough gold?');
  });

  it('handles API errors gracefully', async () => {
    shopApi.getShopItems.mockRejectedValue(new Error('Network error'));

    await expect(handleGetShopItems()).rejects.toThrow();

    expect(shopError.value).toContain('Failed to get shop items');
    expect(shopLoading.value).toBe(false);
  });

  it('triggers session reset on 404', async () => {
    shopApi.getShopItems.mockRejectedValue(new Error('Request failed with status 404'));

    await expect(handleGetShopItems()).rejects.toThrow();

    expect(mockHandleLeaveGame).toHaveBeenCalled();
    expect(shopError.value).toContain('session has ended');
  });
});
