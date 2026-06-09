import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getShopItems, purchaseItem } from '../shopApi';

global.fetch = vi.fn();

describe('shopApi', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('getShopItems calls the correct endpoint', async () => {
    const mockItems = [{ itemId: 'claw', name: 'Sharp Claw', cost: 100 }];
    fetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockItems),
    });

    const result = await getShopItems('game123');
    expect(fetch).toHaveBeenCalledWith(expect.stringContaining('/game123/shop'), expect.any(Object));
    expect(result).toEqual(mockItems);
  });

  it('purchaseItem calls the correct endpoint with POST', async () => {
    const mockResponse = { shoppingSuccess: true, gold: 50 };
    fetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    });

    const result = await purchaseItem('game123', 'claw');
    expect(fetch).toHaveBeenCalledWith(
      expect.stringContaining('/game123/shop/buy/claw'),
      expect.objectContaining({ method: 'POST' })
    );
    expect(result).toEqual(mockResponse);
  });

  describe('error handling', () => {
    it('throws error on 404/failure', async () => {
      fetch.mockResolvedValue({
        ok: false,
        status: 404,
        statusText: 'Not Found',
        text: () => Promise.resolve('No shop found'),
      });

      await expect(getShopItems('game123')).rejects.toThrow('No shop found');
    });
  });
});
