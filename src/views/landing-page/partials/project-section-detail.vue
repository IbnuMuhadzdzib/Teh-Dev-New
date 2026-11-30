<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import { projectsData, projectsList } from '@/data/projectsData';
import Navbar from '@/components/landing-page/navbar/Navbar.vue';

const route = useRoute();

const project = computed(() => {
  const slug = route.params.slug as string;
  return projectsData[slug] || null;
});

// ── Screenshot lightbox / carousel ──────────────────────────────────────────
const activeScreenshot = ref(0);
const lightboxOpen = ref(false);

function openLightbox(index: number) {
  activeScreenshot.value = index;
  lightboxOpen.value = true;
}

function closeLightbox() {
  lightboxOpen.value = false;
}

function prevScreenshot() {
  if (!project.value) return;
  activeScreenshot.value =
    (activeScreenshot.value - 1 + project.value.screenshots.length) %
    project.value.screenshots.length;
}

function nextScreenshot() {
  if (!project.value) return;
  activeScreenshot.value =
    (activeScreenshot.value + 1) % project.value.screenshots.length;
}

// ── Related projects (other items, max 3) ───────────────────────────────────
const relatedProjects = computed(() => {
  if (!project.value) return [];
  return projectsList.filter((p) => p.slug !== project.value!.slug).slice(0, 3);
});
</script>

<template>
  <div class="min-h-screen bg-white font-sf">
    <Navbar :solid="true" />

    <!-- 404 state -->
    <div v-if="!project" class="flex flex-col items-center justify-center min-h-[70vh] text-center px-6">
      <p class="text-6xl font-bold text-gray-200 mb-4">404</p>
      <p class="text-gray-500 mb-6">Project tidak ditemukan.</p>
      <RouterLink to="/landing-page" class="text-[#33B261] font-semibold hover:underline">
        ← Kembali ke Beranda
      </RouterLink>
    </div>

    <template v-else>
      <!-- ── Hero banner ───────────────────────────────────────────────── -->
      <div class="relative min-h-[360px] md:min-h-[430px] bg-gray-950 overflow-hidden flex flex-col justify-between pt-28 pb-10 px-6 md:px-16">
        <video
          v-if="project.videoSrc"
          :src="project.videoSrc"
          autoplay
          muted
          loop
          playsinline
          class="absolute inset-0 w-full h-full object-cover opacity-35 blur-[2px]"
        />
        <img
          v-else
          :src="project.screenshots[0]"
          :alt="project.title"
          class="absolute inset-0 w-full h-full object-cover object-top opacity-40"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/65 to-gray-950/30" />

        <!-- Back button (below navbar) -->
        <div class="relative z-10 max-w-6xl w-full mx-auto">
          <RouterLink
            to="/landing-page#projects"
            class="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white bg-white/10 hover:bg-white/15 backdrop-blur-sm border border-white/15 px-3.5 py-1.5 rounded-full transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Kembali
          </RouterLink>
        </div>

        <!-- Hero text -->
        <div class="relative z-10 max-w-6xl w-full mx-auto mt-10">
          <div class="flex gap-2 mb-3 flex-wrap">
            <span class="text-[10px] font-mono uppercase tracking-widest border border-[#33B261]/50 text-[#33B261] px-2 py-1 rounded-sm">
              {{ project.category }}
            </span>
            <span
              v-for="tech in project.techStack.slice(0, 4)"
              :key="tech"
              class="text-[10px] font-mono uppercase tracking-widest border border-white/20 text-white/60 px-2 py-1 rounded-sm"
            >
              {{ tech }}
            </span>
            <span v-if="project.techStack.length > 4" class="text-[10px] text-white/50 self-center">
              +{{ project.techStack.length - 4 }} lainnya
            </span>
          </div>
          <h1 class="text-3xl md:text-5xl font-bold text-white mb-2 leading-tight">
            {{ project.title }}
          </h1>
          <p class="text-white/70 text-sm md:text-base max-w-xl">{{ project.tagline }}</p>
        </div>
      </div>

      <!-- ── Main content ──────────────────────────────────────────────── -->
      <div class="max-w-6xl mx-auto px-6 md:px-16 py-12">

        <!-- ── Layout Khusus Video Vertikal (9:16 Phone Frame di kiri, detail di kanan) ── -->
        <div v-if="project.videoSrc" class="flex flex-col lg:flex-row gap-12 items-start">
          <!-- Left: 9:16 Portrait Video Player -->
          <div class="w-full lg:w-[340px] shrink-0 lg:sticky lg:top-28 flex flex-col items-center">
            <div class="w-full max-w-[300px] aspect-[9/16] rounded-[2.2rem] border-[6px] border-gray-900 bg-black shadow-2xl overflow-hidden relative">
              <video
                :key="project.slug"
                :src="project.videoSrc"
                controls
                playsinline
                preload="metadata"
                class="w-full h-full object-cover"
              />
            </div>

            <!-- Video Technical Specs -->
            <div v-if="project.videoSpecs" class="mt-5 w-full max-w-[300px] border border-gray-100 rounded-xl p-4 shadow-sm bg-gray-50/70">
              <h3 class="text-[10px] font-mono uppercase tracking-widest text-gray-400 mb-3">Spesifikasi Video</h3>
              <div class="grid grid-cols-2 gap-y-2 gap-x-3 text-xs">
                <div>
                  <span class="text-gray-400 block text-[10px]">Resolusi</span>
                  <span class="font-medium text-gray-700">{{ project.videoSpecs.resolution }}</span>
                </div>
                <div>
                  <span class="text-gray-400 block text-[10px]">Frame Rate</span>
                  <span class="font-medium text-gray-700">{{ project.videoSpecs.fps }}</span>
                </div>
                <div>
                  <span class="text-gray-400 block text-[10px]">Durasi</span>
                  <span class="font-medium text-gray-700">{{ project.videoSpecs.duration }}</span>
                </div>
                <div>
                  <span class="text-gray-400 block text-[10px]">Bahasa</span>
                  <span class="font-medium text-gray-700">{{ project.videoSpecs.language }}</span>
                </div>
                <div class="col-span-2 pt-1 border-t border-gray-200/70">
                  <span class="text-gray-400 block text-[10px]">Format</span>
                  <span class="font-medium text-gray-700">{{ project.videoSpecs.format }} • {{ project.videoSpecs.orientation }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Right: Description, Elements, Client & Tech Stack -->
          <div class="flex-1 space-y-10">
            <!-- Description -->
            <div>
              <h2 class="text-xs font-mono uppercase tracking-widest text-gray-400 mb-4">Tentang Project</h2>
              <p class="text-gray-700 leading-relaxed text-[15px]">{{ project.description }}</p>
            </div>

            <!-- Features / Video Elements -->
            <div>
              <h2 class="text-xs font-mono uppercase tracking-widest text-gray-400 mb-4">Elemen &amp; Konsep Video</h2>
              <ul class="space-y-3">
                <li
                  v-for="(feature, i) in project.features"
                  :key="i"
                  class="flex items-start gap-3"
                >
                  <span class="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-[#33B261]/10 text-[#33B261] flex items-center justify-center text-xs font-bold">
                    {{ i + 1 }}
                  </span>
                  <span class="text-gray-700 text-sm leading-relaxed">{{ feature }}</span>
                </li>
              </ul>
            </div>

            <!-- Client + Tools side by side -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="border border-gray-100 rounded-xl p-5 shadow-sm">
                <h3 class="text-xs font-mono uppercase tracking-widest text-gray-400 mb-4">Klien</h3>
                <a
                  v-if="project.client.url"
                  :href="project.client.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="font-semibold text-gray-800 hover:text-[#33B261] transition-colors flex items-center gap-1 group"
                >
                  {{ project.client.name }}
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
                <p v-else class="font-semibold text-gray-800">{{ project.client.name }}</p>
              </div>

              <div class="border border-gray-100 rounded-xl p-5 shadow-sm">
                <h3 class="text-xs font-mono uppercase tracking-widest text-gray-400 mb-4">Tools &amp; Software</h3>
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="tech in project.techStack"
                    :key="tech"
                    class="text-xs font-mono bg-gray-50 border border-gray-200 text-gray-600 px-2.5 py-1 rounded"
                  >
                    {{ tech }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- ── Layout Default (Screenshots Play Store Style) ── -->
        <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-12">

          <!-- Left column: screenshots + details -->
          <div class="lg:col-span-2 space-y-10">

            <!-- Screenshot strip (Play Store style) -->
            <div>
              <h2 class="text-xs font-mono uppercase tracking-widest text-gray-400 mb-4">Screenshots</h2>

              <!-- Scrollable strip -->
              <div class="flex gap-3 overflow-x-auto pb-3 snap-x snap-mandatory scroll-smooth">
                <button
                  v-for="(shot, i) in project.screenshots"
                  :key="i"
                  @click="openLightbox(i)"
                  class="flex-shrink-0 snap-start h-48 md:h-56 rounded-xl overflow-hidden border border-gray-200 bg-gray-50 hover:border-[#33B261] transition-all group relative"
                >
                  <img
                    :src="shot"
                    :alt="`Screenshot ${i + 1}`"
                    class="h-full w-auto max-w-[340px] object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                  <!-- expand icon -->
                  <div class="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-7 h-7 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                    </svg>
                  </div>
                </button>
              </div>
            </div>

            <!-- Description -->
            <div>
              <h2 class="text-xs font-mono uppercase tracking-widest text-gray-400 mb-4">Tentang Project</h2>
              <p class="text-gray-700 leading-relaxed text-[15px]">{{ project.description }}</p>
            </div>

            <!-- Features -->
            <div>
              <h2 class="text-xs font-mono uppercase tracking-widest text-gray-400 mb-4">Fitur Utama</h2>
              <ul class="space-y-3">
                <li
                  v-for="(feature, i) in project.features"
                  :key="i"
                  class="flex items-start gap-3"
                >
                  <span class="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-[#33B261]/10 text-[#33B261] flex items-center justify-center text-xs font-bold">
                    {{ i + 1 }}
                  </span>
                  <span class="text-gray-700 text-sm leading-relaxed">{{ feature }}</span>
                </li>
              </ul>
            </div>
          </div>

          <!-- Right column: sidebar info -->
          <div class="space-y-8">
            <!-- Client -->
            <div class="border border-gray-100 rounded-xl p-5 shadow-sm">
              <h3 class="text-xs font-mono uppercase tracking-widest text-gray-400 mb-4">Klien</h3>
              <div v-if="project.client.isPrivate">
                <p class="font-semibold text-gray-800">{{ project.client.name }}</p>
                <span class="inline-block mt-1 text-xs bg-gray-100 text-gray-400 px-2 py-0.5 rounded font-mono">Private</span>
              </div>
              <div v-else>
                <a
                  v-if="project.client.url"
                  :href="project.client.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="font-semibold text-gray-800 hover:text-[#33B261] transition-colors flex items-center gap-1 group"
                >
                  {{ project.client.name }}
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
                <p v-else class="font-semibold text-gray-800">{{ project.client.name }}</p>
              </div>
            </div>


            <!-- Tech Stack -->
            <div class="border border-gray-100 rounded-xl p-5 shadow-sm">
              <h3 class="text-xs font-mono uppercase tracking-widest text-gray-400 mb-4">Tech Stack</h3>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="tech in project.techStack"
                  :key="tech"
                  class="text-xs font-mono bg-gray-50 border border-gray-200 text-gray-600 px-2.5 py-1 rounded"
                >
                  {{ tech }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- ── Related projects ──────────────────────────────────────── -->
        <div class="mt-20 pt-10 border-t border-gray-100">
          <h2 class="text-xs font-mono uppercase tracking-widest text-gray-400 mb-6">Project Lainnya</h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <RouterLink
              v-for="rel in relatedProjects"
              :key="rel.slug"
              :to="{ name: 'project-detail', params: { slug: rel.slug } }"
              class="group block rounded-xl overflow-hidden border border-gray-200 hover:border-[#33B261]/40 hover:shadow-md transition-all"
            >
              <div class="h-36 bg-gray-900 overflow-hidden relative">
                <video
                  v-if="rel.videoSrc"
                  :src="rel.videoSrc"
                  muted
                  playsinline
                  preload="metadata"
                  class="w-full h-full object-cover opacity-70 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
                />
                <img
                  v-else
                  :src="rel.coverImage"
                  :alt="rel.title"
                  class="w-full h-full object-cover object-top opacity-70 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
                />
              </div>
              <div class="p-4">
                <span class="text-[10px] font-mono uppercase text-[#33B261]">{{ rel.category }}</span>
                <p class="font-semibold text-gray-800 text-sm mt-0.5">{{ rel.title }}</p>
                <p class="text-gray-400 text-xs mt-1 line-clamp-2">{{ rel.tagline }}</p>
              </div>
            </RouterLink>
          </div>
        </div>
      </div>
    </template>

    <!-- ── Lightbox ──────────────────────────────────────────────────────── -->
    <Transition name="lightbox">
      <div
        v-if="lightboxOpen && project"
        class="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
        @click.self="closeLightbox"
      >
        <!-- Close -->
        <button
          @click="closeLightbox"
          class="absolute top-5 right-5 text-white/70 hover:text-white transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <!-- Prev -->
        <button
          v-if="project.screenshots.length > 1"
          @click="prevScreenshot"
          class="absolute left-4 text-white/70 hover:text-white transition-colors p-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <!-- Image -->
        <div class="max-w-5xl max-h-[85vh] w-full flex items-center justify-center">
          <img
            :src="project.screenshots[activeScreenshot]"
            :alt="`Screenshot ${activeScreenshot + 1}`"
            class="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
          />
        </div>

        <!-- Next -->
        <button
          v-if="project.screenshots.length > 1"
          @click="nextScreenshot"
          class="absolute right-4 text-white/70 hover:text-white transition-colors p-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>

        <!-- Dots -->
        <div class="absolute bottom-6 flex gap-2">
          <button
            v-for="(_, i) in project.screenshots"
            :key="i"
            @click="activeScreenshot = i"
            class="w-2 h-2 rounded-full transition-all"
            :class="activeScreenshot === i ? 'bg-white scale-125' : 'bg-white/40 hover:bg-white/70'"
          />
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
/* Lightbox fade-scale transition */
.lightbox-enter-active,
.lightbox-leave-active {
  transition: opacity 0.25s ease;
}
.lightbox-enter-from,
.lightbox-leave-to {
  opacity: 0;
}

/* Hide scrollbar on screenshot strip but keep scrollable */
.overflow-x-auto {
  scrollbar-width: none;
}
.overflow-x-auto::-webkit-scrollbar {
  display: none;
}
</style>
