<template>
  <Transition name="slide-fade">
    <div v-if="show" class="help-window">
      <div class="help-content">
        <div class="help-header">
          <HelpCircle :size="24" class="help-icon" />
          <h2>Game Help</h2>
          <button @click="$emit('close')" class="close-button">
            <X :size="20" />
          </button>
        </div>
        <div class="help-body">
          <p>Each task comes with a <strong>difficulty rating</strong> — read it carefully before you commit:</p>
          <ul class="help-list">
            <template v-for="(items, tier) in TASK_PROBABILITY" :key="tier">
              <li v-for="item in items" :key="item.label">
                <span :class="['difficulty', tier]">{{ item.label }}</span> — {{ item.description }}
              </li>
            </template>
          </ul>
          <p>Use these ratings to decide whether a task is worth the risk. More demanding jobs require a higher <strong>game level</strong> — you won't even be eligible to take them on until you've proven yourself.</p>
          <p>Level up by buying items from the <strong>Shop</strong> or by completing tasks. Every completed job rewards you with <strong>Gold</strong> — the currency of this world. Always check the payout before you sign on.</p>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { HelpCircle, X } from 'lucide-vue-next';
import { TASK_PROBABILITY } from '../constants/game.js';

defineProps({
  show: {
    type: Boolean,
    default: false
  }
});

defineEmits(['close']);
</script>
