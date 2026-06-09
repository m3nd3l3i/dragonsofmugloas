import { ref, watch } from 'vue';
import { getMessages, investigateReputation, solveMessage, startGame } from '../api/gameApi';
import { FAILED, GAME_STORAGE_KEY, SOLVED, VIEW_STORAGE_KEY, SESSION_ENDED, GAME_OVER } from '../constants/game';
import { isSessionDead } from '../lib/utils';

const getSavedState = () => {
  try {
    const saved = localStorage.getItem(GAME_STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch (e) {
    console.error('Failed to parse saved game state:', e);
    localStorage.removeItem(GAME_STORAGE_KEY);
    return null;
  }
};

const getSavedView = () => localStorage.getItem(VIEW_STORAGE_KEY) || null;
const gameState = ref(getSavedState());
const activeView = ref(getSavedView());
const messages = ref([]);
const reputation = ref(null);
const gameLoading = ref(false);
const gameError = ref(null);
const gameLastMessage = ref('');
const lastAdStatus = ref('');

watch(gameState, (newState) => {
  const isAlive = newState && newState.lives > 0 && newState.status !== GAME_OVER;
  if (isAlive) {
    localStorage.setItem(GAME_STORAGE_KEY, JSON.stringify(newState));
  } else {
    if (newState && (newState.lives === 0 || newState.status === GAME_OVER)) {
      lastAdStatus.value = FAILED;
    }
    localStorage.removeItem(GAME_STORAGE_KEY);
    localStorage.removeItem(VIEW_STORAGE_KEY);
  }
}, { deep: true });

watch(activeView, (newView) => {
  if (newView && gameState.value) {
    localStorage.setItem(VIEW_STORAGE_KEY, newView);
  } else {
    localStorage.removeItem(VIEW_STORAGE_KEY);
  }
});

export function useGame() {

  const executeAction = async (action, errorMessage) => {
    gameLoading.value = true;
    gameError.value = null;
    try {
      return await action();
    } catch (err) {
      if (isSessionDead(err) && gameState.value) {
        handleLeaveGame();
        gameError.value = SESSION_ENDED;
      } else {
        gameError.value = `${errorMessage}: ${err.message}`;
      }
      throw err;
    } finally {
      gameLoading.value = false;
    }
  };

  const handleStartGame = () => executeAction(async () => {
    lastAdStatus.value = '';
    gameState.value = await startGame();
    messages.value = [];
    reputation.value = null;
    gameLastMessage.value = 'A new legend begins...';

    await handleHearRumors();
  }, 'Failed to start game');

  const handleHearRumors = () => {
    if (!gameState.value?.gameId || !gameState.value?.lives) return;
    activeView.value = 'messages';
    return executeAction(async () => {
      const msgs = await getMessages(gameState.value.gameId);
      messages.value = msgs;
      gameLastMessage.value = `Spotted ${msgs.length} rumors on the community board.`;
    }, 'Failed to hear rumors');
  };

  const handleSolveMessage = (adId) => {
    if (!gameState.value?.gameId) return;

    return executeAction(async () => {
      const result = await solveMessage(gameState.value.gameId, adId);

      gameState.value = {
        ...gameState.value,
        lives: result.lives,
        gold: result.gold,
        score: result.score,
        highScore: result.highScore,
        turn: result.turn,
        status: result.status,
      };

      gameLastMessage.value = result.message;
      lastAdStatus.value = result.success ? SOLVED : FAILED;
      if (gameState?.value?.lives) {
        messages.value = await getMessages(gameState.value.gameId);
      }
    }, 'Failed to complete the task');
  };

  const handleInvestigateReputation = () => {
    if (!gameState.value?.gameId) return;
    activeView.value = 'reputation';
    return executeAction(async () => {
      const rep = await investigateReputation(gameState.value.gameId);
      reputation.value = rep;
      gameLastMessage.value = 'Consulting with the village elders...';
    }, 'Failed to investigate reputation');
  };

  const handleLeaveGame = () => {
    gameState.value = null;
    activeView.value = null;
    gameLastMessage.value = 'The dragon flies away for now.';
    lastAdStatus.value = '';
    gameError.value = null;
  };

  return {
    // State
    gameState,
    messages,
    reputation,
    gameLoading,
    gameError,
    gameLastMessage,
    lastAdStatus,
    activeView,

    // Actions
    handleStartGame,
    handleHearRumors,
    handleSolveMessage,
    handleInvestigateReputation,
    handleLeaveGame,
  };
}
