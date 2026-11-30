<script setup lang="ts">
import { computed } from "vue";
import { useRoute, RouterLink } from "vue-router";
import { servicesData } from "@/data/servicesData";
import Navbar from "@/components/landing-page/navbar/Navbar.vue";
import Tools from "@/components/landing-page/tools/Tools.vue";
import { ArrowLeft } from "@lucide/vue";

const route = useRoute();

const service = computed(() => {
  const slug = route.params.slug as string;
  return servicesData[slug] || null;
});
</script>

<template>
  <div class="min-h-screen bg-white font-sf">
    <Navbar :solid="true" />

    <div v-if="service" class="pt-28 pb-20 max-w-6xl mx-auto px-6 md:px-12">
      <!-- Back button -->
      <div class="mb-6">
        <RouterLink
          to="/landing-page#services"
          class="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#33B261] transition-colors"
        >
          <ArrowLeft class="w-4 h-4" />
          <span>Kembali ke Layanan</span>
        </RouterLink>
      </div>

      <!-- Hero Section -->
      <div class="text-center my-10 flex flex-col items-center">
        <span class="text-xs font-mono uppercase tracking-widest text-[#33B261] mb-3 block">✦ DETAIL LAYANAN</span>
        <h1 class="text-3xl md:text-5xl font-bold text-slate-900 mb-5 leading-tight max-w-3xl">
          {{ service.title }}
        </h1>
        <p class="text-slate-500 max-w-2xl text-base md:text-lg leading-relaxed mb-8">
          {{ service.subtitle }}
        </p>
        <RouterLink
          to="/landing-page#contact"
          class="bg-[#33B261] hover:bg-[#2A8C4B] transition-all hover:-translate-y-0.5 text-white px-8 py-3.5 rounded-full font-semibold text-sm shadow-lg shadow-[#33B261]/25"
        >
          Konsultasi Sekarang →
        </RouterLink>
      </div>

      <!-- Section Benefit -->
      <div class="my-20">
        <div class="mb-8">
          <h2 class="text-2xl md:text-3xl font-bold mb-2 text-slate-900">
            {{ service.benefitTitle || "Benefit" }}
          </h2>
          <p class="text-slate-500 max-w-xl text-sm md:text-base leading-relaxed">
            {{ service.benefitSubtitle }}
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="(item, i) in service.benefits"
            :key="i"
            class="p-7 bg-white border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.04)] rounded-2xl hover:shadow-[0_4px_32px_rgba(0,0,0,0.08)] transition-shadow"
          >
            <span
              class="w-9 h-9 bg-[#33B261] text-white flex items-center justify-center rounded-lg font-bold text-sm mb-5"
            >
              {{ i + 1 }}
            </span>
            <h3 class="font-bold text-[17px] text-slate-800 mb-2.5 leading-snug">
              {{ item.title }}
            </h3>
            <p class="text-sm text-slate-500 leading-relaxed">
              {{ item.desc }}
            </p>
          </div>
        </div>
      </div>

      <!-- Section Tool & Tech -->
      <div class="bg-[#2BA757] text-white rounded-2xl flex flex-col px-6 md:px-10 pt-8 pb-2 shadow-sm">
        <div class="flex flex-col gap-3 mb-8">
          <h2 class="text-start font-bold font-sf text-2xl md:text-3xl text-white">
            {{ service.techTitle || "Tool & Tech Stack" }}
          </h2>
          <p class="text-white/90 max-w-3xl text-sm md:text-base leading-relaxed font-sf">
            {{ service.techSubtitle }}
          </p>
        </div>

        <Tools :tools="service.tools" />
      </div>
    </div>

    <!-- Jika Layanan Tidak Ditemukan -->
    <div v-else class="text-center py-36 px-6">
      <h2 class="text-2xl font-bold text-gray-800 mb-4">Layanan tidak ditemukan</h2>
      <RouterLink to="/landing-page#services" class="text-[#33B261] font-semibold hover:underline">
        ← Kembali ke Beranda
      </RouterLink>
    </div>
  </div>
</template>
