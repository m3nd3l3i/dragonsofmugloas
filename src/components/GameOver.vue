<template>
  <Card title="Game Over" class="game-card">
    <template #header-icon>
      <Skull :size="24" />
    </template>
    <div class="game-over-content">
      <div class="game-over-image-wrapper">
        <img 
          :src="dragonInBarnOnPaper"
          alt="Game Over" 
          class="game-over-image"
        />
      </div>
      
      <div class="game-over-info">
        <p class="game-over-text">Your dragon has fallen in battle!</p>
        <div class="game-over-stats">
          <p>Final Score: {{ score }}</p>
          <p>High Score: {{ highScore }}</p>
          <p>Gold Loss: {{gold}} coins!</p>
        </div>
        <Button
          @click="$emit('restart')"
          :disabled="loading"
          size="lg"
          class="restart-button"
        >
          <Play :size="24" class="icon-margin-right" />
          {{ loading ? 'Starting...' : 'Start New Game' }}
        </Button>
      </div>
    </div>
  </Card>
</template>

<script setup>
import { Skull, Play } from 'lucide-vue-next';
import Card from './Card.vue';
import Button from './Button.vue';
import dragonInBarnOnPaper from '../assets/dragonInBarnOnPaper.png'

defineProps({
  score: {
    type: Number,
    default: 0
  },
  highScore: {
    type: Number,
    default: 0
  },
  gold: {
    type: Number,
    default: 0
  },
  loading: {
    type: Boolean,
    default: false
  }
});

defineEmits(['restart']);
</script>
