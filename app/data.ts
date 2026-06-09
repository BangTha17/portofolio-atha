// app/data.ts

// 1. Teks Terjemahan Statis Komponen Web
export const translations = {
  id: {
    nav: {
      about: "Tentang",
      skills: "Keahlian",
      portfolio: "Portofolio",
      experience: "Pengalaman",
      contact: "Kontak",
    },
    about: {
      badge: "Mahasiswa Teknik Informatika (Smstr 8)",
      title1: "Atha Zainum",
      title2: "Muttaqin.",
      desc: "Fokus dalam rekayasa perangkat lunak dan pembuatan antarmuka web yang bersih. Menyelaraskan logika pemrograman Teknik Informatika dengan estetika visual monokrom yang elegan.",
      btnContact: "Hubungi Saya",
      btnWorks: "Lihat Karya",
      photoLabel: "Foto Atha",
    },
    skills: {
      subtitle: "Keahlian Utama",
      title: "Kemampuan & Progres",
    },
    portfolio: {
      subtitle: "Portofolio",
      title: "Karya Teknik Informatika & Desain",
      all: "Semua",
      web: "Website",
      design: "Desain",
      viewProject: "Lihat Hasil Projek",
      previewDesign: "Buka Pratinjau Desain",
      previewBtn: "Preview Gambar",
    },
    experience: {
      subtitle: "Riwayat Magang & Kerja",
      title: "Pengalaman Kerja",
    },
    contact: {
      subtitle: "Hubungi Saya",
      title: "Mari Terhubung & Berkolaborasi",
      desc: "Silakan pilih platform andalan kamu di bawah ini untuk berdiskusi langsung mengenai projek atau penawaran kerja.",
      waDesc: "Chat secara instan",
      igDesc: "Lihat update visual & video",
      liDesc: "Koneksi profesional & CV",
      emailDesc: "Kirim email langsung",
    },
  },
  en: {
    nav: {
      about: "About",
      skills: "Skills",
      portfolio: "Portfolio",
      experience: "Experience",
      contact: "Contact",
    },
    about: {
      badge: "Informatics Engineering Student (Semester 8)",
      title1: "Atha Zainum",
      title2: "Muttaqin.",
      desc: "Focused on software engineering and crafting clean web interfaces. Aligning the programming logic of Informatics Engineering with an elegant monochrome visual aesthetic.",
      btnContact: "Contact Me",
      btnWorks: "View Works",
      photoLabel: "Atha's Photo",
    },
    skills: {
      subtitle: "Core Capabilities",
      title: "Skills & Progress",
    },
    portfolio: {
      subtitle: "Portfolio",
      title: "Informatics & Design Works",
      all: "All",
      web: "Website",
      design: "Design",
      viewProject: "View Live Project",
      previewDesign: "Open Design Preview",
      previewBtn: "Preview Image",
    },
    experience: {
      subtitle: "Internship & Work History",
      title: "Work Experience",
    },
    contact: {
      subtitle: "Contact Me",
      title: "Let's Connect & Collaborate",
      desc: "Please choose your preferred platform below to discuss projects or job opportunities directly.",
      waDesc: "Chat instantly",
      igDesc: "Check visual & video updates",
      liDesc: "Professional connection & CV",
      emailDesc: "Send a direct email",
    },
  },
};

// 2. Data Tingkat Keahlian (Persentase)
export const skillsData = [
  {
    nameId: "Next.js (Menengah)",
    nameEn: "Next.js (Intermediate)",
    percentage: 70,
  },
  {
    nameId: "Tailwind CSS (Menengah)",
    nameEn: "Tailwind CSS (Intermediate)",
    percentage: 75,
  },
  {
    nameId: "Bootstrap (Menengah)",
    nameEn: "Bootstrap (Intermediate)",
    percentage: 70,
  },
  {
    nameId: "PHP Native (Menengah)",
    nameEn: "Native PHP (Intermediate)",
    percentage: 65,
  },
  {
    nameId: "MySQL (Menengah)",
    nameEn: "MySQL (Intermediate)",
    percentage: 70,
  },
  { nameId: "Figma (Dasar)", nameEn: "Figma (Basic)", percentage: 45 },
  {
    nameId: "Adobe Photoshop (Dasar)",
    nameEn: "Adobe Photoshop (Basic)",
    percentage: 50,
  },
  {
    nameId: "Canva (Menengah)",
    nameEn: "Canva (Intermediate)",
    percentage: 75,
  },
  {
    nameId: "CapCut (Menengah)",
    nameEn: "CapCut (Intermediate)",
    percentage: 70,
  },
];

// 3. Data Portofolio Projek
export const portfolioData = [
  {
    id: 1,
    title: "PT Bintang Buana Unggul",
    category: "website",
    descId:
      "Website profil perusahaan resmi yang responsif, interaktif, ringan, dan informatif.",
    descEn:
      "Official company profile website that is responsive, interactive, lightweight, and informative.",
    tech: "HTML, Tailwind CSS, JavaScript",
    link: "https://www.ptbintangbuanaunggul.com/",
  },
  {
    id: 2,
    title: "PT Jaya Perkasa Engitech",
    category: "website",
    descId:
      "Platform web industrial engineering modern dengan performa tinggi dan rendering cepat.",
    descEn:
      "Modern industrial engineering web platform with high performance and rapid rendering.",
    tech: "Next.js, Tailwind CSS",
    link: "https://jayaperkasaengitech.com/",
  },
  {
    id: 3,
    title: "Instagram Feed Design - Momia Dessert",
    category: "design",
    descId:
      "Desain konten feed bulanan dengan palet warna pastel untuk meningkatkan interaksi audiens.",
    descEn:
      "Monthly feed content design with a pastel color palette to increase audience engagement.",
    tech: "Canva", // <--- Ubah jadi Canva
    image:
      "/design-momia.jpg",
  },
  {
    id: 4,
    title: "Instagram Feed Design - Vimma Collective",
    category: "design",
    descId:
      "Desain konten feed instagram untuk ucapan maulid nabi dengan warna branding masing-masing klien. ",
    descEn:
      "Instagram feed content design for Prophet Muhammad's birthday greeting with each client's branding colors.",
    tech: "Canva", // <--- Ubah jadi Canva
    image:
      "/design-vimma.jpg",
  },
];

// 4. Data Riwayat Kerja & Magang
export const experienceData = [
  {
    company: "Momia Dessert",
    roleId: "Magang Desain Grafis & Pemasaran",
    roleEn: "Graphic Designer & Marketing Intern",
    periodId: "Apr 2026 – Jul 2026",
    periodEn: "Apr 2026 – Jul 2026",
    tasksId: [
      "Mendesain feeds dan story Instagram yang menarik untuk memperkuat identitas merek.",
      "Mengambil, mengedit, dan memproduksi konten video kreatif untuk Instagram Reels.",
      "Mengatur dan merencanakan lini masa serta jadwal posting konten media sosial.",
      "Menentukan strategi event promo dan sukses meluncurkan pengumuman via Instagram.",
    ],
    tasksEn: [
      "Designed engaging social media feeds and Instagram stories to strengthen brand identity.",
      "Captured, edited, and produced creative video contents for Instagram Reels.",
      "Managed and planned social media content posting timelines and schedules.",
      "Strategized promotional events and successfully launched announcements via Instagram.",
    ],
  },
  {
    company: "Stevsoft",
    roleId: "Magang Pengembang Frontend",
    roleEn: "Frontend Developer Intern",
    periodId: "Jul 2025 – Nov 2025",
    periodEn: "Jul 2025 – Nov 2025",
    tasksId: [
      "Membantu staf IT utama dalam pemeliharaan sistem keamanan dan website.",
      "Menangani pembaruan sistem berkala dan perbaikan bug dasar.",
      "Mengembangkan fungsionalitas frontend menggunakan HTML, CSS (Bootstrap), dan JavaScript.",
      "Membuat prototipe website mandiri sebagai bagian dari penugasan pengembangan antarmuka.",
    ],
    tasksEn: [
      "Assisted main IT staff in system and website maintenance.",
      "Handled system updates and basic bug fixing.",
      "Developed frontend websites using HTML, CSS (Bootstrap), and JavaScript.",
      "Created simple websites independently as part of frontend development tasks.",
    ],
  },
  {
    company: "Vimma Collective",
    roleId: "Magang Konten Kreatif",
    roleEn: "Creative Content Intern",
    periodId: "Jul 2025 – Nov 2025",
    periodEn: "Jul 2025 – Nov 2025",
    tasksId: [
      "Membantu proses dokumentasi produk foto dan produksi video periklanan klien.",
      "Mendesain grafis aset feed Instagram dan materi promosi visual untuk kebutuhan klien.",
      "Mengatur jadwal perilisan konten (*content scheduling*) dan mengelola lini masa publikasi.",
    ],
    tasksEn: [
      "Assisted in product photoshoot and advertising video production.",
      "Designed Instagram feed and promotional content for clients.",
      "Managed content scheduling and posting timeline.",
    ],
  },
  {
    company: "SMPIT Global Prima Islamic School",
    roleId: "Instruktur Ekstrakurikuler IT",
    roleEn: "IT Extracurricular Instructor",
    periodId: "Okt 2024 – Jul 2025",
    periodEn: "Oct 2024 – Jul 2025",
    tasksId: [
      "Mengajar siswa sekolah menengah mengenai dasar rekayasa web (HTML, CSS, dan JavaScript).",
      "Menyusun modul koding dasar dan memandu praktik pembuatan projek mikro bagi pemula.",
      "Membimbing siswa membangun kerangka berpikir logis melalui pembuatan antarmuka web sederhana.",
    ],
    tasksEn: [
      "Instructed junior high school students on foundational web development technologies (HTML, CSS, and JavaScript).",
      "Developed introductory coding lessons and created hands-on micro-projects for tech beginners.",
      "Guided students in building logic-driven mindsets and designing their very first web interfaces.",
    ],
  },
  {
    company: "New Concept English Education Centre",
    roleId: "Staf Administrasi Kursus",
    roleEn: "Course Administrative Staff",
    periodId: "Jun 2020 – Sekarang",
    periodEn: "Jun 2020 – Present",
    tasksId: [
      "Mengelola pendaftaran siswa baru, memproses berkas registrasi, dan merapikan basis data siswa.",
      "Mencatat, memvalidasi, dan menginput data transaksi pembayaran iuran bulanan siswa secara akurat.",
      "Memantau absensi kehadiran harian siswa serta mengoordinasikan logistik operasional kelas.",
      "Melayani sesi konsultasi dengan wali murid terkait pertanyaan administrasi dan laporan belajar.",
      "Melakukan rekapitulasi keuangan tutup buku akhir bulan dan pembukuan umum.",
    ],
    tasksEn: [
      "Managed new student enrollments, processed registrations, and maintained structural student databases.",
      "Recorded, validated, and logged monthly student tuition fee payments accurately.",
      "Monitored daily student attendance records and coordinated administrative logistics.",
      "Conducted consultative sessions with parents and guardians regarding student inquiries and academic updates.",
      "Executed end-of-month financial closing and general bookkeeping tasks.",
    ],
  },
];
