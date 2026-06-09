import { ref } from 'vue';
import { getShopItems, purchaseItem } from '../api/shopApi';
import { useGame } from './useGame';
import { isSessionDead } from '../lib/utils';
import { SESSION_ENDED } from '../constants/game';

const shopItems = ref([]);
const shopLoading = ref(false);
const shopError = ref(null);
const shopLastMessage = ref('');

export function useShop() {
    const { gameState, handleLeaveGame } = useGame();

    const executeShopAction = async (action, errorMessage) => {
        shopLoading.value = true;
        shopError.value = null;
        try {
            return await action();
        } catch (err) {
            if (isSessionDead(err)) {
                handleLeaveGame();
                shopError.value = SESSION_ENDED;
            } else {
                shopError.value = `${errorMessage}: ${err.message}`;
            }
            throw err;
        } finally {
            shopLoading.value = false;
        }
    };

    const handleGetShopItems = () => {
        if (!gameState.value?.gameId) return;
        const { activeView } = useGame();
        activeView.value = 'shop';

        return executeShopAction(async () => {
            const items = await getShopItems(gameState.value.gameId);
            shopItems.value = items;
            shopLastMessage.value = `Found ${items.length} magic items on the market.`;
        }, 'Failed to get shop items');
    };

    const handlePurchaseItem = (itemId) => {
        if (!gameState.value?.gameId) return;

        return executeShopAction(async () => {
            const result = await purchaseItem(gameState.value.gameId, itemId);
            gameState.value = {
                ...gameState.value,
                gold: result.gold,
                lives: result.lives,
                level: result.level,
                turn: result.turn,
            };
            shopLastMessage.value = result.shoppingSuccess
                ? 'Item purchased successfully!'
                : 'Failed to purchase item. Not enough gold?';
        }, 'Failed to purchase item');
    };

    return {
        shopItems,
        shopLoading,
        shopError,
        shopLastMessage,
        handleGetShopItems,
        handlePurchaseItem,
    }
}
