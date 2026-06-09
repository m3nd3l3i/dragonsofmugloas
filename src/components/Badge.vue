<template>
  <div :class="cn('badge-base', variantClasses[variant], className)">
    <slot />
  </div>
</template>

<script setup>
import { cn } from '../lib/utils';

const props = defineProps({
  variant: {
    type: String,
    default: 'default'
  },
  className: {
    type: String,
    default: ''
  }
});

const variantClasses = {
  default: 'badge-default',
  secondary: 'badge-secondary',
  destructive: 'badge-destructive',
  outline: 'badge-outline',
  success: 'badge-success',
  warning: 'badge-warning',
};
</script>
