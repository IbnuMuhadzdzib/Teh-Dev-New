<script setup lang="ts">
import { RouterLink } from 'vue-router';
import SimpleLogo from '@/assets/images/simple-tehdev.png';
</script>

<template>
  <RouterLink to="/landing-page" class="flex items-center gap-3 shrink-0">
    <img :src="SimpleLogo" alt="TehDev Logo" class="h-8 w-8 object-contain" />
    <span class="font-sf font-bold text-gray-900 tracking-tight whitespace-nowrap">TEH DEVELOPER</span>
  </RouterLink>
</template>
