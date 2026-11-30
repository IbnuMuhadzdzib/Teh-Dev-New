<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink, useRoute } from 'vue-router';

defineProps<{
  label: string;
}>();

const route = useRoute();
const isLandingPage = computed(() => route.name === 'landing-page');
</script>

<template>
  <a
    v-if="isLandingPage"
    href="#contact"
    class="inline-flex items-center justify-center bg-[#33B261] text-white px-6 md:px-7 py-2.5 rounded-full text-sm font-medium hover:bg-[#2A8C4B] transition-all whitespace-nowrap shadow-sm"
  >
    {{ label }}
  </a>
  <RouterLink
    v-else
    :to="{ path: '/landing-page', hash: '#contact' }"
    class="inline-flex items-center justify-center bg-[#33B261] text-white px-6 md:px-7 py-2.5 rounded-full text-sm font-medium hover:bg-[#2A8C4B] transition-all whitespace-nowrap shadow-sm"
  >
    {{ label }}
  </RouterLink>
</template>
