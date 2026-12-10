<script setup lang="ts">
import { computed } from "vue";
import { useRoute, RouterLink } from "vue-router";
import { servicesData } from "@/data/servicesData";
import { projectsList, type ProjectCategory } from "@/data/projectsData";
import Navbar from "@/components/landing-page/navbar/Navbar.vue";
import Tools from "@/components/landing-page/tools/Tools.vue";
import BackButton from "@/components/landing-page/BackButton.vue";
import { ArrowUpRight } from "@lucide/vue";

const route = useRoute();

const service = computed(() => {
  const slug = route.params.slug as string;
  return servicesData[slug] || null;
});

// Mapping slug layanan -> kategori project yang relevan
const categoryMap: Record<string, ProjectCategory[]> = {
  "pengembangan-website": ["Web Development", "Mobile Development"],
  "ui-ux-desain": ["Desain UI/UX"],
  "video-editing": ["Video Editing"],
  "graphic-desain": ["Graphic Design"],
};

const relevantProjects = computed(() => {
  if (!service.value) return [];
  const categories = categoryMap[service.value.slug] ?? [];
  return projectsList.filter((p) => categories.includes(p.category));
});

// Rotasi kartu bergaya Pallet Ross / Astro clothesline
const cardTilts = ["-rotate-3", "rotate-2", "-rotate-2", "rotate-3", "-rotate-1", "rotate-2"];
function getTilt(index: number) {
  return cardTilts[index % cardTilts.length];
}
</script>

<template>
  <div class="min-h-screen bg-white font-sf">
    <Navbar :solid="true" />

    <div v-if="service" class="pt-32 pb-28 max-w-6xl mx-auto px-6 md:px-12">
      <!-- Back button -->
      <div class="mb-10">
        <BackButton to="/landing-page#services" label="Kembali ke Layanan" variant="light" />
      </div>

      <!-- ── Hero Section ─────────────────────────────────────────────────── -->
      <div class="text-center pt-6 pb-24 flex flex-col items-center">
        <span class="text-xs font-mono uppercase tracking-widest text-[#33B261] mb-4 block">
          ✦ DETAIL LAYANAN
        </span>
        <h1 class="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight max-w-3xl">
          {{ service.title }}
        </h1>
        <p class="text-slate-500 max-w-2xl text-base md:text-lg leading-relaxed mb-10">
          {{ service.subtitle }}
        </p>
        <RouterLink
          to="/landing-page#contact"
          class="bg-[#33B261] hover:bg-[#2A8C4B] transition-all hover:-translate-y-0.5 text-white px-8 py-3.5 rounded-full font-semibold text-sm shadow-lg shadow-[#33B261]/25"
        >
          Konsultasi Sekarang →
        </RouterLink>
      </div>

      <!-- ── Section Benefit ──────────────────────────────────────────────── -->
      <div class="py-20 border-t border-gray-100">
        <div class="mb-10">
          <h2 class="text-2xl md:text-3xl font-bold mb-3 text-slate-900">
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
            class="p-7 bg-white border border-gray-100 shadow-[0_1px_8px_rgba(0,0,0,0.02)] rounded-2xl hover:shadow-[0_4px_16px_rgba(0,0,0,0.03)] transition-shadow"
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

      <!-- ── Section Tool & Tech ──────────────────────────────────────────── -->
      <div class="my-20 bg-[#2BA757] text-white rounded-3xl flex flex-col px-6 md:px-12 pt-10 pb-4 shadow-sm">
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

      <!-- ── Relevant Projects Showcase (Pallet Ross / Astro Inspired) ────── -->
      <div class="pt-20 pb-8 border-t border-gray-100">
        <div class="text-center mb-14">
          <span class="text-xs font-mono uppercase tracking-widest text-[#33B261] mb-3 block">
            ✦ PORTFOLIO TERKAIT
          </span>
          <h2 class="text-2xl md:text-4xl font-bold text-slate-900">
            Project Relevan di Layanan Ini
          </h2>
          <p class="text-slate-500 text-sm md:text-base mt-3 max-w-lg mx-auto">
            Beberapa hasil karya nyata yang pernah kami kerjakan untuk kategori {{ service.title }}.
          </p>
        </div>

        <!-- Fanned / Pinned Interactive Cards -->
        <div
          v-if="relevantProjects.length > 0"
          class="relative flex flex-wrap justify-center items-center gap-6 md:gap-4 py-6"
        >
          <!-- Subtle decorative string line behind cards (desktop) -->
          <div class="hidden md:block pointer-events-none absolute top-7 left-8 right-8 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

          <RouterLink
            v-for="(proj, i) in relevantProjects"
            :key="proj.slug"
            :to="{ name: 'project-detail', params: { slug: proj.slug } }"
            class="group relative w-64 sm:w-60 bg-white rounded-2xl border border-gray-200/90 p-3 shadow-[0_1px_8px_rgba(0,0,0,0.02)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.03)] transition-all duration-300 ease-out hover:rotate-0 hover:-translate-y-4 hover:scale-105 hover:z-30"
            :class="getTilt(i)"
          >
            <!-- Green clip/pin at top (Astro inspired) -->
            <div class="absolute -top-3.5 left-1/2 -translate-x-1/2 w-3 h-7 rounded-full bg-[#33B261] border-2 border-white shadow-sm flex items-center justify-center">
              <span class="w-1 h-1 rounded-full bg-white/90" />
            </div>

            <!-- Media Preview -->
            <div class="h-40 w-full rounded-xl overflow-hidden bg-gray-900 relative mt-1">
              <video
                v-if="proj.videoSrc"
                :src="proj.videoSrc"
                muted
                loop
                playsinline
                preload="metadata"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <img
                v-else
                :src="proj.coverImage"
                :alt="proj.title"
                class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />

              <div class="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 text-gray-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                <ArrowUpRight class="w-4 h-4" />
              </div>
            </div>

            <!-- Card Info -->
            <div class="pt-3 pb-1 px-1">
              <span class="text-[10px] font-mono uppercase tracking-wider text-[#33B261]">
                {{ proj.category }}
              </span>
              <h3 class="font-bold text-gray-900 text-sm mt-0.5 truncate">
                {{ proj.title }}
              </h3>
              <p class="text-gray-400 text-xs mt-1 line-clamp-2 leading-relaxed">
                {{ proj.tagline }}
              </p>
            </div>
          </RouterLink>
        </div>

        <!-- Fallback if no project in this category yet -->
        <div
          v-else
          class="rounded-2xl border border-dashed border-gray-200 bg-gray-50/70 py-14 px-6 text-center max-w-xl mx-auto"
        >
          <p class="text-sm text-gray-500 mb-4">
            Project untuk kategori ini sedang kami kurasi. Lihat semua karya kami lainnya di halaman utama.
          </p>
          <RouterLink
            to="/landing-page#projects"
            class="inline-flex items-center gap-1.5 text-sm font-semibold text-[#33B261] hover:underline"
          >
            Lihat Semua Project →
          </RouterLink>
        </div>
      </div>
    </div>

    <!-- Jika Layanan Tidak Ditemukan -->
    <div v-else class="text-center py-36 px-6 flex flex-col items-center">
      <h2 class="text-2xl font-bold text-gray-800 mb-6">Layanan tidak ditemukan</h2>
      <BackButton to="/landing-page#services" label="Kembali ke Layanan" variant="light" />
    </div>
  </div>
</template>
