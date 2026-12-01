<script setup lang="ts">
import { RouterLink } from 'vue-router';
import { ArrowLeft } from '@lucide/vue';

withDefaults(
  defineProps<{
    to: string;
    label?: string;
    variant?: 'light' | 'dark';
  }>(),
  {
    label: 'Kembali',
    variant: 'light',
  },
);
</script>

<template>
  <RouterLink
    :to="to"
    class="inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-full border transition-all duration-200"
    :class="
      variant === 'dark'
        ? 'text-white/90 hover:text-white bg-white/10 hover:bg-white/20 backdrop-blur-md border-white/20'
        : 'text-gray-600 hover:text-[#33B261] bg-gray-50 hover:bg-[#33B261]/10 border-gray-200 hover:border-[#33B261]/40'
    "
  >
    <ArrowLeft class="w-4 h-4" />
    <span>{{ label }}</span>
  </RouterLink>
</template>
