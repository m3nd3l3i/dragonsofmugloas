<template>
  <div :class="cn('card-base', className)">
    <div v-if="$slots.header || title" :class="cn('card-header')">
      <h3 v-if="title" :class="cn('card-title')">
        <slot name="header-icon" />
        {{ title }}
      </h3>
      <div v-if="$slots.header" class="card-header-slot">
        <slot name="header" />
      </div>
    </div>
    <div :class="cn('card-content')">
      <slot />
    </div>
  </div>
</template>

<script setup>
import { cn } from '../lib/utils';

defineProps({
  className: {
    type: String,
    default: ''
  },
  title: {
    type: String,
    default: ''
  }
});
</script>
