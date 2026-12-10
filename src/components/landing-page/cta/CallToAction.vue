<script setup lang="ts">
import CTA from '@/assets/images/sample/sample-3.png';
</script>

<template>
  <section class="py-16 px-6 md:px-16 max-w-6xl mx-auto">
    <div class="flex flex-col md:flex-row items-center justify-between gap-10 font-sf bg-white rounded-2xl border border-gray-200 p-8 md:p-14 shadow-sm">
      <div class="flex flex-col space-y-6 max-w-lg">
        <div>
          <span class="text-xs font-mono uppercase tracking-widest text-[#33B261] mb-2 block">✦ MARI BERKOLABORASI</span>
          <h2 class="font-bold text-2xl md:text-3xl text-gray-900 leading-tight">
            Ingin Mulai Project Dengan Kami?
          </h2>
          <p class="text-sm md:text-base text-gray-500 mt-3 leading-relaxed">
            Dari website, aplikasi mobile, hingga desain visual dan video promosi, kami siap membantu mewujudkan kebutuhan digital bisnis Anda.
          </p>
        </div>

        <div>
          <a
            href="#contact"
            class="inline-flex items-center gap-2 bg-[#33B261] hover:bg-[#2A8C4B] transition-all hover:-translate-y-0.5 py-3 px-7 text-sm font-semibold text-white rounded-full shadow-md shadow-[#33B261]/25"
          >
            Mulai Konsultasi →
          </a>
        </div>
      </div>

      <div class="shrink-0">
        <img :src="CTA" alt="CTA Image" class="w-full max-w-sm md:max-w-md rounded-2xl object-contain" />
      </div>
    </div>
  </section>
</template>
