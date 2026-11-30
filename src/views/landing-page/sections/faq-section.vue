<!-- components/FaqSection.vue -->
<script setup lang="ts">
import FaqAccordion from "@/components/landing-page/accordion/Accordion.vue";

const faqDataList = [
  {
    title: "Layanan apa saja yang dikerjakan oleh Teh Developer?",
    content:
      "Kami melayani pembuatan website & aplikasi web kustom (company profile, landing page, sistem internal, hingga e-commerce), pengembangan aplikasi mobile, desain UI/UX (web app, mobile app, game), graphic design (feed/story media sosial, poster, banner), serta video editing untuk kebutuhan promosi dan branding.",
  },
  {
    title: "Berapa lama estimasi waktu pengerjaan satu project?",
    content:
      "Durasi pengerjaan bergantung pada kompleksitas project. Untuk landing page atau desain grafis umumnya selesai dalam 5–10 hari kerja, sedangkan website kustom dengan dashboard admin atau aplikasi mobile membutuhkan sekitar 2–6 minggu. Timeline detail akan kami susun sebelum project dimulai.",
  },
  {
    title: "Bagaimana sistem pembayaran dan penentuan harganya?",
    content:
      "Biaya dihitung berdasarkan ruang lingkup fitur, tingkat kesulitan desain, dan deadline. Kami menerapkan skema pembayaran bertahap: DP 50% di awal sebelum pengerjaan dimulai dan pelunasan 50% setelah seluruh hasil akhir disetujui dan siap serah terima.",
  },
  {
    title: "Apakah saya mendapatkan revisi jika ada bagian yang kurang sesuai?",
    content:
      "Tentu. Setiap paket layanan sudah termasuk kuota revisi (umumnya 2–3 kali revisi mayor pada tahap desain maupun pengembangan) agar hasil akhir benar-benar sesuai dengan ekspektasi dan kebutuhan bisnis Anda.",
  },
  {
    title: "Apakah source code, aset desain, dan domain menjadi hak milik klien?",
    content:
      "Ya, 100% menjadi milik Anda setelah pelunasan selesai. Kami akan menyerahkan akses penuh ke repository source code, file master desain (Figma/PSD), file video, maupun akun hosting dan domain tanpa biaya sewa tersembunyi.",
  },
  {
    title: "Apakah tersedia garansi atau maintenance setelah website rilis?",
    content:
      "Kami memberikan garansi perbaikan bug gratis selama 30 hari setelah project live. Jika Anda membutuhkan pemeliharaan rutin, update fitur berkala, atau pengelolaan server jangka panjang, kami juga menyediakan paket maintenance bulanan yang fleksibel.",
  },
];
</script>

<template>
  <section class="max-w-3xl mx-auto py-20 px-6">
    <div class="text-center mb-10">
      <span class="text-xs font-mono uppercase tracking-widest text-[#33B261] mb-3 block">✦ FAQ</span>
      <h2 class="font-sf text-3xl md:text-4xl font-bold leading-tight text-gray-900">
        Pertanyaan yang Sering Ditanyakan
      </h2>
      <p class="font-sf text-sm md:text-base text-gray-500 mt-3 max-w-lg mx-auto">
        Informasi seputar alur kerja, estimasi pengerjaan, sistem pembayaran, hingga garansi layanan kami.
      </p>
    </div>

    <div>
      <FaqAccordion :dataFaq="faqDataList" accordionName="main-faq" />
    </div>
  </section>
</template>
