<template>
  <Card title="Current Player Progress" class="game-card">
    <div class="stats-grid">
      <div class="stat-card">
        <Heart :size="32" class="icon-lg icon-red" />
        <div class="stat-value">{{ gameState.lives }}</div>
        <div class="stat-label">Lives</div>
      </div>
      <div class="stat-card">
        <Coins :size="32" class="icon-lg icon-yellow" />
        <div class="stat-value">{{ gameState.gold }}</div>
        <div class="stat-label">Gold</div>
      </div>
      <div class="stat-card">
        <Trophy :size="32" class="icon-lg icon-purple" />
        <div class="stat-value">{{ gameState.score }}</div>
        <div class="stat-label">Score</div>
      </div>
      <div class="stat-card">
        <Sword :size="32" class="icon-lg icon-blue" />
        <div class="stat-value">{{ gameState.level }}</div>
        <div class="stat-label">Level</div>
      </div>
      <div class="stat-card">
        <RefreshCw :size="32" class="icon-lg icon-green" />
        <div class="stat-value">{{ gameState.turn }}</div>
        <div class="stat-label">Turn</div>
      </div>
      <div class="stat-card">
        <Trophy :size="32" class="icon-lg icon-yellow-dark" />
        <div class="stat-value">{{ gameState.highScore }}</div>
        <div class="stat-label">High Score</div>
      </div>
    </div>
  </Card>
</template>

<script setup>
import { Heart, Coins, Trophy, Sword, RefreshCw } from 'lucide-vue-next';
import Card from './Card.vue';

defineProps({
  gameState: {
    type: Object,
    required: true
  }
});
</script>

