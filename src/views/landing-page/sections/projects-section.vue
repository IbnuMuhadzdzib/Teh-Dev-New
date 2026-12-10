<script setup lang="ts">
import { ref, computed } from 'vue';
import { RouterLink } from 'vue-router';
import { projectsList } from '@/data/projectsData';
import type { ProjectData, ProjectCategory } from '@/data/projectsData';

// ── Category filter ──────────────────────────────────────────────────────────
type FilterOption = 'Semua' | ProjectCategory;

const categories: FilterOption[] = [
  'Semua',
  'Web Development',
  'Mobile Development',
  'Desain UI/UX',
  'Video Editing',
  'Graphic Design',
];

const activeFilter = ref<FilterOption>('Semua');

const filteredProjects = computed<ProjectData[]>(() => {
  if (activeFilter.value === 'Semua') return projectsList;
  return projectsList.filter((p) => p.category === activeFilter.value);
});

// ── Active preview (desktop split) ──────────────────────────────────────────
const activeIndex = ref(0);
const activeProject = computed<ProjectData | null>(() => filteredProjects.value[activeIndex.value] ?? null);

function setActive(index: number) {
  activeIndex.value = index;
}

// Reset preview ke index 0 tiap ganti filter
function setFilter(cat: FilterOption) {
  activeFilter.value = cat;
  activeIndex.value = 0;
}

// Count per category (excluding 'Semua')
function countFor(cat: FilterOption) {
  if (cat === 'Semua') return projectsList.length;
  return projectsList.filter((p) => p.category === cat).length;
}
</script>

<template>
  <section id="projects" class="py-20 px-6 md:px-16 max-w-6xl mx-auto overflow-hidden">

    <!-- Section Header -->
    <div class="mb-10">
      <span class="text-xs font-mono uppercase tracking-widest text-[#33B261] mb-3 block">✦ PORTFOLIO</span>
      <h2 class="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">Project Kami</h2>
    </div>

    <!-- Category filter tabs -->
    <div class="flex gap-2 flex-wrap mb-10">
      <button
        v-for="cat in categories"
        :key="cat"
        @click="setFilter(cat)"
        class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200"
        :class="
          activeFilter === cat
            ? 'bg-gray-900 text-white border-gray-900'
            : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400 hover:text-gray-700'
        "
      >
        {{ cat }}
        <span
          class="text-[11px] rounded-full px-1.5 py-0.5 font-mono"
          :class="activeFilter === cat ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-400'"
        >
          {{ countFor(cat) }}
        </span>
      </button>
    </div>

    <!-- Empty state -->
    <div
      v-if="filteredProjects.length === 0"
      class="flex flex-col items-center justify-center py-24 text-center"
    >
      <p class="text-5xl mb-4">🗂️</p>
      <p class="text-gray-400 text-sm">Belum ada project di kategori ini.</p>
    </div>

    <template v-else>
      <!-- Desktop: editorial split layout -->
      <div class="hidden md:grid grid-cols-5 gap-0 h-[540px] border border-gray-200 rounded-2xl overflow-hidden shadow-sm">

        <!-- Left: active project big display -->
        <div class="col-span-3 relative bg-gray-950 overflow-hidden group" v-if="activeProject">
          <video
            v-if="activeProject.videoSrc"
            :key="activeProject.slug"
            :src="activeProject.videoSrc"
            autoplay
            muted
            loop
            playsinline
            class="w-full h-full object-cover opacity-95 transition-all duration-700 group-hover:opacity-100 group-hover:scale-[1.02]"
          />
          <img
            v-else
            :src="activeProject.coverImage"
            :alt="activeProject.title"
            class="w-full h-full object-cover object-top opacity-95 transition-all duration-700 group-hover:opacity-100 group-hover:scale-[1.02]"
          />
          <div
            class="absolute inset-0 flex flex-col justify-end p-10"
            style="background: linear-gradient(to top, rgba(3, 7, 18, 0.9) 41%, rgba(3, 7, 18, 0.55) 52%, rgba(255, 255, 255, 0) 100%);"
          >
            <div class="flex items-center gap-2 mb-3.5 flex-wrap">
              <span class="text-[10px] font-mono font-semibold uppercase tracking-widest bg-black/60 backdrop-blur-md border border-white/25 text-white/95 px-3 py-1 rounded-full">
                {{ activeProject.category }}
              </span>
              <span
                v-if="activeProject.techStack.length > 0"
                class="w-1.5 h-1.5 rounded-full bg-[#33B261] shrink-0"
              />
              <span
                v-for="tech in activeProject.techStack.slice(0, 3)"
                :key="tech"
                class="text-[10px] font-mono font-medium uppercase tracking-widest bg-black/60 backdrop-blur-md border border-white/25 text-white/90 px-3 py-1 rounded-full"
              >
                {{ tech }}
              </span>
            </div>
            <h3 class="text-3xl md:text-4xl font-bold text-white mb-3 leading-tight">{{ activeProject.title }}</h3>
            <p class="text-white/80 text-sm max-w-sm mb-6 leading-relaxed">{{ activeProject.tagline }}</p>
            <RouterLink
              :to="{ name: 'project-detail', params: { slug: activeProject.slug } }"
              class="inline-flex items-center gap-2 text-sm font-semibold text-white bg-white/10 backdrop-blur-sm border border-white/30 px-5 py-2.5 rounded-full hover:bg-white hover:text-gray-900 transition-all w-fit"
            >
              Lihat Project
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </RouterLink>
          </div>
        </div>

        <!-- Right: project list tabs -->
        <div class="col-span-2 flex flex-col divide-y divide-gray-200/80 bg-white overflow-y-auto custom-scrollbar snap-y snap-mandatory">
          <button
            v-for="(project, i) in filteredProjects"
            :key="project.slug"
            @click="setActive(i)"
            class="h-1/4 shrink-0 snap-start flex items-center gap-4 px-5 py-4 text-left transition-colors duration-200 overflow-hidden"
            :class="activeIndex === i ? 'bg-gray-100/90' : 'bg-white hover:bg-gray-50/80'"
          >
            <div class="flex-shrink-0 w-16 h-14 rounded-lg overflow-hidden bg-gray-100 relative">
              <video
                v-if="project.videoSrc"
                :src="project.videoSrc"
                muted
                playsinline
                preload="metadata"
                class="w-full h-full object-cover"
              />
              <img v-else :src="project.coverImage" :alt="project.title" class="w-full h-full object-cover object-top" />
              <div
                v-if="project.videoSrc"
                class="absolute inset-0 flex items-center justify-center bg-black/25"
              >
                <span class="w-5 h-5 rounded-full bg-white/90 flex items-center justify-center text-[9px] text-gray-900 pl-0.5">▶</span>
              </div>
            </div>
            <div class="flex-1 min-w-0">
              <span
                class="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full border mb-1.5 inline-block"
                :class="
                  activeIndex === i
                    ? 'bg-[#33B261]/10 border-[#33B261]/30 text-[#33B261]'
                    : 'bg-gray-100 border-gray-200/70 text-gray-500'
                "
              >
                {{ project.category }}
              </span>
              <p class="font-semibold text-gray-800 text-sm truncate">{{ project.title }}</p>
              <p class="text-gray-400 text-xs mt-0.5 line-clamp-2 leading-relaxed">{{ project.tagline }}</p>
            </div>
          </button>
        </div>
      </div>

      <!-- Mobile: scroll cards -->
      <div class="md:hidden flex flex-col gap-6">
        <RouterLink
          v-for="project in filteredProjects"
          :key="project.slug"
          :to="{ name: 'project-detail', params: { slug: project.slug } }"
          class="group block rounded-xl overflow-hidden border border-gray-200 shadow-[0_1px_8px_rgba(0,0,0,0.02)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.03)] transition-shadow"
        >
          <div class="relative h-52 bg-gray-900 overflow-hidden">
            <video
              v-if="project.videoSrc"
              :src="project.videoSrc"
              muted
              loop
              playsinline
              preload="metadata"
              class="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-500"
            />
            <img
              v-else
              :src="project.coverImage"
              :alt="project.title"
              class="w-full h-full object-cover object-top opacity-70 group-hover:scale-105 transition-transform duration-500"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-gray-950/90 via-gray-950/40 to-transparent flex items-end p-4">
              <div>
                <span class="text-[10px] font-mono font-semibold uppercase tracking-widest bg-[#33B261]/25 backdrop-blur-sm border border-[#33B261]/50 text-[#4ade80] px-2 py-0.5 rounded-md mb-1.5 inline-block">{{ project.category }}</span>
                <h3 class="text-white font-bold text-lg">{{ project.title }}</h3>
              </div>
            </div>
          </div>
          <div class="p-4 bg-white">
            <p class="text-gray-500 text-sm leading-relaxed">{{ project.tagline }}</p>
            <div class="flex gap-2 mt-3 flex-wrap">
              <span
                v-for="tech in project.techStack.slice(0, 4)"
                :key="tech"
                class="text-[10px] bg-gray-100 text-gray-500 px-2 py-1 rounded font-mono"
              >{{ tech }}</span>
            </div>
          </div>
        </RouterLink>
      </div>
    </template>

  </section>
</template>

<style scoped>
.custom-scrollbar {
  scrollbar-width: thin;
  scrollbar-color: #d1d5db transparent;
}

.custom-scrollbar::-webkit-scrollbar {
  width: 5px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background-color: #d1d5db;
  border-radius: 9999px;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background-color: #9ca3af;
}

.custom-scrollbar::-webkit-scrollbar-button {
  display: none;
}
</style>
