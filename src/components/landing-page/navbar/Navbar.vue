<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue";
import { animate, stagger, eases } from "animejs";
import gsap from "gsap";
import { Menu, X } from "@lucide/vue";

import NavbarLogo from "./NavbarLogo.vue";
import NavbarLink from "./NavbarLink.vue";
import NavbarButton from "./NavbarButton.vue";

/** Kalau true, navbar selalu tampil dalam state compact/solid (untuk halaman detail) */
const props = withDefaults(defineProps<{ solid?: boolean }>(), { solid: false });

const navLinks = [
  { href: "#home", label: "Beranda" },
  { href: "#about", label: "Tentang Kami" },
  { href: "#services", label: "Layanan" },
  { href: "#superiority", label: "Keunggulan" },
];

const scrolled = ref(false);
const mobileOpen = ref(false);
const isCompact = computed(() => props.solid || scrolled.value);

const onScroll = () => {
  if (props.solid) return;
  scrolled.value = window.scrollY > 40;
};

onMounted(() => {
  onScroll();

  if (!props.solid) {
    animate(".nav-logo", {
      y: [-24, 0],
      opacity: [0, 1],
      duration: 750,
      ease: eases.outExpo,
    });
    animate(".nav-link", {
      y: [-18, 0],
      opacity: [0, 1],
      delay: stagger(70, { start: 150 }),
      duration: 600,
      ease: eases.outExpo,
    });
    animate(".nav-cta", {
      scale: [0.85, 1],
      opacity: [0, 1],
      delay: 420,
      duration: 650,
      ease: eases.outBack(1.6),
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener("scroll", onScroll);
});

const linkHover = (e: MouseEvent) => {
  gsap.to(e.currentTarget as HTMLElement, { y: -2, duration: 0.2, ease: "power2.out" });
};
const linkLeave = (e: MouseEvent) => {
  gsap.to(e.currentTarget as HTMLElement, { y: 0, duration: 0.3, ease: "power2.out" });
};
const logoWiggle = (e: MouseEvent) => {
  gsap.fromTo(e.currentTarget as HTMLElement, { rotate: -5 }, { rotate: 0, duration: 0.45, ease: "elastic.out(1.2,.4)" });
};
const btnHover = (e: MouseEvent) => {
  gsap.to(e.currentTarget as HTMLElement, { scale: 1.04, duration: 0.2, ease: "power2.out" });
};
const btnLeave = (e: MouseEvent) => {
  gsap.to(e.currentTarget as HTMLElement, { scale: 1, duration: 0.25, ease: "power2.out" });
};
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 flex flex-col items-center pointer-events-none transition-[padding] duration-500 ease-out"
    :class="isCompact ? 'pt-3 px-4' : 'pt-0 px-0'"
  >
    <nav
      class="pointer-events-auto flex w-full items-center justify-between border transition-all duration-500 ease-out"
      :class="
        isCompact
          ? 'max-w-5xl rounded-2xl border-gray-200/90 bg-white/95 px-5 py-3 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur-md md:px-10'
          : 'max-w-full rounded-none border-transparent bg-transparent px-6 py-5 md:px-24 md:py-6'
      "
    >
      <div class="nav-logo cursor-pointer" @mouseenter="logoWiggle">
        <NavbarLogo />
      </div>

      <!-- Desktop Menu -->
      <div class="hidden md:flex items-center gap-10">
        <div class="flex items-center gap-8">
          <div
            v-for="(link, index) in navLinks"
            :key="index"
            class="nav-link"
            @mouseenter="linkHover"
            @mouseleave="linkLeave"
          >
            <NavbarLink :href="link.href" :label="link.label" />
          </div>
        </div>

        <div class="nav-cta" @mouseenter="btnHover" @mouseleave="btnLeave">
          <NavbarButton label="Kontak" />
        </div>
      </div>

      <!-- Mobile Hamburger -->
      <button
        type="button"
        class="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
        :aria-label="mobileOpen ? 'Tutup menu' : 'Buka menu'"
        @click="mobileOpen = !mobileOpen"
      >
        <X v-if="mobileOpen" class="w-5 h-5" />
        <Menu v-else class="w-5 h-5" />
      </button>
    </nav>

    <!-- Mobile Dropdown -->
    <div
      v-if="mobileOpen"
      class="pointer-events-auto md:hidden mt-2 w-full max-w-5xl rounded-2xl border border-gray-200 bg-white/95 backdrop-blur-md p-5 shadow-lg flex flex-col gap-4"
      @click="mobileOpen = false"
    >
      <NavbarLink
        v-for="(link, index) in navLinks"
        :key="index"
        :href="link.href"
        :label="link.label"
      />
      <div class="pt-2 border-t border-gray-100">
        <NavbarButton label="Kontak" class="w-full" />
      </div>
    </div>
  </header>
</template>
