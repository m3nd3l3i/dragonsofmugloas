<template>
  <button
    :class="cn('button-base', variantClasses[variant], sizeClasses[size], className)"
    v-bind="$attrs"
  >
    <slot />
  </button>
</template>

<script setup>
import { cn } from '../lib/utils';

const props = defineProps({
  variant: {
    type: String,
    default: 'default'
  },
  size: {
    type: String,
    default: 'default'
  },
  className: {
    type: String,
    default: ''
  }
});

const variantClasses = {
  default: 'button-default',
  destructive: 'button-destructive',
  outline: 'button-outline',
  secondary: 'button-secondary',
  ghost: 'button-ghost',
  link: 'button-link',
};

const sizeClasses = {
  default: 'button-size-default',
  sm: 'button-size-sm',
  lg: 'button-size-lg',
  icon: 'button-size-icon',
};
</script>
