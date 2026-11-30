<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import { RouterLink } from "vue-router";
import { ArrowUp, Check, Copy, Globe, Mail, MessageCircle, Sparkles } from "@lucide/vue";
import SimpleLogo from "@/assets/images/simple-tehdev.png";

// ── Live WIB Clock (Observatory-style specimen header) ────────────────────────
const currentTime = ref("");
let clockTimer: ReturnType<typeof setInterval> | undefined;

const updateClock = () => {
  const now = new Date();
  currentTime.value = now.toLocaleTimeString("id-ID", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
};

onMounted(() => {
  updateClock();
  clockTimer = setInterval(updateClock, 1000);
});

onUnmounted(() => {
  if (clockTimer) clearInterval(clockTimer);
});

// ── Copy Email to Clipboard ───────────────────────────────────────────────────
const email = "developedbytea@gmail.com";
const copied = ref(false);

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(email);
    copied.value = true;
    setTimeout(() => (copied.value = false), 2000);
  } catch {
    window.location.href = `mailto:${email}`;
  }
}

// ── Interactive Mascot Placeholder ────────────────────────────────────────────
const mascotQuotes = [
  "Seduh teh dulu, baru ngoding 🍵",
  "Ada ide website? Yuk diskusi!",
  "Remote-first studio, ready to ship 🚀",
  "Klik email di kanan buat mulai!",
];
const quoteIndex = ref(0);

function cycleMascotQuote() {
  quoteIndex.value = (quoteIndex.value + 1) % mascotQuotes.length;
}

// ── Navigation Data ───────────────────────────────────────────────────────────
const menus = [
  { href: "#home", label: "Beranda" },
  { href: "#about", label: "Tentang Kami" },
  { href: "#services", label: "Layanan" },
  { href: "#projects", label: "Project Kami" },
  { href: "#superiority", label: "Keunggulan" },
];

const services = [
  { to: "/services/pengembangan-website", label: "Web Development" },
  { to: "/services/ui-ux-desain", label: "Desain UI/UX" },
  { to: "/services/video-editing", label: "Video Editing" },
  { to: "/services/graphic-desain", label: "Graphic Design" },
];

const stickers = [
  { text: "WEB DEV", rotate: "-rotate-6", bg: "bg-[#33B261] text-white", pos: "left-[4%] top-[18%]" },
  { text: "UI/UX", rotate: "rotate-6", bg: "bg-amber-300 text-gray-900", pos: "left-[26%] bottom-[12%]" },
  { text: "100% REMOTE", rotate: "-rotate-3", bg: "bg-gray-900 text-white", pos: "left-[50%] top-[10%]" },
  { text: "MOTION", rotate: "rotate-12", bg: "bg-sky-400 text-gray-950", pos: "right-[18%] bottom-[16%]" },
  { text: "🍵 FRESH", rotate: "-rotate-6", bg: "bg-emerald-100 text-[#2A8C4B] border border-emerald-300", pos: "right-[3%] top-[22%]" },
];

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}
</script>

<template>
  <footer id="contact" class="relative z-[60] w-full mt-16 font-sf">
    <div class="w-full min-h-screen flex flex-col justify-between border-t border-gray-200 bg-white overflow-hidden">

      <!-- ── Top Metadata / Specimen Bar (Observatory inspired) ──────────────── -->
      <div class="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 px-6 md:px-10 py-4 bg-gray-50/70">
        <div class="flex items-center gap-2.5">
          <img :src="SimpleLogo" alt="Teh Developer" class="h-6 w-6 object-contain" />
          <span class="font-bold text-sm tracking-tight text-gray-900">TEH DEVELOPER</span>
        </div>

        <div class="hidden sm:flex items-center gap-6 text-[11px] font-mono uppercase tracking-wider text-gray-500">
          <span class="inline-flex items-center gap-1.5">
            <span class="h-2 w-2 rounded-full bg-[#33B261] animate-pulse" />
            Available for Projects
          </span>
          <span>•</span>
          <span>Remote-First / ID ({{ currentTime }} WIB)</span>
        </div>

        <button
          type="button"
          @click="scrollToTop"
          class="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-xs font-medium text-gray-700 hover:border-[#33B261] hover:text-[#33B261] transition-colors cursor-pointer"
        >
          <span>Ke Atas</span>
          <ArrowUp class="h-3.5 w-3.5" />
        </button>
      </div>

      <!-- ── Main Split Grid ─────────────────────────────────────────────────── -->
      <div class="grid grid-cols-1 lg:grid-cols-12 flex-1 border-b border-gray-200">

        <!-- Left: Mascot .GIF Placeholder Box -->
        <div class="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-gray-200 p-6 md:p-8 flex flex-col justify-between bg-[linear-gradient(rgba(0,0,0,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.025)_1px,transparent_1px)] bg-[size:24px_24px]">
          <div class="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-gray-400">
            <span>MASCOT / TEH-01.GIF</span>
            <span class="rounded-full bg-emerald-50 text-[#33B261] px-2 py-0.5 border border-emerald-200">Interactive</span>
          </div>

          <!-- Mascot Slot (Klik untuk ganti quote; ganti kontennya dengan <img src="...@/assets/images/mascot.gif" />) -->
          <button
            type="button"
            @click="cycleMascotQuote"
            class="group relative my-6 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-white/80 hover:border-[#33B261] hover:bg-emerald-50/30 transition-all duration-300 p-6 min-h-[220px] cursor-pointer text-center"
            title="Klik maskot!"
          >
            <!-- Speech bubble -->
            <div class="mb-4 rounded-full bg-gray-900 text-white px-4 py-1.5 text-xs font-medium shadow-md transition-transform duration-300 group-hover:-translate-y-1">
              {{ mascotQuotes[quoteIndex] }}
            </div>

            <!-- Placeholder visual untuk .gif maskot -->
            <!-- TODO: Ganti div di bawah ini dengan <img src="@/assets/images/mascot.gif" alt="Maskot Teh Developer" class="h-32 w-32 object-contain" /> -->
            <div class="flex h-28 w-28 items-center justify-center rounded-2xl bg-[#33B261]/10 border border-[#33B261]/20 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
              <div class="flex flex-col items-center gap-1.5 text-[#33B261]">
                <Sparkles class="h-8 w-8 animate-pulse" />
                <span class="font-mono text-[10px] font-bold tracking-wider uppercase">Mascot .GIF</span>
              </div>
            </div>

            <span class="mt-3 text-[11px] text-gray-400">
              Space placeholder untuk maskot <code class="font-mono text-gray-500">.gif</code> • Klik untuk interaksi
            </span>
          </button>

          <div class="flex items-center justify-between text-xs text-gray-400">
            <span>Senin – Sabtu, 09.00 – 18.00 WIB</span>
            <span class="font-mono text-[11px] text-[#33B261]">100% Digital</span>
          </div>
        </div>

        <!-- Right: Pill-badged Columns + Bold Statement -->
        <div class="lg:col-span-7 p-6 md:p-10 flex flex-col justify-between gap-10">
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-8">

            <!-- Column 1: Menu -->
            <div>
              <span class="inline-block rounded-full bg-gray-100 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-gray-600 mb-4">
                menu
              </span>
              <ul class="space-y-2.5">
                <li v-for="menu in menus" :key="menu.href">
                  <a
                    :href="menu.href"
                    class="text-sm font-medium text-gray-700 hover:text-[#33B261] hover:translate-x-1 inline-block transition-all"
                  >
                    {{ menu.label }}
                  </a>
                </li>
              </ul>
            </div>

            <!-- Column 2: Layanan -->
            <div>
              <span class="inline-block rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-[#33B261] mb-4">
                layanan
              </span>
              <ul class="space-y-2.5">
                <li v-for="srv in services" :key="srv.to">
                  <RouterLink
                    :to="srv.to"
                    class="text-sm font-medium text-gray-700 hover:text-[#33B261] hover:translate-x-1 inline-block transition-all"
                  >
                    {{ srv.label }}
                  </RouterLink>
                </li>
              </ul>
            </div>

            <!-- Column 3: Kontak -->
            <div>
              <span class="inline-block rounded-full bg-gray-900 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-white mb-4">
                kontak
              </span>
              <div class="space-y-3">
                <!-- Interactive Copy Email -->
                <button
                  type="button"
                  @click="copyEmail"
                  class="group flex items-center gap-2 text-left text-sm font-medium text-gray-800 hover:text-[#33B261] transition-colors cursor-pointer"
                >
                  <Mail class="h-4 w-4 text-[#33B261] shrink-0" />
                  <span class="truncate">{{ email }}</span>
                  <Check v-if="copied" class="h-3.5 w-3.5 text-[#33B261] shrink-0" />
                  <Copy v-else class="h-3.5 w-3.5 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                </button>
                <p v-if="copied" class="text-[11px] font-mono text-[#33B261]">✓ Email tersalin ke clipboard</p>

                <!-- WhatsApp -->
                <a
                  href="https://wa.me/62895702770405"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-[#33B261] transition-colors"
                >
                  <MessageCircle class="h-4 w-4 text-[#33B261] shrink-0" />
                  <span>Chat WhatsApp</span>
                </a>

                <!-- Website -->
                <a
                  href="https://tehdeveloper.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-[#33B261] transition-colors"
                >
                  <Globe class="h-4 w-4 text-[#33B261] shrink-0" />
                  <span>tehdeveloper.id</span>
                </a>

                <p class="pt-1 text-[11px] text-gray-400 leading-relaxed">
                  Remote-first digital studio — konsultasi online kapan saja.
                </p>
              </div>
            </div>
          </div>

          <!-- Bold Statement (Observatory inspired) -->
          <div class="pt-6 border-t border-gray-100 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p class="text-[11px] font-mono uppercase tracking-widest text-gray-400 mb-1">
                Ready to build something great?
              </p>
              <h3 class="text-2xl sm:text-3xl font-black uppercase tracking-tight text-gray-900 leading-none">
                NGODING RAPI.<br />
                <span class="text-[#33B261]">SESIMPEL TEH.</span>
              </h3>
            </div>

            <a
              href="mailto:developedbytea@gmail.com"
              class="inline-flex items-center justify-center rounded-full bg-[#33B261] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#33B261]/25 hover:bg-[#2A8C4B] hover:-translate-y-0.5 transition-all shrink-0"
            >
              Mulai Konsultasi →
            </a>
          </div>
        </div>
      </div>

      <!-- ── Bottom Giant Wordmark + Interactive Stickers (Truus + Opnest inspired) ── -->
      <div class="relative overflow-hidden bg-gradient-to-b from-white to-emerald-50/60 px-6 pt-10 pb-6 select-none">
        <!-- Giant wordmark -->
        <div class="text-center">
          <p class="font-black uppercase tracking-tighter text-gray-900/10 leading-[0.85] text-[clamp(48px,11vw,140px)]">
            TEHDEV
          </p>
        </div>

        <!-- Floating interactive sticker pills -->
        <div class="hidden md:block">
          <span
            v-for="s in stickers"
            :key="s.text"
            class="absolute rounded-full px-3.5 py-1.5 text-xs font-bold shadow-md transition-transform duration-300 hover:scale-110 hover:rotate-0 cursor-default"
            :class="[s.rotate, s.bg, s.pos]"
          >
            {{ s.text }}
          </span>
        </div>

        <!-- Copyright row -->
        <div class="relative z-10 mt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-400">
          <p>© 2026 tehdeveloper.id — Hak cipta dilindungi.</p>
          <p class="font-mono text-[11px]">Built with Vue 3 • Remote-First Studio</p>
        </div>
      </div>

    </div>
  </footer>
</template>
