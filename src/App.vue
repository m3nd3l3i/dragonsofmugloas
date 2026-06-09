<template>
  <div class="game-container">
    <div class="container-wrapper">
      <header class="header-center">
        <h1 class="game-title">
          <Sword :size="40" />
          Dragons of Mugloar
        </h1>
        <p class="game-subtitle">A game of strategy and chance</p>
      </header>

      <div v-if="error" class="alert-error">
        {{ error }}
      </div>


      <div v-if="!gameState" class="content-center">
        <Button
          @click="handleStartGame"
          :disabled="loading"
          size="lg"
          class="start-button"
        >
          <Play :size="24" class="icon-margin-right" />
          {{ loading ? 'Preparing the wings...' : 'Start New Adventure' }}
        </Button>
      </div>

      <div v-else class="vertical-spacing">
        <!-- Player Stats -->
        <PlayerProgress :game-state="gameState" />

        <!-- Navigation -->
        <Navigation
          :loading="loading"
          :active-view="activeView"
          :is-game-over="isGameOver"
          @get-messages="handleHearRumors"
          @get-shop-items="handleGetShopItems"
          @investigate-reputation="handleInvestigateReputation"
          @leave-game="handleLeaveGame"
          @toggle-help="isHelpVisible = !isHelpVisible"
        />

        <!-- Help Window -->
        <HelpWindow :show="isHelpVisible" @close="isHelpVisible = false" />

        <!-- Game Over Screen -->
        <GameOver
          v-if="isGameOver"
          :score="gameState?.score"
          :high-score="gameState?.highScore"
          :gold="gameState?.gold"
          :loading="loading"
          @restart="handleStartGame"
        />

        <!-- Views -->
        <Messages
          v-if="activeView === 'messages' && !isGameOver"
        />

        <Shop
          v-if="activeView === 'shop' && !isGameOver"
        />

        <Reputation
          v-if="activeView === 'reputation' && !isGameOver"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import {
  Sword,
  Play
} from 'lucide-vue-next';
import Button from './components/Button.vue';
import PlayerProgress from './components/PlayerProgress.vue';
import Navigation from './components/Navigation.vue';
import Messages from './components/Messages.vue';
import Shop from './components/Shop.vue';
import Reputation from './components/Reputation.vue';
import GameOver from './components/GameOver.vue';
import HelpWindow from './components/HelpWindow.vue';
import { useGame } from './composables/useGame';
import { useShop } from './composables/useShop';
import { computed, ref } from 'vue';

const isHelpVisible = ref(false);

const {
  gameState,
  gameLoading,
  gameError,
  activeView,
  handleStartGame,
  handleHearRumors,
  handleInvestigateReputation,
  handleLeaveGame
} = useGame();

const {
  shopLoading,
  shopError,
  handleGetShopItems,
} = useShop();

const loading = computed(() => gameLoading.value || shopLoading.value);
const error = computed(() => gameError.value || shopError.value);

const isGameOver = computed(() => {
  return gameState.value && (gameState.value.lives === 0 || gameState.value.status === 'Game Over');
});
</script>
