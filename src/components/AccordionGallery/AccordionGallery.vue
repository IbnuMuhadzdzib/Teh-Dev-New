<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps({
  items: {
    type: Array as () => Array<{
      name: string;
      nickname?: string;
      role: string;
      image: string;
      linkedin?: string;
    }>,
    required: true,
  },
  height: {
    type: [Number, String],
    default: 520,
  },
  gap: {
    type: [Number, String],
    default: 14,
  },
});

const activeIndex = ref(0);
</script>

<template>
  <!-- Desktop: Interactive Accordion Gallery -->
  <div
    class="hidden md:flex w-full"
    :style="{ gap: `${gap}px`, height: typeof height === 'number' ? `${height}px` : height }"
  >
    <div
      v-for="(item, index) in items"
      :key="index"
      class="group relative overflow-hidden rounded-2xl cursor-pointer transition-[flex] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col bg-white border border-gray-200/80 shadow-sm"
      :class="activeIndex === index ? 'flex-[2.8_2.8_0%] shadow-lg border-[#33B261]/30' : 'flex-[1_1_0%]'"
      @mouseenter="activeIndex = index"
      @click="activeIndex = index"
    >
      <!-- Area Foto -->
      <div class="flex-1 w-full relative bg-gray-100 overflow-hidden">
        <img
          :src="item.image"
          :alt="item.name"
          class="absolute inset-0 w-full h-full object-cover object-[50%_20%] transition-all duration-700"
          :class="activeIndex === index ? 'grayscale-0 scale-100' : 'grayscale scale-[1.03]'"
          draggable="false"
        />
        <!-- Subtle top badge on active -->
        <div
          class="absolute top-3 left-3 rounded-full bg-white/90 backdrop-blur-sm px-3 py-1 text-[11px] font-medium text-[#33B261] shadow-sm transition-all duration-300"
          :class="activeIndex === index ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'"
        >
          {{ item.role }}
        </div>
      </div>

      <!-- Area Teks & Tombol LinkedIn -->
      <div class="h-20 w-full bg-white px-4 py-3.5 flex items-center justify-between gap-2 shrink-0 border-t border-gray-100">
        <div class="flex flex-col min-w-0 flex-1">
          <span
            class="font-sf font-semibold text-gray-900 leading-tight truncate transition-all duration-300"
            :class="activeIndex === index ? 'text-[16px]' : 'text-[13px] text-gray-500'"
          >
            {{ activeIndex === index ? item.name : (item.nickname || item.name.split(' ')[0]) }}
          </span>
          <span
            class="font-sf text-xs text-[#33B261] truncate mt-0.5 transition-opacity duration-300"
            :class="activeIndex === index ? 'opacity-100' : 'opacity-0'"
          >
            {{ item.role }}
          </span>
        </div>

        <a
          v-if="item.linkedin"
          v-show="activeIndex === index"
          :href="item.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          class="text-[#33B261] bg-[#DEFFEA]/60 hover:text-white hover:bg-[#33B261] transition-colors shrink-0 flex items-center justify-center p-2 rounded-lg"
          title="LinkedIn Profile"
          @click.stop
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
            class="w-4 h-4"
          >
            <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43c-1.14 0-2.06-.93-2.06-2.07 0-1.14.92-2.06 2.06-2.06 1.14 0 2.06.93 2.06 2.06 0 1.14-.92 2.07-2.06 2.07zM7.12 20.45H3.56V9h3.56v11.45z" />
          </svg>
        </a>
      </div>

      <!-- Efek Gelap untuk Card yang sedang tidak aktif -->
      <div
        class="absolute inset-0 bg-black/10 transition-opacity duration-500 pointer-events-none"
        :class="activeIndex === index ? 'opacity-0' : 'opacity-100'"
      />
    </div>
  </div>

  <!-- Mobile: Snap Scroll Cards -->
  <div class="flex md:hidden gap-4 overflow-x-auto pb-4 snap-x snap-mandatory">
    <div
      v-for="(item, index) in items"
      :key="index"
      class="snap-start shrink-0 w-64 rounded-2xl overflow-hidden bg-white border border-gray-200 shadow-sm flex flex-col"
    >
      <div class="h-64 w-full bg-gray-100 overflow-hidden">
        <img
          :src="item.image"
          :alt="item.name"
          class="w-full h-full object-cover object-top"
          draggable="false"
        />
      </div>
      <div class="p-4 flex items-center justify-between gap-2">
        <div class="min-w-0">
          <p class="font-sf font-semibold text-gray-900 text-sm truncate">{{ item.name }}</p>
          <p class="font-sf text-xs text-[#33B261] truncate">{{ item.role }}</p>
        </div>
        <a
          v-if="item.linkedin"
          :href="item.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          class="text-[#33B261] bg-[#DEFFEA]/60 hover:text-white hover:bg-[#33B261] transition-colors shrink-0 p-2 rounded-lg"
          title="LinkedIn Profile"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="currentColor"
            class="w-4 h-4"
          >
            <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43c-1.14 0-2.06-.93-2.06-2.07 0-1.14.92-2.06 2.06-2.06 1.14 0 2.06.93 2.06 2.06 0 1.14-.92 2.07-2.06 2.07zM7.12 20.45H3.56V9h3.56v11.45z" />
          </svg>
        </a>
      </div>
    </div>
  </div>
</template>
