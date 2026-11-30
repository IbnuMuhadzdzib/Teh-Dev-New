<script setup lang="ts">
import type { ToolItem } from '@/data/servicesData';
import { CheckCircle2 } from '@lucide/vue';

defineProps<{
  tools: ToolItem[];
}>();
</script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-8">
    <div
      v-for="(tool, index) in tools"
      :key="index"
      class="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 flex items-start gap-3.5"
    >
      <div class="shrink-0 bg-[#DEFFEA] text-[#33B261] p-2.5 rounded-lg flex items-center justify-center mt-0.5">
        <CheckCircle2 class="w-5 h-5" />
      </div>

      <div class="flex flex-col min-w-0">
        <h3 class="text-gray-900 font-bold text-base leading-tight">
          {{ tool.name }}
        </h3>
        <p class="text-gray-500 text-sm mt-1.5 leading-relaxed">
          {{ tool.desc }}
        </p>
      </div>
    </div>
  </div>
</template>
