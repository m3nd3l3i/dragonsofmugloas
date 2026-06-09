<template>
  <Card title="Tasks" className="game-card">
    <template #header-icon>
      <Scroll :size="24" />
    </template>
    <template v-if="lastMessage" #header>
      <div :class="['card-last-message', lastAdStatus]">
        <MessageCircle :size="13" class="card-last-message-icon" />
        <span>{{ lastMessage }}</span>
      </div>
    </template>
    <div v-if="messages.length > 0" class="cards-grid">
      <Card v-for="msg in messages" :key="msg.adId" className="item-card">
        <div class="card-content-wrapper">
          <p class="message-text">{{ msg.message }}</p>
          <div class="card-stats-stack">
            <Badge variant="success">
              <Coins :size="12" class="icon-margin-right-sm" />
              Reward: {{ msg.reward }} Gold
            </Badge>
            <Badge variant="warning">
              Expires: {{ msg.expiresIn }} turns
            </Badge>
            <Badge variant="" :class="['difficulty', probabilityTier(msg.probability)]">
              {{ msg.probability }}
            </Badge>
          </div>
        </div>
        <Button
          @click="handleSolveMessage(msg.adId)"
          :disabled="gameLoading"
          class="full-width"
          size="sm"
        >
          Solve Task
        </Button>
      </Card>
    </div>
    <div v-else class="empty-state">
      The board is currently empty. Listen for new rumors to find tasks.
    </div>
  </Card>
</template>

<script setup>
import { onMounted } from 'vue';
import { Scroll, Coins, MessageCircle } from 'lucide-vue-next';
import { TASK_PROBABILITY } from '../constants/game.js';
import Card from './Card.vue';
import Badge from './Badge.vue';
import Button from './Button.vue';
import { useGame } from '../composables/useGame';

const {
  messages,
  gameLoading,
  gameLastMessage: lastMessage,
  lastAdStatus,
  handleHearRumors,
  handleSolveMessage
} = useGame();

onMounted(() => {
  if (messages.value.length === 0) {
    handleHearRumors();
  }
});

const tierByLabel = Object.fromEntries(
  Object.entries(TASK_PROBABILITY).flatMap(([tier, items]) =>
    items.map(item => [item.label.toLowerCase().trim(), tier])
  )
);

function probabilityTier(label) {
  if (!label) return 'medium';
  const searchKey = label.toLowerCase().trim();
  return tierByLabel[searchKey] ?? 'medium';
}
</script>

