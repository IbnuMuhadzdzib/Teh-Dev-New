<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import gsap from "gsap";

import { Store, Monitor, Zap, Tag, Wrench, Smartphone } from "@lucide/vue";

import Feature from "@/components/landing-page/feature/Feature.vue";
import FeatureIcon from "@/components/landing-page/feature/FeatureIcon.vue";
import FeatureLabel from "@/components/landing-page/feature/FeatureLabel.vue";
import AccordionGallery from "@/components/AccordionGallery/AccordionGallery.vue";

import Ibnu from "@/assets/images/teams/revisi/teams-ibnu-tehdev.webp";
import Gaza from "@/assets/images/teams/revisi/teams-fathya-tehdev.webp";
import Fatir from "@/assets/images/teams/revisi/teams-fatir-tehdev.webp";
import Farzan from "@/assets/images/teams/revisi/teams-farzan-tehdev.webp";
import Zahir from "@/assets/images/teams/revisi/teams-zahir-tehdev.webp";
import Afsar from "@/assets/images/teams/revisi/teams-afsar-tehdev.webp";
import Fairus from "@/assets/images/teams/revisi/teams-fairus-tehdev.webp";

// ── Features (marquee) ────────────────────────────────────────────────────────
const features = [
  { id: 1, label: "Solusi Untuk UMKM", bgColor: "bg-red-100 text-red-500", icon: Store },
  { id: 2, label: "Aplikasi Web Berkualitas", bgColor: "bg-amber-100 text-amber-500", icon: Monitor },
  { id: 3, label: "Website Responsif", bgColor: "bg-emerald-100 text-emerald-500", icon: Zap },
  { id: 4, label: "Digital Branding", bgColor: "bg-sky-100 text-sky-500", icon: Tag },
  { id: 5, label: "Maintenance & Support", bgColor: "bg-indigo-100 text-indigo-500", icon: Wrench },
  { id: 6, label: "UI UX Clean Design", bgColor: "bg-purple-100 text-purple-500", icon: Smartphone },
];

// ── Teams ─────────────────────────────────────────────────────────────────────
const teams = [
  {
    name: "Ibnu Alif",
    nickname: "Ibnu",
    role: "Fullstack Engineer",
    image: Ibnu,
    linkedin: "https://www.linkedin.com/in/ibnu-alif-muhadzdzib",
  },
  {
    name: "Afsar Fakhri Hermadi",
    nickname: "Afsar",
    role: "Graphic Designer",
    image: Afsar,
  },
  {
    name: "Gaza Fathya",
    nickname: "Gaza",
    role: "Fullstack Developer",
    image: Gaza,
    linkedin: "https://www.linkedin.com/in/gfakhdan",
  },
  {
    name: "Muhammad Zahir",
    nickname: "Zahir",
    role: "Fullstack Developer",
    image: Zahir,
    linkedin: "https://www.linkedin.com/in/muhammad-zahir-as-sajjad-a90443380/",
  },
  {
    name: "Abidal Farzan",
    nickname: "Farzan",
    role: "Fullstack Developer",
    image: Farzan,
    linkedin: "https://www.linkedin.com/in/abidalfarzanr/",
  },
  {
    name: "Ahmad Fatir",
    nickname: "Fatir",
    role: "Graphic Designer",
    image: Fatir,
    linkedin: "https://www.linkedin.com/in/ahmadfatirroziq/",
  },
  {
    name: "Masaid Fairus Trimarsongko",
    nickname: "Fairus",
    role: "Fullstack Engineer",
    image: Fairus,
  },
];

// ── Marquee ────────────────────────────────────────────────────────────────────
const trackRef = ref<HTMLElement | null>(null);
let marqueeTween: gsap.core.Tween | null = null;

onMounted(() => {
  if (trackRef.value) {
    marqueeTween = gsap.to(trackRef.value, {
      xPercent: -50,
      repeat: -1,
      duration: 25,
      ease: "none",
    });
  }
});

onUnmounted(() => {
  marqueeTween?.kill();
});

const pauseMarquee = () => {
  if (marqueeTween) gsap.to(marqueeTween, { timeScale: 0, duration: 0.8, ease: "power2.out" });
};
const resumeMarquee = () => {
  if (marqueeTween) gsap.to(marqueeTween, { timeScale: 1, duration: 0.8, ease: "power2.in" });
};
</script>

<template>
  <!-- ── About + Marquee ─────────────────────────────────────────────────────── -->
  <section id="about" class="flex min-h-[70vh] flex-col items-center gap-12 py-12 px-6">
    <div class="max-w-lg text-center">
      <h2 class="font-sf text-3xl md:text-4xl font-bold leading-tight text-gray-800">
        Buat Website yang Membantu <br /> Bisnis Anda Tumbuh
      </h2>
      <p class="font-sf mt-4 text-gray-500">
        Kami membantu bisnis Anda tumbuh melalui website, aplikasi, dan desain yang cantik, cepat, dan mudah digunakan.
      </p>
    </div>

    <div id="superiority" class="relative w-full overflow-hidden py-10">
      <div class="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 md:w-32 bg-linear-to-r from-white to-transparent" />
      <div class="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 md:w-32 bg-linear-to-l from-white to-transparent" />
      <div ref="trackRef" class="flex w-max" @mouseenter="pauseMarquee" @mouseleave="resumeMarquee">
        <div v-for="loop in 2" :key="loop" class="flex gap-6 pr-6">
          <Feature v-for="item in features" :key="`${loop}-${item.id}`">
            <FeatureIcon :bgColor="item.bgColor">
              <component :is="item.icon" class="h-6 w-6" stroke-width="2" />
            </FeatureIcon>
            <FeatureLabel>{{ item.label }}</FeatureLabel>
          </Feature>
        </div>
      </div>
    </div>
  </section>

  <!-- ── Tim Kami ───────────────────────────────────────────────────────────── -->
  <section class="py-20 px-6 md:px-16 max-w-6xl mx-auto">
    <div class="mb-12 text-center">
      <span class="text-xs font-mono uppercase tracking-widest text-[#33B261] mb-3 block">✦ TEAM</span>
      <h2 class="font-sf text-3xl md:text-4xl font-bold leading-tight text-gray-900">Tim Kami</h2>
      <p class="font-sf mt-3 text-gray-500 max-w-md mx-auto">
        Dari desain hingga pengembangan, kami bantu wujudkan website yang sesuai kebutuhan bisnis Anda.
      </p>
    </div>

    <AccordionGallery :items="teams" :height="480" :gap="14" />
  </section>
</template>
