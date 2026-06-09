import { describe, it, expect, vi, beforeEach } from 'vitest';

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

import { useGame } from '../useGame';
import * as gameApi from '../../api/gameApi';

vi.mock('../../api/gameApi', () => ({
  startGame: vi.fn(),
  getMessages: vi.fn(),
  solveMessage: vi.fn(),
  investigateReputation: vi.fn(),
}));

describe('useGame', () => {
  let game;

  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();

    game = useGame();

    game.gameState.value = null;
    game.messages.value = [];
    game.reputation.value = null;
    game.gameLoading.value = false;
    game.gameError.value = null;
    game.activeView.value = null;
    game.gameLastMessage.value = '';
    game.lastAdStatus.value = '';
  });

  describe('Starting Game', () => {
    it('successfully starts a game and fetches initial rumors and clears lastAdStatus', async () => {
      game.lastAdStatus.value = 'failed'; // Pre-set to dirty state
      const mockGame = { gameId: '123', lives: 3 };
      const mockRumors = [{ adId: 'rumor1' }];

      gameApi.startGame.mockResolvedValue(mockGame);
      gameApi.getMessages.mockResolvedValue(mockRumors);

      await game.handleStartGame();

      expect(game.gameState.value).toEqual(mockGame);
      expect(game.messages.value).toEqual(mockRumors);
      expect(game.activeView.value).toBe('messages');
      expect(game.lastAdStatus.value).toBe('');
    });

    it('handles failure when starting a game', async () => {
      gameApi.startGame.mockRejectedValue(new Error('Connection failed'));

      await expect(game.handleStartGame()).rejects.toThrow('Connection failed');
      expect(game.gameError.value).toContain('Failed to start game');
      expect(game.gameLoading.value).toBe(false);
    });
  });

  describe('Mission Board (Rumors)', () => {
    it('fetches rumors and sets active view', async () => {
      game.gameState.value = { gameId: '123', lives: 3 };
      const mockRumors = [{ adId: 'rumor1' }];
      gameApi.getMessages.mockResolvedValue(mockRumors);

      await game.handleHearRumors();

      expect(game.messages.value).toEqual(mockRumors);
      expect(game.activeView.value).toBe('messages');
    });
  });

  describe('Solving Tasks', () => {
    it('updates state and refreshes rumors on success', async () => {
      game.gameState.value = { gameId: '123', lives: 3 };
      const mockResult = {
        success: true,
        lives: 3,
        gold: 50,
        score: 10,
        turn: 1,
        status: 'Playing',
        message: 'Task solved!'
      };
      const newRumors = [{ adId: 'rumor2' }];

      gameApi.solveMessage.mockResolvedValue(mockResult);
      gameApi.getMessages.mockResolvedValue(newRumors);

      await game.handleSolveMessage('rumor1');

      expect(game.gameState.value.gold).toBe(50);
      expect(game.messages.value).toEqual(newRumors);
    });

    it('shows error message on task failure', async () => {
      game.gameState.value = { gameId: '123', lives: 3 };
      gameApi.solveMessage.mockRejectedValue(new Error('Dragon felt lazy'));

      await expect(game.handleSolveMessage('rumor1')).rejects.toThrow('Dragon felt lazy');
      expect(game.gameError.value).toContain('Failed to complete the task');
    });
  });

  describe('Reputation', () => {
    it('fetches reputation and switches view', async () => {
      game.gameState.value = { gameId: '123', lives: 3 };
      const mockRep = { people: 1, state: 2 };
      gameApi.investigateReputation.mockResolvedValue(mockRep);

      await game.handleInvestigateReputation();

      expect(game.reputation.value).toEqual(mockRep);
      expect(game.activeView.value).toBe('reputation');
    });
  });

  describe('Error Handling', () => {
    it('automatically resets game state on 404 (session ended)', async () => {
      game.gameState.value = { gameId: '123', lives: 3 };
      game.activeView.value = 'messages';

      // Mock a 404 error
      gameApi.getMessages.mockRejectedValue(new Error('Request failed with status 404'));

      await expect(game.handleHearRumors()).rejects.toThrow();

      expect(game.gameState.value).toBeNull();
      expect(game.activeView.value).toBeNull();
      expect(game.gameError.value).toContain('session has ended');
    });
  });

  describe('Lifecycle', () => {
    it('clears all state on handleLeaveGame', () => {
      game.gameState.value = { gameId: '123' };
      game.activeView.value = 'messages';

      game.handleLeaveGame();

      expect(game.gameState.value).toBeNull();
      expect(game.activeView.value).toBeNull();
      expect(game.lastAdStatus.value).toBe('');
    });

    it('should NOT set lastAdStatus to FAILED when gameState is set to null', () => {
      game.lastAdStatus.value = '';
      game.gameState.value = null;
      expect(game.lastAdStatus.value).toBe('');
    });
  });
});
