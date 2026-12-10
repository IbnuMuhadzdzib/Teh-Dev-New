<script setup lang="ts">
import { onMounted } from 'vue';
import { animate, stagger, eases } from 'animejs';
import { ArrowRight, Monitor, Layers, Palette, Video } from '@lucide/vue';

const pillars = [
  {
    icon: Monitor,
    title: 'Web Development',
    desc: 'Landing page, sistem internal & web app',
    color: 'bg-emerald-50 text-[#33B261]',
  },
  {
    icon: Layers,
    title: 'Desain UI/UX',
    desc: 'Web app, mobile app & game interface',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: Palette,
    title: 'Graphic Design',
    desc: 'Poster, banner & konten media sosial',
    color: 'bg-sky-50 text-sky-600',
  },
  {
    icon: Video,
    title: 'Video Editing',
    desc: 'Video promosi, reels & company profile',
    color: 'bg-purple-50 text-purple-600',
  },
];

onMounted(() => {
  animate('.hero-fade', {
    y: [24, 0],
    opacity: [0, 1],
    delay: stagger(90, { start: 100 }),
    duration: 700,
    ease: eases.outExpo,
  });

  animate('.hero-pillar', {
    y: [20, 0],
    opacity: [0, 1],
    delay: stagger(70, { start: 420 }),
    duration: 650,
    ease: eases.outExpo,
  });
});
</script>

<template>
  <section
    id="home"
    class="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-white px-6 pt-32 pb-20 text-center"
  >
    <!-- Subtle grid background -->
    <div
      class="pointer-events-none absolute inset-0 z-0 opacity-60"
      style="background-image: linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px); background-size: 48px 48px;"
    />

    <!-- Soft ambient glow -->
    <div
      class="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[540px] w-[540px] rounded-full blur-[120px] z-0"
      style="background: radial-gradient(circle, rgba(51,178,97,0.10) 0%, transparent 70%);"
    />

    <!-- Main centered content -->
    <div class="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
      <!-- Badge -->
      <div class="hero-fade inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/70 px-4 py-1.5 text-xs font-medium text-[#2A8C4B] opacity-0">
        <span class="h-2 w-2 rounded-full bg-[#33B261] animate-pulse" />
        <span>Digital Agency • Web, UI/UX &amp; Creative</span>
      </div>

      <!-- Headline -->
      <h1 class="hero-fade font-sf mt-7 text-4xl font-bold leading-[1.15] tracking-tight text-gray-900 sm:text-5xl md:text-6xl opacity-0">
        Website Bisnis<br />
        <span class="text-[#33B261]">Sesimpel</span> Menikmati Teh
      </h1>

      <!-- Subtitle -->
      <p class="hero-fade font-sf mt-5 max-w-xl text-base leading-relaxed text-gray-500 md:text-lg opacity-0">
        Website profesional, desain UI/UX, hingga aset kreatif untuk bisnis Anda.
        Mudah, cepat, dan tanpa proses yang rumit.
      </p>

      <!-- CTA Buttons -->
      <div class="hero-fade mt-8 flex flex-wrap items-center justify-center gap-3.5 opacity-0">
        <a
          href="#services"
          class="inline-flex items-center gap-2 rounded-full bg-[#33B261] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#33B261]/25 transition-all hover:bg-[#2A8C4B] hover:-translate-y-0.5"
        >
          <span>Layanan Kami</span>
          <ArrowRight class="h-4 w-4" />
        </a>
        <a
          href="#projects"
          class="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-7 py-3.5 text-sm font-semibold text-gray-700 shadow-sm transition-all hover:border-gray-300 hover:bg-gray-50 hover:-translate-y-0.5"
        >
          Lihat Project
        </a>
      </div>

      <!-- 4 Core Pillars strip -->
      <div class="mt-14 grid w-full max-w-3xl grid-cols-2 gap-3.5 sm:grid-cols-4">
        <a
          v-for="item in pillars"
          :key="item.title"
          href="#services"
          class="hero-pillar group flex flex-col items-center rounded-2xl border border-gray-100 bg-white/80 p-4 text-center shadow-[0_1px_8px_rgba(0,0,0,0.02)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#33B261]/30 hover:shadow-[0_4px_16px_rgba(0,0,0,0.03)] opacity-0"
        >
          <div class="mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110" :class="item.color">
            <component :is="item.icon" class="h-5 w-5" />
          </div>
          <h3 class="font-sf text-sm font-semibold text-gray-800">{{ item.title }}</h3>
          <p class="mt-1 text-xs leading-snug text-gray-400">{{ item.desc }}</p>
        </a>
      </div>
    </div>
  </section>
</template>
