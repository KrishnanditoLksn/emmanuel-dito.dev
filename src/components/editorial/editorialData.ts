export type Lang = "id" | "en";

export type SectionId =
  | "sec-about"
  | "sec-projects"
  | "sec-blog"
  | "sec-skills"
  | "sec-contact";

export interface EditorialProject {
  slug: string;
  kicker: string;
  title: string;
  subtitle: string;
  desc: string;
  year: string;
  stack: string;
  role: string;
  category: "python" | "kotlin";
  link: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  body: string;
  code?: string;
}

export interface EditorialArticle {
  meta: string;
  title: string;
  summary: string;
  sections: ArticleSection[];
}

export interface EditorialQuote {
  text: string;
  author: string;
}

export const editorialQuotes: Record<Lang, EditorialQuote[]> = {
  id: [
    { text: "Do what you love.", author: "Motto // 01" },
    { text: "Kesederhanaan adalah kecanggihan yang paling sulit dicapai.", author: "Leonardo da Vinci" },
    { text: "Kode yang baik dibaca seperti prosa yang rapi, bukan teka-teki.", author: "Prinsip Engineering" },
    { text: "Mulailah dari yang kecil, kirim lebih cepat, lalu perbaiki terus.", author: "Catatan Kerja" },
    { text: "Kualitas bukan kebetulan; ia lahir dari perhatian pada detail kecil.", author: "John Ruskin" },
    { text: "Buat sistemnya bekerja dulu, buat rapi, baru buat cepat.", author: "Kent Beck" },
    { text: "Desain yang jujur tidak berteriak—ia membiarkan isinya berbicara.", author: "Prinsip Swiss" },
    { text: "Belajar paling efektif terjadi saat kita membangun sesuatu yang nyata.", author: "Catatan Developer" },
    { text: "Konsistensi mengalahkan intensitas dalam jangka panjang.", author: "Prinsip Kerja" },
    { text: "Bangun hal yang bermanfaat, dan nikmati proses merancangnya.", author: "Manuel Dito" },
  ],
  en: [
    { text: "Do what you love.", author: "Motto // 01" },
    { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
    { text: "Good code reads like clean prose, not a puzzle.", author: "Engineering Principle" },
    { text: "Start small, ship early, and keep refining.", author: "Work Note" },
    { text: "Quality is never an accident; it is the result of careful effort.", author: "John Ruskin" },
    { text: "Make it work, make it right, make it fast.", author: "Kent Beck" },
    { text: "Honest design does not shout—it lets the content speak.", author: "Swiss Principle" },
    { text: "The best way to learn is to build something real.", author: "Developer Note" },
    { text: "Consistency beats intensity over the long run.", author: "Work Principle" },
    { text: "Build things that matter, and enjoy the craft along the way.", author: "Manuel Dito" },
  ],
};

export const editorialCopy = {
  id: {
    statusWork: "SIAP TERIMA PROYEK",
    btnShowAll: "LIHAT SEMUA",
    btnInvert: "GANTI TEMA",
    locationBadge: "YOGYAKARTA, ID — REMOTE",
    navAbout: "01 / TENTANG",
    navProjects: "02 / PROYEK",
    navJournal: "03 / CATATAN",
    navSkills: "04 / KEAHLIAN",
    navContact: "05 / CV & KONTAK",
    sec1Kicker: "BAGIAN 01 // PROFIL",
    sec1Title: "Tentang & Cara Kerja",
    updatedDec: "UPDATE DES 2026",
    heroHeadlineBefore: "Membuat aplikasi web & mobile yang ",
    heroHeadlineEm: "cepat",
    heroHeadlineAfter: ", rapi, dan enak dipakai.",
    heroQuote:
      "Saya Emmanuel Krishnandito (Manuel Dito), IT Engineer dan developer yang terbiasa membangun sistem dari awal—mulai dari backend API, aplikasi Android Kotlin, sampai infrastruktur server.",
    ctaProjects: "LIHAT PROYEK →",
    ctaCv: "UNDUH CV",
    dossierRoleLbl: "PERAN",
    dossierRoleVal: "IT Engineer, Backend & Mobile Dev",
    dossierStackLbl: "STACK UTAMA",
    dossierStackVal: "Kotlin, Golang, Python, Next.js, PHP",
    dossierLocLbl: "LOKASI",
    dossierLocVal: "Yogyakarta, Indonesia (Siap Remote)",
    dossierMailLbl: "EMAIL",
    sec2Kicker: "BAGIAN 02 // ARSIP",
    sec2Title: "Proyek Pilihan",
    sec2Hint: "KLIK PROYEK UNTUK DETAIL",
    filterAll: "SEMUA [04]",
    filterKotlin: "KOTLIN / MOBILE",
    filterPython: "PYTHON / ML",
    specYear: "TAHUN",
    specStack: "TEKNOLOGI",
    specRole: "PERAN",
    btnOpenRepo: "BUKA REPOSITORY ↗",
    sec3Kicker: "BAGIAN 03 // TULISAN",
    sec3Title: "Catatan Kerja",
    sec3Hint: "KLIK JUDUL UNTUK BACA",
    readMore: "BACA →",
    backJournal: "← KEMBALI",
    tocHeading: "DAFTAR ISI",
    sec4Kicker: "BAGIAN 04 // ALAT KERJA",
    sec4Title: "Kemampuan Teknis",
    sec4Hint: "YANG DIPAKAI SEHARI-HARI",
    cap0Title: "Bahasa Pemrograman",
    cap0Body:
      "Sehari-hari saya banyak menulis Kotlin untuk aplikasi Android serta Golang dan PHP saat mengerjakan layanan backend. Untuk urusan machine learning dan skrip olah data, Python jadi pilihan utama bersama TypeScript untuk web.",
    cap1Title: "Framework & Arsitektur",
    cap1Body:
      "Di sisi mobile saya terbiasa memakai Android SDK dengan pola MVVM, Retrofit, dan TensorFlow Lite. Untuk web dan API, saya memakai React, Next.js, Laravel, serta GraphQL agar alur data tetap rapi.",
    cap2Title: "Infrastruktur & Server",
    cap2Body:
      "Sebagai IT Engineer, saya juga menangani operasi jaringan, troubleshooting hardware, dan setup server Linux. Aplikasi dibungkus dengan Docker atau Firebase supaya proses rilis ke produksi tetap aman.",
    sec5Kicker: "BAGIAN 05 // DOKUMEN & KONTAK",
    sec5Title: "CV & Kontak",
    btnDownloadCv: "⬇ UNDUH CV.PDF",
    expTimeline: "RIWAYAT KERJA & PENDIDIKAN",
    sendMsgTitle: "KIRIM PESAN",
    lblEmail: "EMAIL ANDA",
    lblMessage: "PESAN",
    btnTransmit: "KIRIM →",
    msgPlaceholder: "Ceritakan singkat soal proyek atau kerja sama yang Anda cari...",
    sentNotice: "Aplikasi email Anda siap dibuka untuk mengirim pesan ke mrlaksana99@gmail.com.",
    footerTagline:
      "Portofolio dan catatan kerja Emmanuel Krishnandito—dibuat ringan, jelas, dan langsung ke intinya.",
    footerNav: "MENU",
    footerConnect: "TAUTAN",
    backTop: "↑ KE ATAS",
    footerCopy: "© 2026 MANUEL DITO",
    mottoKicker: "KATA MUTIARA",
    swipeHint: "GESER KARTU ↔",
  },
  en: {
    statusWork: "OPEN FOR WORK",
    btnShowAll: "SHOW ALL",
    btnInvert: "THEME",
    locationBadge: "YOGYAKARTA, ID — REMOTE",
    navAbout: "01 / ABOUT",
    navProjects: "02 / PROJECTS",
    navJournal: "03 / NOTES",
    navSkills: "04 / SKILLS",
    navContact: "05 / CV & CONTACT",
    sec1Kicker: "SECTION 01 // PROFILE",
    sec1Title: "About & How I Work",
    updatedDec: "UPDATED DEC 2026",
    heroHeadlineBefore: "Building ",
    heroHeadlineEm: "fast",
    heroHeadlineAfter: ", reliable web & mobile software.",
    heroQuote:
      "I am Emmanuel Krishnandito (Manuel Dito), an IT Engineer and developer focused on taking products from idea to production—covering backend APIs, Kotlin Android apps, and server operations.",
    ctaProjects: "SEE PROJECTS →",
    ctaCv: "DOWNLOAD CV",
    dossierRoleLbl: "ROLE",
    dossierRoleVal: "IT Engineer, Backend & Mobile Dev",
    dossierStackLbl: "CORE STACK",
    dossierStackVal: "Kotlin, Golang, Python, Next.js, PHP",
    dossierLocLbl: "LOCATION",
    dossierLocVal: "Yogyakarta, Indonesia (Remote Ready)",
    dossierMailLbl: "EMAIL",
    sec2Kicker: "SECTION 02 // ARCHIVE",
    sec2Title: "Selected Projects",
    sec2Hint: "CLICK A PROJECT FOR DETAILS",
    filterAll: "ALL [04]",
    filterKotlin: "KOTLIN / MOBILE",
    filterPython: "PYTHON / ML",
    specYear: "YEAR",
    specStack: "TECH STACK",
    specRole: "ROLE",
    btnOpenRepo: "OPEN REPOSITORY ↗",
    sec3Kicker: "SECTION 03 // WRITING",
    sec3Title: "Work Notes",
    sec3Hint: "CLICK AN ARTICLE TO READ",
    readMore: "READ →",
    backJournal: "← BACK",
    tocHeading: "CONTENTS",
    sec4Kicker: "SECTION 04 // TOOLKIT",
    sec4Title: "Technical Skills",
    sec4Hint: "DAILY DRIVERS",
    cap0Title: "Languages",
    cap0Body:
      "Most of my day-to-day code is written in Kotlin for Android apps, alongside Golang and PHP for backend services. For machine learning and data scripts I reach for Python, paired with TypeScript on the web.",
    cap1Title: "Frameworks & Architecture",
    cap1Body:
      "On mobile I build with the Android SDK, MVVM, Retrofit, and TensorFlow Lite. For web and APIs, I work with React, Next.js, Laravel, and GraphQL to keep data flows predictable.",
    cap2Title: "Infrastructure & Ops",
    cap2Body:
      "Working as an IT Engineer keeps me close to network operations, hardware troubleshooting, and Linux servers. Apps are packaged with Docker or Firebase for dependable deployments.",
    sec5Kicker: "SECTION 05 // RESUME & CONTACT",
    sec5Title: "CV & Contact",
    btnDownloadCv: "⬇ DOWNLOAD CV.PDF",
    expTimeline: "WORK & EDUCATION",
    sendMsgTitle: "SEND A MESSAGE",
    lblEmail: "YOUR EMAIL",
    lblMessage: "MESSAGE",
    btnTransmit: "SEND →",
    msgPlaceholder: "Tell me a bit about your project or what we could build together...",
    sentNotice: "Ready to open your email client to message mrlaksana99@gmail.com.",
    footerTagline:
      "Portfolio and engineering notes by Emmanuel Krishnandito—kept light, readable, and straight to the point.",
    footerNav: "MENU",
    footerConnect: "LINKS",
    backTop: "↑ BACK TO TOP",
    footerCopy: "© 2026 MANUEL DITO",
    mottoKicker: "DAILY QUOTES",
    swipeHint: "SWIPE / DRAG ↔",
  },
} as const;

export const editorialProjects: Record<Lang, EditorialProject[]> = {
  id: [
    {
      slug: "arxi-vinder",
      kicker: "PROYEK // 01",
      title: "Arxi.vinder",
      subtitle: "Sistem Rekomendasi Paper ArXiv",
      desc: "Sistem rekomendasi jurnal ilmiah berbasis Python yang memadukan algoritma Upper Confidence Bound (UCB) dan Content-Based Filtering agar peneliti lebih cepat menemukan paper relevan tanpa terjebak topik yang itu-itu saja.",
      year: "2025",
      stack: "Python, Machine Learning, UCB, NLP",
      role: "ML & Backend Developer",
      category: "python",
      link: "https://github.com/arxi-vinder/arxiv_mobile",
    },
    {
      slug: "ascipleus-cancer-detection",
      kicker: "PROYEK // 02",
      title: "Ascipleus Cancer Detection",
      subtitle: "Deteksi Dini Lesi Kulit di Android",
      desc: "Aplikasi Android untuk membantu deteksi dini kanker kulit. Pengguna cukup mengunggah foto lesi kulit untuk melihat hasil klasifikasi gambar beserta skor kepercayaannya langsung di perangkat.",
      year: "2025",
      stack: "Kotlin, TensorFlow Lite, Android SDK",
      role: "Mobile & ML Engineer",
      category: "kotlin",
      link: "https://github.com/KrishnanditoLksn/AslepsiusCancerDetection",
    },
    {
      slug: "culture-connect",
      kicker: "PROYEK // 03",
      title: "Culture Connect",
      subtitle: "Capstone Bangkit Academy 2024",
      desc: "Aplikasi rekomendasi kafe berbasis analisis mood pengguna. Menggabungkan machine learning untuk membaca suasana hati dengan Google Maps API untuk menyarankan tempat nongkrong lokal yang pas.",
      year: "2024",
      stack: "Kotlin, Retrofit, Google Maps API",
      role: "Mobile Development Cohort",
      category: "kotlin",
      link: "https://github.com/CultureConnect2024/CultureConnect-MD",
    },
    {
      slug: "ceritain-cerita",
      kicker: "PROYEK // 04",
      title: "Certain Cerita App",
      subtitle: "Platform Berbagi Cerita Komunitas",
      desc: "Aplikasi Android yang dibangun dalam 1 bulan untuk membaca dan mengunggah cerita komunitas. Dilengkapi autentikasi pengguna serta penyimpanan data real-time memakai Firebase dan pola MVVM.",
      year: "2024",
      stack: "Kotlin, Firebase Auth, Firestore, MVVM",
      role: "Android Developer",
      category: "kotlin",
      link: "https://github.com/KrishnanditoLksn/CeritainCerita",
    },
  ],
  en: [
    {
      slug: "arxi-vinder",
      kicker: "PROJECT // 01",
      title: "Arxi.vinder",
      subtitle: "ArXiv Research Paper Recommender",
      desc: "A Python paper recommender combining Upper Confidence Bound (UCB) with Content-Based Filtering so researchers can surface relevant ArXiv papers without getting stuck in narrow loops.",
      year: "2025",
      stack: "Python, Machine Learning, UCB, NLP",
      role: "ML & Backend Developer",
      category: "python",
      link: "https://github.com/arxi-vinder/arxiv_mobile",
    },
    {
      slug: "ascipleus-cancer-detection",
      kicker: "PROJECT // 02",
      title: "Ascipleus Cancer Detection",
      subtitle: "On-Device Skin Lesion Screening",
      desc: "An Android app built to support early skin cancer screening. Users upload a lesion photo and get an image classification prediction alongside a confidence score right on their phone.",
      year: "2025",
      stack: "Kotlin, TensorFlow Lite, Android SDK",
      role: "Mobile & ML Engineer",
      category: "kotlin",
      link: "https://github.com/KrishnanditoLksn/AslepsiusCancerDetection",
    },
    {
      slug: "culture-connect",
      kicker: "PROJECT // 03",
      title: "Culture Connect",
      subtitle: "Bangkit Academy 2024 Capstone",
      desc: "A mood-based cafe discovery app. It pairs sentiment analysis with the Google Maps API to match local spots to how the user is feeling.",
      year: "2024",
      stack: "Kotlin, Retrofit, Google Maps API",
      role: "Mobile Development Cohort",
      category: "kotlin",
      link: "https://github.com/CultureConnect2024/CultureConnect-MD",
    },
    {
      slug: "ceritain-cerita",
      kicker: "PROJECT // 04",
      title: "Certain Cerita App",
      subtitle: "Community Story-Sharing App",
      desc: "Built in one month, this Android app lets readers browse and publish community stories with Firebase authentication, Firestore storage, and clean MVVM architecture.",
      year: "2024",
      stack: "Kotlin, Firebase Auth, Firestore, MVVM",
      role: "Android Developer",
      category: "kotlin",
      link: "https://github.com/KrishnanditoLksn/CeritainCerita",
    },
  ],
};

export const editorialArticles: Record<Lang, EditorialArticle[]> = {
  id: [
    {
      meta: "CATATAN 01 • 12 DES 2026 • 6 MENIT BACA",
      title: "Menjaga Skema Prisma Tetap Rapi",
      summary:
        "Kebiasaan kecil soal relasi database, index, dan cara migrasi yang aman biar tidak bikin panik di server produksi.",
      sections: [
        {
          id: "art-s1",
          heading: "01. Kenapa Aturan Database Perlu Ketat",
          body: "Bug yang paling sering bikin pusing di aplikasi web biasanya muncul karena data di API dan database tidak sinkron. Menaruh aturan langsung di PostgreSQL lewat Prisma membantu menyaring data aneh sebelum sampai ke layar pengguna.",
        },
        {
          id: "art-s2",
          heading: "02. Soal Index dan Relasi",
          body: "Biasakan pasang @@index di kolom foreign key serta field yang sering dipakai untuk filter. Query bakal tetap enteng meskipun isi tabelnya sudah mulai penuh.",
          code: `model Project {\n  id        String   @id @default(cuid())\n  slug      String   @unique\n  published Boolean  @default(false)\n  @@index([published, createdAt])\n}`,
        },
        {
          id: "art-s3",
          heading: "03. Cara Aman Migrasi di Server",
          body: "Kalau ada perubahan yang menghapus kolom lama, kerjakan dalam dua langkah. Tambah kolom baru dan pindahkan datanya dulu, baru hapus kolom lama setelah semua container aplikasi selesai diperbarui.",
        },
      ],
    },
    {
      meta: "CATATAN 02 • 28 NOV 2026 • 5 MENIT BACA",
      title: "Kenapa Desain Web Buatan AI Terlihat Sama",
      summary:
        "Mengurangi hiasan berlebihan dan merapikan tipografi justru bikin portofolio terasa lebih jujur dan enak dibaca.",
      sections: [
        {
          id: "art-s1",
          heading: "01. Pola yang Terlalu Sering Diulang",
          body: "Banyak portofolio instan memakai resep yang persis sama: kartu warna mencolok, bayangan hitam tebal, dan font yang itu-itu lagi. Begitu dibuka, orang langsung menebak kalau halaman itu hasil template.",
        },
        {
          id: "art-s2",
          heading: "02. Cukup Garis 1px dan Huruf yang Jelas",
          body: "Menurunkan tebal garis ke 1px dan membatasi warna ke latar kertas, tinta gelap, plus satu warna aksen langsung mengubah suasana. Pembaca jadi lebih fokus ke isi daripada hiasannya.",
        },
        {
          id: "art-s3",
          heading: "03. Biarkan Proyeknya yang Bercerita",
          body: "Recruiter maupun sesama developer datang untuk melihat cara Anda memecahkan masalah. Desain yang bagus tidak menutupi isi, tapi membantu tulisan dan studi kasus lebih gampang dicerna.",
        },
      ],
    },
    {
      meta: "CATATAN 03 • 19 OKT 2026 • 8 MENIT BACA",
      title: "Deploy Docker Tanpa Bikin Web Mati",
      summary:
        "Cara ringkas mengatur Dockerfile multi-stage, healthcheck, dan reverse proxy untuk aplikasi full-stack.",
      sections: [
        {
          id: "art-s1",
          heading: "01. Mengecilkan Image Next.js",
          body: "Mengaktifkan output standalone di next.config.mjs bisa memangkas ukuran image dari lebih dari 1GB jadi di bawah 180MB. Proses kirim ke server dan restart pun jauh lebih singkat.",
        },
        {
          id: "art-s2",
          heading: "02. Cek Kesehatan Container",
          body: "Pastikan reverse proxy baru memindahkan trafik setelah endpoint /api/health membalas status 200 OK, jadi pengunjung tidak sempat melihat halaman error.",
          code: `HEALTHCHECK --interval=15s --timeout=3s \\\n  CMD wget -qO- http://localhost:3000/api/health || exit 1`,
        },
        {
          id: "art-s3",
          heading: "03. Mengatur Layanan Lewat Compose",
          body: "Menyatukan container aplikasi, PostgreSQL, dan reverse proxy dalam satu jaringan internal membuat port database tetap aman sekaligus gampang di-rollback kalau ada masalah.",
        },
      ],
    },
  ],
  en: [
    {
      meta: "NOTE 01 • DEC 12, 2026 • 6 MIN READ",
      title: "Keeping Prisma Schemas Clean",
      summary:
        "Practical habits for database relations, indexes, and safe migrations that will not break production.",
      sections: [
        {
          id: "art-s1",
          heading: "01. Why Strict Rules Help",
          body: "Some of the most frustrating bugs in web apps happen when API code and database tables drift apart. Enforcing constraints directly in PostgreSQL through Prisma catches bad data before it ever reaches the screen.",
        },
        {
          id: "art-s2",
          heading: "02. Indexes and Clear Relations",
          body: "Make it a habit to place @@index on foreign keys and columns you filter often. Queries stay snappy even as tables grow.",
          code: `model Project {\n  id        String   @id @default(cuid())\n  slug      String   @unique\n  published Boolean  @default(false)\n  @@index([published, createdAt])\n}`,
        },
        {
          id: "art-s3",
          heading: "03. Safe Production Migrations",
          body: "Split breaking changes into two steps. Add the new column and backfill existing rows first, then drop the old column once every app container has updated.",
        },
      ],
    },
    {
      meta: "NOTE 02 • NOV 28, 2026 • 5 MIN READ",
      title: "Why Most AI-Generated UIs Look the Same",
      summary:
        "Trimming heavy shadows and letting clean typography breathe makes a developer portfolio feel far more genuine.",
      sections: [
        {
          id: "art-s1",
          heading: "01. Repeating the Same Recipe",
          body: "Plenty of quick-generated portfolios lean on identical tricks: loud neon cards, chunky black shadows, and the same fonts. Visitors can spot the template within seconds.",
        },
        {
          id: "art-s2",
          heading: "02. 1px Lines and Honest Type",
          body: "Dropping borders down to 1px and sticking to paper, dark ink, and one accent color changes the tone right away. Readers pay attention to the words instead of the decoration.",
        },
        {
          id: "art-s3",
          heading: "03. Let the Work Lead",
          body: "Recruiters and engineers visit to see how you solve problems. Good layout stays out of the way so your writing and case studies are effortless to read.",
        },
      ],
    },
    {
      meta: "NOTE 03 • OCT 19, 2026 • 8 MIN READ",
      title: "Docker Deploys Without Downtime",
      summary:
        "A straightforward setup for multi-stage Dockerfiles, healthchecks, and reverse proxies.",
      sections: [
        {
          id: "art-s1",
          heading: "01. Shrinking the Next.js Image",
          body: "Turning on standalone output in next.config.mjs trims production images from over 1GB down to under 180MB, making server pulls and restarts noticeably quicker.",
        },
        {
          id: "art-s2",
          heading: "02. Healthchecks Before Switching Traffic",
          body: "Have your reverse proxy wait for a 200 OK from /api/health before sending visitors to the new container.",
          code: `HEALTHCHECK --interval=15s --timeout=3s \\\n  CMD wget -qO- http://localhost:3000/api/health || exit 1`,
        },
        {
          id: "art-s3",
          heading: "03. Keeping Services Tidy with Compose",
          body: "Running the app, PostgreSQL, and proxy on one internal network keeps database ports private and makes rolling back a bad release straightforward.",
        },
      ],
    },
  ],
};
