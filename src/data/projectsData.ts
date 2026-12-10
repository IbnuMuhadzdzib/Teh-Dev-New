// ─── Image imports ───────────────────────────────────────────────────────────
import BantuinOnline1 from '@/assets/images/projects/bantuin-online-1.png';
import BantuinOnline2 from '@/assets/images/projects/bantuin-online-2.png';
import BantuinOnline3 from '@/assets/images/projects/bantuin-online-3.png';

// import Yamazaki1 from '@/assets/images/projects/yamazaki-1.png';
// import Yamazaki2 from '@/assets/images/projects/yamazaki-2.png';
// import Yamazaki3 from '@/assets/images/projects/yamazaki-3.png';

import ManajemenDbj1 from '@/assets/images/projects/manajemen-dbj-1.png';
import ManajemenDbj2 from '@/assets/images/projects/manajemen-dbj-2.png';

import KompakTeknik1 from '@/assets/images/projects/kompak-teknik-1.png';
import KompakTeknik2 from '@/assets/images/projects/kompak-teknik-2.png';
import KompakTeknik3 from '@/assets/images/projects/kompak-teknik-3.png';

import LspMkcMobile1 from '@/assets/images/projects/lsp-mkc-mobile-1.png';
import LspMkcMobile2 from '@/assets/images/projects/lsp-mkc-mobile-2.png';
import LspMkcMobile3 from '@/assets/images/projects/lsp-mkc-mobile-3.png';
import LspMkcMobile4 from '@/assets/images/projects/lsp-mkc-mobile-4.png';
import LspMkcMobile5 from '@/assets/images/projects/lsp-mkc-mobile-5.png';
import LspMkcMobile6 from '@/assets/images/projects/lsp-mkc-mobile-6.png';
import LspMkcMobile7 from '@/assets/images/projects/lsp-mkc-mobile-7.png';
import LspMkcMobile8 from '@/assets/images/projects/lsp-mkc-mobile-8.png';

import LspMkcWeb1 from '@/assets/images/projects/lsp-mkc-web-1.png';
import LspMkcWeb2 from '@/assets/images/projects/lsp-mkc-web-2.png';
import LspMkcWeb3 from '@/assets/images/projects/lsp-mkc-web-3.png';
import LspMkcWeb4 from '@/assets/images/projects/lsp-mkc-web-4.png';
import LspMkcWeb5 from '@/assets/images/projects/lsp-mkc-web-5.png';
import LspMkcWeb6 from '@/assets/images/projects/lsp-mkc-web-6.png';

import IdnPack1 from '@/assets/images/projects/idn-pack-1.png';
import IdnPack2 from '@/assets/images/projects/idn-pack-2.png';
import IdnPack3 from '@/assets/images/projects/idn-pack-3.png';
import IdnPack4 from '@/assets/images/projects/idn-pack-4.png';
import IdnPack5 from '@/assets/images/projects/idn-pack-5.png';
import IdnPack6 from '@/assets/images/projects/idn-pack-6.png';
import IdnPack7 from '@/assets/images/projects/idn-pack-7.png';

import Learnio1 from '@/assets/images/projects/learnio-1.png';
import Learnio2 from '@/assets/images/projects/learnio-2.png';
import Learnio3 from '@/assets/images/projects/learnio-3.png';
import Learnio4 from '@/assets/images/projects/learnio-4.png';
import Learnio5 from '@/assets/images/projects/learnio-5.png';
import Learnio6 from '@/assets/images/projects/learnio-6.png';
import Learnio7 from '@/assets/images/projects/learnio-7.png';
import Learnio8 from '@/assets/images/projects/learnio-8.png';
import Learnio9 from '@/assets/images/projects/learnio-9.png';

import BantuinonlineDashboard1 from '@/assets/images/projects/bantuinonline-dashboard-1.png';
import BantuinonlineDashboard2 from '@/assets/images/projects/bantuinonline-dashboard-2.png';
import BantuinonlineDashboard3 from '@/assets/images/projects/bantuinonline-dashboard-3.png';
import BantuinonlineDashboard4 from '@/assets/images/projects/bantuinonline-dashboard-4.png';
import BantuinonlineDashboard5 from '@/assets/images/projects/bantuinonline-dashboard-5.png';

import OptDigitalVideo from '@/assets/videos/opt-digital-seo.mp4';

import WeddingSuhemy1 from '@/assets/images/projects/wedding-suhemy-1.png';
import WeddingSuhemy2 from '@/assets/images/projects/wedding-suhemy-2.png';
import WeddingSuhemy3 from '@/assets/images/projects/wedding-suhemy-3.png';
import WeddingSuhemy4 from '@/assets/images/projects/wedding-suhemy-4.png';
import WeddingSuhemy5 from '@/assets/images/projects/wedding-suhemy-5.png';
import WeddingSuhemy6 from '@/assets/images/projects/wedding-suhemy-6.png';
import WeddingSuhemy7 from '@/assets/images/projects/wedding-suhemy-7.png';
import WeddingSuhemy8 from '@/assets/images/projects/wedding-suhemy-8.png';
import WeddingSuhemy9 from '@/assets/images/projects/wedding-suhemy-9.png';

import WeddingThorik1 from '@/assets/images/projects/wedding-thorik-1.png';
import WeddingThorik2 from '@/assets/images/projects/wedding-thorik-2.png';
import WeddingThorik3 from '@/assets/images/projects/wedding-thorik-3.png';
import WeddingThorik4 from '@/assets/images/projects/wedding-thorik-4.png';
import WeddingThorik5 from '@/assets/images/projects/wedding-thorik-5.png';
import WeddingThorik6 from '@/assets/images/projects/wedding-thorik-6.png';
import WeddingThorik7 from '@/assets/images/projects/wedding-thorik-7.png';
import WeddingThorik8 from '@/assets/images/projects/wedding-thorik-8.png';
import WeddingThorik9 from '@/assets/images/projects/wedding-thorik-9.png';

// ─── Types ───────────────────────────────────────────────────────────────────
export type ProjectCategory =
  | 'Web Development'
  | 'Mobile Development'
  | 'Desain UI/UX'
  | 'Video Editing'
  | 'Graphic Design';

export interface TeamMember {
  name: string;
}

export interface Client {
  name: string;
  url?: string;
  isPrivate?: boolean;
}

export interface VideoSpecs {
  format: string;
  resolution: string;
  fps: string;
  duration: string;
  orientation: string;
  language: string;
}

export interface ProjectData {
  title: string;
  slug: string;
  category: ProjectCategory;
  description: string;
  /** Short one-liner shown on the card */
  tagline: string;
  techStack: string[];
  features: string[];
  screenshots: string[];
  /** Cover image shown on listing card (optional if videoSrc is set) */
  coverImage?: string;
  /** Optional vertical/portrait video source for Video Editing projects */
  videoSrc?: string;
  videoSpecs?: VideoSpecs;
  team: TeamMember[];
  client: Client;
}

// ─── Data ────────────────────────────────────────────────────────────────────
export const projectsList: ProjectData[] = [
  // ── 1. LSP MKC Certification (Mobile) ─────────────────────────────────────
  {
    title: 'LSP MKC Certification',
    slug: 'lsp-mkc-app',
    category: 'Mobile Development',
    tagline: 'Aplikasi mobile Flutter untuk Asesi uji kompetensi & sertifikasi profesi LSP MKC.',
    description:
      'Aplikasi mobile berbasis Flutter untuk Asesi (peserta sertifikasi) di Lembaga Sertifikasi Profesi Manajemen Kewirausahaan Cerdas (LSP MKC), terhubung ke backend REST API (https://ujikomp.lspmkc.or.id/api).',
    techStack: [
      'Dart',
      'Flutter',
      'GetX',
      'Dio',
      'App Links',
      'SharedPreferences',
      'GetStorage',
      'Signature',
      'QR Flutter',
      'File Picker',
      'Image Picker',
      'Open Filex',
      'REST API',
    ],
    features: [
      'Onboarding & Autentikasi: splash/onboarding, registrasi asesi beserta pembuatan tanda tangan digital, login, verifikasi email otomatis via deep link (app_links), serta lupa/reset password 3 langkah berbasis email & OTP.',
      'Manajemen Dokumen & Portofolio: unggah, perbarui, hapus, dan cek kelengkapan dokumen persyaratan dasar (KTP, ijazah, dll. format PDF/gambar) serta unggah portofolio per skema sertifikasi.',
      'Pendaftaran Skema & Formulir Uji Kompetensi Digital: katalog & detail skema sertifikasi, pengisian FR.APL.01 (4 tahap), FR.APL.02 (asesmen mandiri per unit/elemen/KUK), FR.AK.01, FR.AK.03, FR.AK.04, dan FR.AK.07.',
      'Permintaan Tanda Tangan Digital (Wajib TTD): kartu notifikasi di beranda dan halaman khusus Wajib Tanda Tangan (tab Perlu TTD & Riwayat) dengan kanvas tanda tangan untuk instrumen asesmen (IA Forms).',
      'Pemantauan Pengajuan, Riwayat & Unduh PDF: pantau progres pendaftaran dan status formulir, filter riwayat asesmen, unduh PDF dokumen formulir & sertifikat digital, serta kontak bantuan admin/asesor.',
      'Profil Akun: ubah nama tampilan, ubah password, lihat info peran akun, dan akses pusat bantuan/dukungan.',
    ],
    screenshots: [
      LspMkcMobile1,
      LspMkcMobile2,
      LspMkcMobile3,
      LspMkcMobile4,
      LspMkcMobile5,
      LspMkcMobile6,
      LspMkcMobile7,
      LspMkcMobile8,
    ],
    coverImage: LspMkcMobile1,
    team: [{ name: 'Tim Teh Developer' }],
    client: {
      name: 'LSP Manajemen Kewirausahaan Cerdas (LSP MKC)',
      url: 'https://lspmkc.or.id',
    },
  },

  // ── 2. LSP MKC - Admin Panel & Backend API ────────────────────────────────
  {
    title: 'LSP MKC - Admin Panel & Backend API',
    slug: 'lsp-mkc-backend',
    category: 'Web Development',
    tagline: 'Sistem admin panel Filament & REST API untuk operasional sertifikasi profesi BNSP.',
    description:
      'Sistem web admin panel dan backend REST API untuk pengelolaan operasional sertifikasi profesi BNSP di LSP MKC (https://ujikomp.lspmkc.or.id/).',
    techStack: [
      'PHP 8.2+',
      'Laravel 12',
      'Filament 3',
      'Filament Shield',
      'Spatie Permission',
      'Laravel Sanctum',
      'MySQL',
      'Tailwind CSS 4',
      'DaisyUI',
      'Alpine.js',
      'DomPDF',
      'PhpSpreadsheet',
      'Simple QRCode',
      'Filament Autograph',
    ],
    features: [
      'Admin Panel SPA & Multi-Role RBAC: panel administrasi berbasis Filament v3 untuk Superadmin, Admin, Asesor, Validator, dan Penyusun dengan Filament Shield & Spatie Permission.',
      'Mastering Data Sertifikasi: CRUD Skema Sertifikasi, Kelompok Pekerjaan, Unit Kompetensi, Elemen Kompetensi, Kriteria Unjuk Kerja (KUK), Daftar Dokumen, dan Master Pendidikan.',
      'Manajemen Pendaftaran & Asesmen: verifikasi berkas & status FR.APL.01 & FR.APL.02, penugasan asesor, catatan admin, serta review portofolio dan bukti asesi.',
      'Pengelolaan Instrumen Asesmen BNSP Lengkap: manajemen formulir digital APL (APL-01, APL-02), AK (AK-01 s.d. AK-07), MAPA (MAPA-01, MAPA-02), seri IA (IA-01 s.d. IA-11), dan FR.VA / MKVA.',
      'Permintaan & Verifikasi Tanda Tangan Digital: Signature Inbox dengan signature pad (filament-autograph), QR Code (simple-qrcode), serta halaman publik verifikasi (/signature/verify & /cek-ttd/{id}).',
      'Dashboard Laporan & Ekspor Data: widget laporan real-time tipe asesi, filter periode & status, ekspor Excel Blanko Asesi (phpoffice/phpspreadsheet), dan cetak laporan PDF.',
      'Generator Dokumen PDF & Halaman Publik: PDF otomatis via signed URL (laravel-dompdf) untuk seluruh formulir & invoice, serta halaman /privacy, /pengaduan, dan /hapus-akun.',
      'REST API untuk Aplikasi Mobile: autentikasi token Sanctum & API Key (X-API-KEY), manajemen profil & stream file privat, invoice pembayaran, ujian IA, dan signature request.',
    ],
    screenshots: [
      LspMkcWeb1,
      LspMkcWeb2,
      LspMkcWeb3,
      LspMkcWeb4,
      LspMkcWeb5,
      LspMkcWeb6,
    ],
    coverImage: LspMkcWeb1,
    team: [{ name: 'Tim Teh Developer' }],
    client: {
      name: 'LSP Manajemen Kewirausahaan Cerdas (LSP MKC)',
      url: 'https://lspmkc.or.id',
    },
  },

  // ── 3. IDN Paketku / IDN Package ──────────────────────────────────────────
  {
    title: 'IDN Paketku / IDN Package',
    slug: 'idn-package',
    category: 'Web Development',
    tagline: 'Sistem manajemen & pelacakan paket masuk untuk sekolah/asrama IDN Boarding School.',
    description:
      'Sistem manajemen dan pelacakan paket masuk untuk lingkungan sekolah/asrama (IDN Boarding School), terdiri dari aplikasi web frontend (untuk pengguna umum/guru, operator/satpam, dan admin) serta REST API backend.',
    techStack: [
      'TypeScript',
      'React 19',
      'Vite',
      'Tailwind CSS',
      'DaisyUI',
      'React Router',
      'TanStack Query',
      'Zustand',
      'NestJS 11',
      'TypeORM',
      'MySQL',
      'Passport.js (JWT)',
      'ExcelJS',
      'Docker',
    ],
    features: [
      'Autentikasi & Otorisasi Berbasis Role (RBAC): login email & password berbasis JWT dengan validasi tokenVersion untuk invalidasi sesi saat logout, serta proteksi role admin, operator, dan teacher.',
      'Halaman General (Pencarian & Statistik Paket): kartu statistik real-time (Total Paket, Diterima, Kantor Asrama, Pos Satpam) dengan auto-refresh 30 detik, filter kamar, status lokasi, dan pencarian.',
      'Dashboard Admin & Operasional Operator: grafik tren paket masuk 6 bulan terakhir (Area Chart interaktif), CRUD paket untuk Santri/Pegawai/manual, pilihan lokasi, foto kamera dengan kompresi otomatis, serta aksi massal.',
      'Manajemen Data Master (Admin): CRUD User, Rooms (kamar & lantai), Students (santri aktif, arsip, reset tahun ajaran), dan Employees (pegawai, divisi, posisi).',
      'Bulk Import Data: import massal data santri dan pegawai via file Excel (.xlsx) dengan pratinjau data serta ekspor/template berbasis ExcelJS & SheetJS.',
      'Antarmuka & Pengalaman Pengguna: desain responsif (desktop & mobile sidebar), tampilan tanggal & waktu real-time, serta dukungan tema Light Mode & Dark Mode.',
    ],
    screenshots: [
      IdnPack1,
      IdnPack2,
      IdnPack3,
      IdnPack4,
      IdnPack5,
      IdnPack6,
      IdnPack7,
    ],
    coverImage: IdnPack1,
    team: [{ name: 'Ibnu Muhadzdzib' }],
    client: {
      name: 'IDN Boarding School',
      url: 'https://idn.sch.id/',
    },
  },

  // ── 4. Bantuinonline ──────────────────────────────────────────────────────
  {
    title: 'Bantuinonline',
    slug: 'bantuinonline',
    category: 'Web Development',
    tagline: 'Platform internal digital agency untuk kelola order, project, dan resource.',
    description:
      'Bantuinonline adalah platform internal untuk membantu pengelolaan layanan digital dan proyek klien dalam lingkungan digital agency. Sistem dirancang untuk menghubungkan data customer/order, service, project, dan resource dalam satu sistem sehingga proses pengelolaan pekerjaan dapat dilakukan secara lebih terstruktur melalui dashboard administrasi.',
    techStack: ['PHP', 'Laravel 11', 'Blade', 'Tailwind CSS', 'JavaScript', 'Filament', 'MySQL'],
    features: [
      'Order Management – mencatat dan mengelola order beserta status dari customer',
      'Project Management – mengorganisasi pekerjaan tim berdasarkan layanan yang dipesan',
      'Service Management – data layanan sebagai referensi order dan pembuatan project',
      'Resource Management – mengelola sumber daya yang terhubung ke project',
      'Relational Database – struktur Customer → Order → Project → Service/Resource',
      'Admin Dashboard (Filament) – CRUD lengkap untuk semua data master',
    ],
    screenshots: [BantuinOnline1, BantuinOnline2, BantuinOnline3],
    coverImage: BantuinOnline1,
    team: [{ name: 'Masaid Fairus Trimarsongko' }],
    client: { name: 'Bantuinonline' },
  },

  // ── 5. Bantuinonline — Dashboard Manajemen Bisnis ─────────────────────────
  {
    title: 'Bantuinonline — Dashboard Manajemen Bisnis',
    slug: 'bantuinonline-dashboard',
    category: 'Web Development',
    tagline: 'Dashboard admin Filament untuk mengelola klien, pesanan, proyek, tugas, karyawan, invoice PDF, dan pembayaran.',
    description:
      'Bantuinonline adalah platform web untuk mengelola klien, pesanan, proyek, tugas, karyawan, invoice, pembayaran, dan review.',
    techStack: [
      'Laravel 12',
      'PHP 8.4',
      'Filament 5',
      'Livewire 4',
      'Tailwind CSS 4',
      'Vite 7',
      'MySQL',
      'DomPDF',
      'Spatie Laravel Permission',
    ],
    features: [
      'Dashboard admin',
      'Manajemen role dan permission',
      'CRUD order, proyek, tugas, dan karyawan',
      'Pelacakan status proyek dan pembayaran',
      'Pembuatan serta pengunduhan invoice PDF',
      'Upload aset proyek',
      'Notifikasi perubahan status',
      'Pencarian dan filter data',
      'Halaman profil dan pengaturan akun',
    ],
    screenshots: [
      BantuinonlineDashboard1,
      BantuinonlineDashboard2,
      BantuinonlineDashboard3,
      BantuinonlineDashboard4,
      BantuinonlineDashboard5,
    ],
    coverImage: BantuinonlineDashboard1,
    team: [{ name: 'Muhammad Zahir As-Sajjad' }],
    client: {
      name: 'PT. Bantuonline',
      url: 'https://www.linkedin.com',
    },
  },

  // ── 6. Web Marketing Yamazaki MYROTI (Disabled sementara: belum ada izin display) ──
  /*
  {
    title: 'Web Marketing Yamazaki MYROTI',
    slug: 'yamazaki-myroti',
    category: 'Web Development',
    tagline: 'Website marketing brand MYROTI dengan landing page & admin panel lengkap.',
    description:
      'Website marketing untuk brand MYROTI milik PT Yamazaki Indonesia, terdiri dari landing page publik dan admin panel untuk mengelola kontennya tanpa mengubah kode.',
    techStack: [
      'PHP',
      'Laravel 11',
      'Blade Template',
      'Tailwind CSS',
      'JavaScript',
      'jQuery',
      'AdminLTE',
      'DataTables',
      'Spatie Permission',
      'PostgreSQL',
      'Vite',
    ],
    features: [
      'Landing page: hero banner, katalog produk dengan pencarian, resep, profil pabrik, promo, wobbler, lokasi toko, dan video company',
      'Carousel interaktif pada hero banner, resep, dan foto factory (drag & klik)',
      'Akun customer: register dengan verifikasi email, login, lupa password, ganti password',
      'Admin panel: CRUD data master dengan upload gambar, pengaturan urutan tampil, dan status aktif/nonaktif',
      'Penjadwalan tanggal aktif dan nonaktif otomatis untuk promo dan wobbler',
      'Manajemen user, role, dan permission (hak akses per menu), daftar customer, serta konfigurasi SMTP email',
    ],
    screenshots: [Yamazaki1, Yamazaki2, Yamazaki3],
    coverImage: Yamazaki1,
    team: [{ name: 'Gaza Fathya Akhdan' }],
    client: {
      name: 'PT. Yamazaki',
      url: 'https://www.linkedin.com/company/yamazaki-indonesia',
    },
  },
  */

  // ── 7. Sistem Manajemen PKDBJ ─────────────────────────────────────────────
  {
    title: 'Sistem Manajemen PKDBJ',
    slug: 'manajemen-pkdbj',
    category: 'Web Development',
    tagline: 'Aplikasi web pengelolaan karyawan & operasional harian dengan dua peran.',
    description:
      'Aplikasi web untuk membantu pengelolaan data karyawan dan operasional harian PKDBJ, dengan dua peran (admin dan karyawan) yang masing-masing punya hak akses dan dashboard sendiri.',
    techStack: [
      'PHP',
      'Laravel 12',
      'Blade Template',
      'Tailwind CSS',
      'Alpine.js',
      'JavaScript',
      'Vite',
      'Laravel Breeze',
      'MySQL',
      'PHPUnit',
    ],
    features: [
      'Autentikasi (login/logout) dengan pemisahan akses dan pengalihan dashboard otomatis sesuai role',
      'Dashboard admin: ringkasan operasional dan navigasi ke manajemen karyawan, cuti, keuangan, penggajian',
      'Dashboard karyawan: absensi, pengajuan cuti, dan riwayat absensi serta status cuti',
      'Manajemen data karyawan (CRUD) meliputi NIP, posisi, nomor telepon, dan domisili',
      'Absensi masuk dan pulang dengan riwayat per karyawan',
      'Pengajuan cuti online dengan persetujuan atau penolakan oleh admin',
      'Manajemen keuangan: pencatatan pemasukan dan pengeluaran',
      'Penggajian: pencatatan data gaji, ubah status menjadi sudah dibayar, dan riwayat per karyawan',
    ],
    screenshots: [ManajemenDbj1, ManajemenDbj2],
    coverImage: ManajemenDbj1,
    team: [
      { name: 'Gaza Fathya Akhdan' },
      { name: 'Afsar Fakhri Hermadi' },
      { name: 'Abidal Farzan Rosyidi' },
    ],
    client: { name: 'PT. Dipuro Berkah Jaya' },
  },

  // ── 8. Desain Promosi Sosial Media ───────────────────────────────────────
  {
    title: 'Desain Promosi Sosial Media',
    slug: 'desain-promosi-kompak-teknik',
    category: 'Graphic Design',
    tagline: '49 konten desain feed & story untuk membangun brand reputation Kompak Teknik.',
    description:
      'Desain promosi untuk memberikan informasi dan penawaran pada produk yang di jual, mulai dari pay day sale, promo produk yang menarik, informasi terkait toko kepada konsumen. Dengan adanya desain promosi ini, dapat membangun brand reputation dan meningkatkan trust konsumen.',
    techStack: ['Figma', 'ChatGPT', 'Adobe Photoshop'],
    features: [
      '28 Design Feeds – materi pemasaran produk, penawaran spesial, dan informasi toko',
      '21 Story Instagram Design – pay day sale, penawaran spesial, dan informasi',
    ],
    screenshots: [KompakTeknik1, KompakTeknik2, KompakTeknik3],
    coverImage: KompakTeknik1,
    team: [{ name: 'Skrinsuttir Roziq' }],
    client: {
      name: 'Kompak Teknik',
      url: 'https://www.instagram.com/kompak.teknik/',
      isPrivate: true,
    },
  },

  // ── 9. Opt Digital – Electrician Local SEO Promotional Video ──────────────
  {
    title: 'Opt Digital – Electrician Local SEO Video',
    slug: 'opt-digital-seo',
    category: 'Video Editing',
    tagline: 'Short-form promotional video vertikal (9:16) untuk layanan Local SEO di Chicago, US.',
    description:
      'Video promosi digital marketing untuk Opt Digital yang berfokus pada layanan Local SEO dan peningkatan visibilitas bisnis electrician (teknisi listrik) di Google Search dan Google Maps untuk target pasar Chicago, Amerika Serikat. Dikemas dalam format short-form presenter-led marketing dengan motion graphics, animated typography, dynamic subtitles, dan alur storytelling konversi.',
    techStack: ['Adobe Premiere Pro', 'Adobe After Effects', 'Motion Graphics', 'Animated Typography'],
    features: [
      'Opening & Attention Hook – presenter menyampaikan peluang peringkat teratas Google untuk bisnis electrician dengan headline yang kuat',
      'Google Search & Maps Visualization – simulasi pencarian "Best electrician near me" dan animasi peta dengan location pin persaingan lokal',
      'Local SEO & Algorithm Update – narasi pembaruan sistem ranking Google Business Profile sebagai peluang bisnis yang bergerak lebih awal',
      'Case Study & Performance – studi kasus Jim di Chicago dengan visualisasi klaim 5 new customers dalam 70 days',
      'Promotional Offer & CTA – pesan jaminan "All your money back", visual No Ads, klaim potensi "$50,000+ per month", dan CTA "Click below"',
      'Visual & Editing – format vertikal 60 FPS, dynamic subtitles (highlight kuning), B-roll hitam putih, serta background tekstur minimalis',
    ],
    screenshots: [],
    videoSrc: OptDigitalVideo,
    videoSpecs: {
      format: 'MP4 (H.264 / AAC)',
      resolution: '736 × 1216 px',
      fps: '60 FPS',
      duration: '51,2 detik',
      orientation: 'Portrait / Vertical',
      language: 'English',
    },
    team: [{ name: 'Ibnu Muhadzdzib' }],
    client: {
      name: 'Opt Digital',
      url: 'https://optdigital.io/',
    },
  },

  // ── 10. UI/UX Web Learnio ─────────────────────────────────────────────────
  {
    title: 'UI/UX Web Learnio',
    slug: 'ui-ux-web-learnio',
    category: 'Desain UI/UX',
    tagline: 'Konsep desain UI/UX platform e-learning interaktif dengan gamifikasi, forum komunitas, dan sertifikasi.',
    description:
      'Learnio adalah konsep desain UI/UX platform e-learning interaktif yang dirancang untuk memudahkan pengguna mempelajari berbagai materi dan teknologi melalui kursus online. Platform ini menggabungkan fitur pembelajaran, komunitas diskusi, sistem pencapaian, dan sertifikasi dalam satu pengalaman belajar digital.',
    techStack: ['Figma'],
    features: [
      'Authentication – Desain halaman login, registrasi, login menggunakan Google dan Apple, lupa kata sandi, serta reset password',
      'Dashboard – Menampilkan sapaan pengguna, statistik aktivitas belajar, jumlah streak, poin, tingkatan pencapaian, serta progres pembelajaran',
      'Katalog Kursus – Berbagai pilihan kursus berdasarkan kategori dan tingkat kesulitan, dilengkapi fitur pencarian',
      'Detail Kursus – Informasi materi pembelajaran, deskripsi kursus, daftar topik, tingkat kesulitan, serta informasi pengajar',
      'Video Pembelajaran – Halaman akses materi video kursus serta fitur unduh video untuk belajar offline',
      'Forum Komunitas – Fitur diskusi antarpengguna untuk berbagi pertanyaan, pengalaman, dan pengetahuan berdasarkan kategori',
      'Leaderboard & Ranking – Peringkat pengguna berdasarkan perolehan poin dengan tingkatan Bronze, Silver, Gold, Platinum, Diamond, dan Emerald',
      'Gamification – Sistem poin, streak harian, level, dan pencapaian untuk meningkatkan motivasi dan konsistensi belajar',
      'Sistem Kuis – Halaman pengerjaan soal, pilihan jawaban, serta tampilan hasil pengerjaan untuk evaluasi pemahaman materi',
      'Sertifikat – Fitur pengambilan sertifikat setelah menyelesaikan kursus, dilengkapi formulir data pengguna dan sertifikat digital',
      'Manajemen Profil – Pengaturan informasi pribadi, foto profil, pengubahan kata sandi, serta pengelolaan informasi akun',
    ],
    screenshots: [
      Learnio1,
      Learnio2,
      Learnio3,
      Learnio4,
      Learnio5,
      Learnio6,
      Learnio7,
      Learnio8,
      Learnio9,
    ],
    coverImage: Learnio1,
    team: [{ name: 'Afsar Fakhri Hermadi' }],
    client: {
      name: 'Reyhan Nazera Rusmana',
      url: 'https://www.linkedin.com/in/reyhan-nazera-rusmana/',
    },
  },

  // ── 11. Undangan Pernikahan Digital – Suhaimy & Arni ─────────────────────
  {
    title: 'Undangan Pernikahan Digital – Suhaimy & Arni',
    slug: 'wedding-suhemy',
    category: 'Web Development',
    tagline: 'Website undangan pernikahan digital interaktif dengan generator link tamu & ucapan real-time.',
    description:
      "Website undangan pernikahan digital (Walimatul 'Urs) untuk Suhaimy & Arni dengan desain mobile-first, cover personalisasi nama tamu (?to=), musik latar nasyid otomatis, hitung mundur acara, integrasi peta lokasi, adab walimah, kado cashless, serta halaman generator link undangan WhatsApp.",
    techStack: [
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'JavaScript',
      'AOS',
      'Animate.css',
      'Google Apps Script',
      'Google Sheets',
      'Vercel',
    ],
    features: [
      'Cover Undangan Personalisasi – sambutan nama tamu otomatis dari query parameter (?to=), animasi daun berguguran (Canvas), serta transisi buka undangan ke halaman utama',
      'Generator Link Undangan (/generator.html) – input daftar nama tamu massal untuk membuat tautan undangan personal dan pesan WhatsApp siap kirim dengan satu klik salin',
      'Hitung Mundur & Detail Acara – countdown real-time menuju hari pernikahan, informasi Akad Nikah & Resepsi, serta tombol navigasi langsung ke Google Maps',
      'Kesan & Ucapan Pernikahan – formulir kehadiran dan ucapan tamu terintegrasi Google Apps Script & Google Sheets lengkap dengan paginasi',
      'Adab Walimah & Kado Cashless – panduan adab menghadiri walimah serta kartu informasi rekening dengan tombol salin nomor rekening otomatis',
      'Audio Nasyid Latar – pemutaran audio latar otomatis setelah interaksi pengguna dengan kontrol musik',
    ],
    screenshots: [
      WeddingSuhemy1,
      WeddingSuhemy2,
      WeddingSuhemy3,
      WeddingSuhemy4,
      WeddingSuhemy5,
      WeddingSuhemy6,
      WeddingSuhemy7,
      WeddingSuhemy8,
      WeddingSuhemy9,
    ],
    coverImage: WeddingSuhemy1,
    team: [{ name: 'Ibnu Muhadzdzib' }],
    client: {
      name: 'Rizwan Suhaimy Batubara',
    },
  },

  // ── 12. Undangan Pernikahan Digital – Farhan & Nina ──────────────────────
  {
    title: 'Undangan Pernikahan Digital – Farhan & Nina',
    slug: 'wedding-thorik',
    category: 'Web Development',
    tagline: 'Aplikasi web undangan pernikahan Vue 3 & GSAP dengan animasi sinematik dan generator WhatsApp.',
    description:
      'Website undangan pernikahan digital berbasis Vue 3, TypeScript, dan GSAP untuk Ibnu Farhan Thorik & Nina Fitriani. Dilengkapi animasi pembuka terkoordinasi, preload aset, dukungan filter acara (?e=akad / ?e=resepsi), ucapan tamu via Vercel Serverless & Google Sheets, serta halaman /generator untuk membuat tautan dan pesan WhatsApp per tamu.',
    techStack: [
      'TypeScript',
      'Vue 3',
      'Vue Router',
      'Vite',
      'GSAP',
      'Vercel Serverless',
      'Google Sheets API',
      'Google Auth Library',
    ],
    features: [
      'Preload & Animasi Pembuka GSAP – pemuatan aset kritis (useAssetReady), layar loading, cover arch, serta timeline GSAP yang mulus dengan dukungan prefers-reduced-motion',
      'Personalisasi Tamu & Filter Acara – sapaan tamu dinamis via query ?to= dan penyesuaian konten serta jadwal otomatis berdasarkan parameter ?e= (akad/resepsi)',
      'Generator Undangan (/generator) – pembuat tautan personal dan template pesan WhatsApp siap kirim yang terhubung langsung dengan data undangan',
      'Countdown & Jadwal Otomatis – hitung mundur dinamis menuju Akad Nikah, Resepsi, hingga status selesai dengan format waktu Asia/Jakarta (Intl.DateTimeFormat)',
      'Buku Tamu & RSVP Serverless (/api/comments) – integrasi Google Sheets melalui Vercel Serverless Function lengkap dengan validasi input, honeypot, dan rate limit',
      'Informasi Mempelai, Ayat & Doa, Amplop Digital & Pengiriman Kado – section modular yang dapat diaktifkan/dinonaktifkan dari satu sumber data terpusat',
    ],
    screenshots: [
      WeddingThorik1,
      WeddingThorik2,
      WeddingThorik3,
      WeddingThorik4,
      WeddingThorik5,
      WeddingThorik6,
      WeddingThorik7,
      WeddingThorik8,
      WeddingThorik9,
    ],
    coverImage: WeddingThorik1,
    team: [{ name: 'Ibnu Muhadzdzib' }],
    client: {
      name: 'Ibnu Farhan Thorik',
    },
  },
];

/** Lookup by slug (used in detail page) */
export const projectsData: Record<string, ProjectData> = Object.fromEntries(
  projectsList.map((p) => [p.slug, p]),
);
