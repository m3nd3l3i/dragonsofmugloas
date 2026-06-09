<template>
  <Card title="Shop" className="game-card">
    <template #header-icon>
      <ShoppingBag :size="24" />
    </template>
    <template v-if="lastMessage" #header>
      <div class="card-last-message">
        <MessageCircle :size="13" class="card-last-message-icon" />
        <span>{{ lastMessage }}</span>
      </div>
    </template>
    <div v-if="shopItems.length > 0" class="cards-grid">
      <Card v-for="item in shopItems" :key="item.id" className="item-card">
        <h3 class="item-name">{{ item.name }}</h3>
        <div class="item-badge-container">
          <Badge variant="success">
            <Coins :size="12" class="icon-margin-right-sm" />
            {{ item.cost }} Gold
          </Badge>
        </div>
        <Button
          @click="handlePurchaseItem(item.id)"
          :disabled="shopLoading || playerGold < item.cost"
          class="full-width"
          size="sm"
          :variant="playerGold < item.cost ? 'secondary' : 'default'"
        >
          {{ playerGold < item.cost ? 'Not Enough Gold' : 'Purchase' }}
        </Button>
      </Card>
    </div>
    <div v-else class="empty-state">
      No items available. Click "Visit Shop" to fetch items.
    </div>
  </Card>
</template>

<script setup>
import { computed, onMounted } from 'vue';
import { ShoppingBag, Coins, MessageCircle } from 'lucide-vue-next';
import Card from './Card.vue';
import Badge from './Badge.vue';
import Button from './Button.vue';
import { useGame } from '../composables/useGame';
import { useShop } from '../composables/useShop';

const { gameState } = useGame();
const {
  shopItems,
  shopLoading,
  shopLastMessage: lastMessage,
  handleGetShopItems,
  handlePurchaseItem,
} = useShop();

const playerGold = computed(() => gameState.value?.gold || 0);

onMounted(() => {
  if (shopItems.value.length === 0) {
    handleGetShopItems();
  }
});
</script>


