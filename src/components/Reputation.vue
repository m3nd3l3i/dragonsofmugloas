<template>
  <Card title="Reputation" className="game-card">
    <template #header-icon>
      <Eye :size="24" />
    </template>
    <template v-if="lastMessage" #header>
      <div :class="['card-last-message', lastAdStatus]">
        <MessageCircle :size="13" class="card-last-message-icon" />
        <span>{{ lastMessage }}</span>
      </div>
    </template>
    <div v-if="reputation" class="reputation-grid">
      <div class="stat-card">
        <div class="reputation-value reputation-blue">{{ round(reputation?.people, 2) }}</div>
        <div class="stat-label">People Reputation</div>
      </div>
      <div class="stat-card">
        <div class="reputation-value reputation-purple">{{ round(reputation?.state) }}</div>
        <div class="stat-label">State Reputation</div>
      </div>
      <div class="stat-card">
        <div class="reputation-value reputation-red">{{ round(reputation?.underworld) }}</div>
        <div class="stat-label">Underworld Reputation</div>
      </div>
    </div>
    <div v-else class="empty-state">
      No reputation data. Click "Reputation" to check your standing.
    </div>
  </Card>
</template>

<script setup>
import { onMounted } from 'vue';
import { Eye, MessageCircle } from 'lucide-vue-next';
import Card from './Card.vue';
import { useGame } from '../composables/useGame';
import { round } from '../lib/utils';

const {
  reputation,
  gameLastMessage: lastMessage,
  handleInvestigateReputation
} = useGame();

onMounted(() => {
  if (!reputation.value) {
    handleInvestigateReputation();
  }
});
</script>


