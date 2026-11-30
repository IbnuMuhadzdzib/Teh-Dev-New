<script setup lang="ts">
import Service from '@/components/landing-page/service/Service.vue';
import { Store, Monitor, Video, Palette } from '@lucide/vue';

const services = [
  {
    id: 1,
    slug: 'pengembangan-website',
    title: 'Pengembangan Website',
    description: 'Bangun website bisnis, landing page, hingga sistem web kustom yang cepat, aman, dan responsif di semua perangkat.',
    icon: Store,
    bgColor: 'bg-red-100 text-red-500',
  },
  {
    id: 2,
    slug: 'ui-ux-desain',
    title: 'UI/UX Desain',
    description: 'Desain antarmuka web app, mobile app, dan game yang modern serta intuitif untuk pengalaman pengguna terbaik.',
    icon: Monitor,
    bgColor: 'bg-amber-100 text-amber-500',
  },
  {
    id: 3,
    slug: 'video-editing',
    title: 'Video Editing',
    description: 'Layanan editing video promosi, reels, motion graphics, dan company profile untuk meningkatkan daya tarik brand.',
    icon: Video,
    bgColor: 'bg-emerald-100 text-emerald-500',
  },
  {
    id: 4,
    slug: 'graphic-desain',
    title: 'Graphic Desain',
    description: 'Solusi visual kreatif mulai dari desain feed/story media sosial, poster, banner, hingga kebutuhan branding bisnis.',
    icon: Palette,
    bgColor: 'bg-sky-100 text-sky-500',
  },
];
</script>

<template>
  <section id="services" class="py-20 px-6 md:px-16 max-w-6xl mx-auto">
    <div class="text-center mb-12">
      <span class="text-xs font-mono uppercase tracking-widest text-[#33B261] mb-3 block">✦ LAYANAN</span>
      <h2 class="font-sf text-3xl md:text-4xl font-bold text-gray-900">
        Layanan Digital Kami Untuk Bisnis Anda
      </h2>
      <p class="font-sf text-gray-500 mt-3 max-w-lg mx-auto text-sm md:text-base">
        Pilih layanan yang paling sesuai dengan tahap dan kebutuhan pertumbuhan bisnis Anda.
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Service
        v-for="item in services"
        :key="item.id"
        :title="item.title"
        :description="item.description"
        :icon="item.icon"
        :bgColor="item.bgColor"
        :slug="item.slug"
      />
    </div>
  </section>
</template>
