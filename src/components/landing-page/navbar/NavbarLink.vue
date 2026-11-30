<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink, useRoute } from 'vue-router';

const props = defineProps<{
  href: string;
  label: string;
}>();

const route = useRoute();
const isLandingPage = computed(() => route.name === 'landing-page');
</script>

<template>
  <a
    v-if="isLandingPage"
    :href="props.href"
    class="text-gray-600 font-sf hover:text-[#33B261] text-sm md:text-[15px] font-medium transition-colors whitespace-nowrap"
  >
    {{ props.label }}
  </a>
  <RouterLink
    v-else
    :to="{ path: '/landing-page', hash: props.href }"
    class="text-gray-600 font-sf hover:text-[#33B261] text-sm md:text-[15px] font-medium transition-colors whitespace-nowrap"
  >
    {{ props.label }}
  </RouterLink>
</template>
