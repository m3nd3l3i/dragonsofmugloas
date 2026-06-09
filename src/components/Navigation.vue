<template>
  <div class="button-container">
    <Button
      @click="$emit('get-messages')"
      :disabled="loading || isGameOver"
      :variant="activeView === MESSAGES ? DEFAULT : SECONDARY"
      class="button-gap"
    >
      <Scroll :size="20" />
      Tasks
    </Button>
    <Button
      @click="$emit('get-shop-items')"
      :disabled="loading || isGameOver"
      :variant="activeView === SHOP ? DEFAULT : SECONDARY"
      class="button-gap"
    >
      <ShoppingBag :size="20" />
      Shop
    </Button>
    <Button
      @click="$emit('investigate-reputation')"
      :disabled="loading || isGameOver"
      :variant="activeView === REPUTATION ? DEFAULT : SECONDARY"
      class="button-gap"
    >
      <Eye :size="20" />
      Reputation
    </Button>
    <Button
      @click="$emit('leave-game')"
      :disabled="loading || isGameOver"
      variant="destructive"
      class="button-gap"
    >
      <LogOut :size="20" />
      Leave
    </Button>
    <Button
      @click="$emit('toggle-help')"
      :variant="activeView === HELP ? DEFAULT : SECONDARY"
      class="button-gap"
    >
      <HelpCircle :size="20" />
      Help
    </Button>
  </div>
</template>

<script setup>
import { Scroll, ShoppingBag, Eye, LogOut, HelpCircle } from 'lucide-vue-next';
import Button from './Button.vue';
import { DEFAULT, MESSAGES, SECONDARY, SHOP, REPUTATION, HELP } from "../constants/game.js";

defineProps({
  loading: {
    type: Boolean,
    default: false
  },
  activeView: {
    type: String,
    default: null
  },
  isGameOver: {
    type: Boolean,
    default: false
  }
});

defineEmits(['get-messages', 'get-shop-items', 'investigate-reputation', 'leave-game', 'toggle-help']);
</script>

