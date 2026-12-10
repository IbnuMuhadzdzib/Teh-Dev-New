<script setup lang="ts">
    import { ref, onMounted, onUnmounted } from "vue";
    import gsap from "gsap";

    import Feedback from '@/components/landing-page/feedback/Feedback.vue'

    import UserDummy1 from '@/assets/images/user-dummy-1.jpg'
    import UserDummy2 from '@/assets/images/user-dummy-2.jpg'
    import UserDummy3 from '@/assets/images/user-dummy-3.jpg'

    const feedbacksData=[
        {
            word: 'Sistem admin panel dan aplikasi mobile untuk uji kompetensi kami berjalan sangat lancar. Proses pendaftaran asesi, pengisian formulir BNSP, hingga tanda tangan digital jadi jauh lebih rapi dan efisien.',
            src: UserDummy1,
            alt:'Testimoni Dendi Ferdinal',
            name: 'Dendi Ferdinal',
            role: 'LSP Manajemen Kewirausahaan Cerdas (LSP MKC)',
        },
        {
            word: 'Undangan digitalnya elegan, animasinya halus banget, dan fitur generator link WhatsApp-nya sangat membantu saat menyebarkan undangan ke tamu. Semua informasi akad dan lokasi tersampaikan dengan rapi.',
            src: UserDummy2,
            alt:'Testimoni Ibnu Farhan Thorik',
            name: 'Ibnu Farhan Thorik',
            role: 'Klien Website Undangan Pernikahan',
        },
        {
            word: 'Hasil website undangannya sesuai ekspektasi, tampilannya nyaman dilihat di HP dan fitur ucapan serta generator nama tamunya gampang dipakai. Tamu-tamu juga banyak yang memuji desainnya.',
            src: UserDummy3,
            alt:'Testimoni Rizwan Suhaimy Batubara',
            name: 'Rizwan Suhaimy Batubara',
            role: 'Klien Website Undangan Pernikahan',
        },
        {
            word: 'Desain UI/UX platform e-learning Learnio yang dibuat sangat modern, terstruktur, dan mudah dipahami alurnya. Mulai dari dashboard, gamifikasi, sampai forum komunitasnya terasa nyaman digunakan.',
            src: UserDummy1,
            alt:'Testimoni Raihan Nazera',
            name: 'Raihan Nazera',
            role: 'Klien Desain UI/UX Web Learnio',
        },
        {
            word: 'Aplikasi IDN Paketku sangat membantu pengelolaan dan pelacakan paket masuk di lingkungan asrama. Data santri dan pegawai terorganisir rapi dengan fitur import Excel dan pantauan status yang real-time.',
            src: UserDummy2,
            alt:'Testimoni Muhammad Aji',
            name: 'Muhammad Aji',
            role: 'IDN Boarding School (IDN Paketku)',
        },
    ]
    const trackRef = ref<HTMLElement | null>(null);
    let marqueeTween: gsap.core.Tween | null = null;

    onMounted(() => {
      if (!trackRef.value) return;

      marqueeTween = gsap.to(trackRef.value, {
        xPercent: -50,
        repeat: -1,
        duration: 25,
        ease: "none",
      });
    });

    onUnmounted(() => {
      marqueeTween?.kill();
    });

    const handleMouseEnter = () => {
      if (marqueeTween) {
        gsap.to(marqueeTween, { timeScale: 0, duration: 0.8, ease: "power2.out" });
      }
    };

    const handleMouseLeave = () => {
      if (marqueeTween) {
        gsap.to(marqueeTween, { timeScale: 1, duration: 0.8, ease: "power2.in" });
      }
    };
</script>

<template>
  <section class="py-20">
    <div class="text-center mb-12 px-6">
      <span class="text-xs font-mono uppercase tracking-widest text-[#33B261] mb-3 block">✦ TESTIMONI</span>
      <h2 class="font-sf text-3xl md:text-4xl font-bold text-gray-900">
        Apa Kata Mereka?
      </h2>
    </div>

    <div class="relative w-full overflow-hidden py-12">
      <div
        class="pointer-events-none absolute left-0 top-0 z-10 h-full w-32 bg-linear-to-r from-white to-transparent"
      ></div>
      <div
        class="pointer-events-none absolute right-0 top-0 z-10 h-full w-32 bg-linear-to-l from-white to-transparent"
      ></div>

      <div
        ref="trackRef"
        class="flex w-max"
        @mouseenter="handleMouseEnter"
        @mouseleave="handleMouseLeave"
      >
        <div v-for="loop in 2" :key="loop" class="flex gap-6 pr-6">
          <Feedback
            v-for="(item, index) in feedbacksData"
            :key="`${loop}-${index}`"
            :word="item.word"
            :src="item.src"
            :alt="item.alt"
            :name="item.name"
            :role="item.role"
          />
        </div>
      </div>
    </div>
  </section>
</template>
