import { describe, it, expect, vi, beforeEach } from 'vitest';
import { startGame, getMessages, solveMessage, investigateReputation } from '../gameApi';

global.fetch = vi.fn();

describe('gameApi', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('startGame calls the correct endpoint', async () => {
    const mockResponse = { gameId: '123' };
    fetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    });

    const result = await startGame();
    expect(fetch).toHaveBeenCalledWith(expect.stringContaining('/game/start'), expect.any(Object));
    expect(result).toEqual(mockResponse);
  });

  it('getMessages calls the correct endpoint', async () => {
    const mockResponse = [{ adId: 'ad1' }];
    fetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    });

    const result = await getMessages('game123');
    expect(fetch).toHaveBeenCalledWith(expect.stringContaining('/game123/messages'), expect.any(Object));
    expect(result).toEqual(mockResponse);
  });

  it('solveMessage calls the correct endpoint', async () => {
    const mockResponse = { success: true };
    fetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    });

    const result = await solveMessage('game123', 'ad1');
    expect(fetch).toHaveBeenCalledWith(expect.stringContaining('/game123/solve/ad1'), expect.any(Object));
    expect(result).toEqual(mockResponse);
  });

  it('investigateReputation calls the correct endpoint', async () => {
    const mockResponse = { reputation: 5 };
    fetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    });

    const result = await investigateReputation('game123');
    expect(fetch).toHaveBeenCalledWith(expect.stringContaining('/game123/investigate/reputation'), expect.any(Object));
    expect(result).toEqual(mockResponse);
  });

  describe('error handling', () => {
    it('throws error data when API returns non-ok status', async () => {
      const errorResponse = { message: 'Not Found' };
      fetch.mockResolvedValue({
        ok: false,
        status: 404,
        statusText: 'Not Found',
        text: () => Promise.resolve(JSON.stringify(errorResponse)),
      });

      await expect(getMessages('game123')).rejects.toThrow('Not Found');
    });

    it('throws when network error occurs', async () => {
      fetch.mockRejectedValue(new Error('Network Failure'));

      await expect(startGame()).rejects.toThrow('Network Failure');
    });

    it('throws when response is not valid JSON', async () => {
      fetch.mockResolvedValue({
        ok: true,
        json: () => Promise.reject(new Error('Unexpected token')),
      });

      await expect(startGame()).rejects.toThrow('Unexpected token');
    });
  });
});
