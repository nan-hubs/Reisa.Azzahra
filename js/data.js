/* =========================================================
   DATA PORTOFOLIO — RAISA AZZAHRA (9 HALAMAN)
   Format Folder Assets: HANYA assets/foto/ dan assets/audio/
   ========================================================= */

const PORTFOLIO_DATA = {
  audio: {
    bgm: "assets/audio/backsound minecraft.mp3",
    sfx: {
      start: "assets/audio/minecraft-click-menu start.mp3",
      transition: "assets/audio/book page.mp3",
      click: "assets/audio/minecraft-click-menu start.mp3",
      hover: "assets/audio/amentis step.ogg",
      pop: "assets/audio/minecraft pic up item.mp3",
      open: "assets/audio/shulker box minecraft.mp3",
      copy: "assets/audio/orb minecraft.mp3",
      // Opsional tambahan (kalau belum ada file-nya, otomatis pakai suara synth/fallback)
      jump: "assets/audio/minecraft pic up item.mp3",
      video: "assets/audio/shulker box minecraft.mp3"
    }
  },

  /* ---------- DAFTAR ISI (KLIK LANGSUNG LOMPAT KE HALAMAN) ---------- */
  toc: [
    { num: "01", label: "Cover", tag: "START", target: 0 },
    { num: "02", label: "Tentang Saya", tag: "PROFIL", target: 2 },
    { num: "03", label: "Keahlian & Aplikasi", tag: "SKILLS", target: 3 },
    { num: "04", label: "Pengalaman", tag: "ORG", target: 4 },
    { num: "05", label: "Prestasi", tag: "AWARDS", target: 5 },
    { num: "06", label: "Karya & Kreasi", tag: "GALERI", target: 6 },
    { num: "07", label: "Video Proyek", tag: "VIDEO", target: 7 },
    { num: "08", label: "Penutup & Kontak", tag: "KONTAK", target: 8 }
  ],

  tools: [
    {
      name: "CANVA",
      short: "Canva",
      stars: 4,
      tilt: "-6deg",
      bg: "linear-gradient(135deg, #00c4cc, #7d2ae8)",
      icon: "assets/foto/tool-canva.jpg"
    },
    {
      name: "ALIGHT MOTION",
      short: "AM",
      stars: 2,
      tilt: "3deg",
      bg: "linear-gradient(135deg, #071926, #0f6b5c)",
      icon: "assets/foto/tool-alight-motion.jpg"
    },
    {
      name: "CAPCUT",
      short: "CC",
      stars: 4,
      tilt: "7deg",
      bg: "linear-gradient(135deg, #111111, #383838)",
      icon: "assets/foto/tool-capcut.png"
    },
    {
      name: "CLIP STUDIO",
      short: "CSP",
      stars: 2,
      tilt: "-5deg",
      bg: "linear-gradient(135deg, #d8d8d8, #6b6b6b)",
      icon: "assets/foto/tool-clip-studio.jpg"
    },
    {
      name: "IBIS PAINT",
      short: "ibis",
      stars: 4,
      tilt: "5deg",
      bg: "linear-gradient(135deg, #1b4d89, #e84393)",
      icon: "assets/foto/tool-ibis-paint.jpg"
    }
  ],

  /* ---------- PENGALAMAN (SLIDE 5) ---------- */
  experience: {
    photos: [
      {
        title: "Presentasi & Kegiatan Kelas English Club",
        desc: "Memandu sesi diskusi dan koordinasi program kerja ekstrakurikuler English Club.",
        src: "assets/foto/exp-1.jpg"
      },
      {
        title: "Kebersamaan Anggota English Club",
        desc: "Dokumentasi kegiatan bersama pengurus dan anggota ekstrakurikuler.",
        src: "assets/foto/exp-2.jpg"
      },
      {
        title: "Prestasi & Publikasi Tim",
        desc: "Momen kolaborasi lomba literasi dan dokumentasi karya tim sekolah.",
        src: "assets/foto/exp-3.jpg"
      },
      {
        title: "Tim Ekstrakurikuler Jurnalistik",
        desc: "Kerja sama tim dalam liputan, dokumentasi, dan publikasi kegiatan sekolah.",
        src: "assets/foto/exp-4.jpg"
      }
    ],
    notes: [
      {
        title: "ENGLISH CLUB",
        pinColor: "#4cd94c",
        tilt: "-1.8deg",
        points: [
          "Memimpin dan mengoordinasikan kegiatan ekstrakurikuler.",
          "Mengembangkan ide kegiatan dan program kerja.",
          "Berkoordinasi dengan anggota untuk menjalankan kegiatan."
        ]
      },
      {
        title: "JURNALISTIK",
        pinColor: "#ffd426",
        tilt: "2.4deg",
        points: [
          "Terlibat dalam koordinasi dan pelaksanaan kegiatan organisasi.",
          "Bekerja sama dalam mendukung kegiatan jurnalistik dan publikasi.",
          "Mengembangkan kemampuan komunikasi, kerja tim, dan tanggung jawab."
        ]
      }
    ]
  },

  achievements: [
    {
      title: "Juara 1 — Komik FLS3N tingkat SMA/MA se-Kota Banjar",
      desc: "Apresiasi untuk karya komik yang memadukan cerita dan kreativitas visual."
    },
    {
      title: "Juara 2 — Desain Poster FLS3N tingkat SMA/MA se-Kota Banjar",
      desc: "Mengolah ide menjadi desain poster yang menarik dan mudah dipahami."
    },
    {
      title: "Juara 3 — Lomba Desain Grafis tingkat SMA Wilayah 13 Nawasenatilas",
      desc: "Berkompetisi di tingkat wilayah melalui karya desain grafis."
    },
    {
      title: "Juara 1 — Poster Frame OSIS Banjar",
      desc: "Karya poster mendapat apresiasi tertinggi dalam ajang OSIS Banjar."
    },
    {
      title: "Juara Favorit — Lomba Poster XTENTION UGM tingkat nasional",
      desc: "Menjadi pilihan favorit melalui karya poster di kompetisi nasional."
    },
    {
      title: "Peserta Terpilih — Video Konten Literasi Kota Banjar",
      desc: "Video literasi terpilih untuk mewakili kreativitas konten Kota Banjar."
    },
    {
      title: "Juara 2 — Lomba Mini Vlog RSU Banjar Patroman",
      desc: "Merangkai ide dan cerita menjadi mini vlog yang berkesan."
    },
    {
      title: "Juara 1 — Konten Kreator Pentas PAI tingkat SMA Kota Banjar",
      desc: "Meraih posisi pertama lewat karya konten kreatif di Pentas PAI."
    },
    {
      title: "Juara 2 — Lomba Konten Kreator Kota Banjar (Bank Indonesia)",
      desc: "Mengembangkan gagasan menjadi konten kreatif dalam kompetisi Kota Banjar."
    },
    {
      title: "Juara 2 Mata Lomba Sosiologi — FISEMA Institut Pertanian Bogor (IPB) tingkat nasional",
      desc: "Menguji pemahaman sosiologi dalam kompetisi tingkat nasional."
    },
    {
      title: "Juara Harapan 3 — Bidang Geografi, Banjar Science Olympiade 2025",
      desc: "Mencapai prestasi di bidang geografi pada ajang sains tahun 2025."
    }
  ],

  posters: [
    {
      title: "Taat Aturan Perundang-undangan",
      category: "POSTER DESAIN",
      desc: "Poster edukasi tentang pentingnya menaati peraturan demi masyarakat yang tertib dan adil.",
      src: "assets/foto/poster-taat-aturan.jpg"
    },
    {
      title: "Citra Budaya Kota Banjar",
      category: "POSTER DESAIN",
      desc: "Poster ilustrasi yang mengangkat budaya, sejarah, dan ikon Kota Banjar.",
      src: "assets/foto/poster-citra-budaya-kota-banjar.jpg"
    },
    {
      title: "Hold On To Our Home",
      category: "POSTER DESAIN",
      desc: "Ilustrasi kampanye lingkungan: Every small action holds the future of our home.",
      src: "assets/foto/poster-hold-on-to-our-home.jpg"
    },
    {
      title: "Dari Kebiasaan Sehat Muncul Generasi Hebat",
      category: "POSTER DESAIN",
      desc: "Poster edukasi tujuh kebiasaan sehat untuk membangun generasi yang lebih baik.",
      src: "assets/foto/poster-kebiasaan-sehat.jpg"
    },
    {
      title: "Cinta Produk Lokal, Bangga Budaya Asal",
      category: "POSTER DESAIN",
      desc: "Poster kampanye kecintaan terhadap produk lokal dan pelestarian budaya daerah.",
      src: "assets/foto/poster-cinta-produk-lokal.jpg"
    },
    {
      title: "Lentera Digital",
      category: "POSTER DESAIN",
      desc: "Poster literasi digital tentang pendampingan, batasan layar, dan prestasi digital.",
      src: "assets/foto/poster-lentera-digital.jpg"
    }
  ],

  creatives: [
    {
      title: "Mimpi Tidak Bisa Ditunda",
      category: "KOMIK DIGITAL",
      desc: "Komik tentang kebiasaan menunda mimpi karena terlalu banyak bermain ponsel.",
      src: "assets/foto/komik-kebiasaan-gadget.jpg",
      layout: ""
    },
    {
      title: "Hai Hai Hai Akurae",
      category: "KONTEN VIDEO / REELS",
      desc: "Karya video pendek / mini vlog kreatif.",
      src: "assets/foto/reel-hai-hai-akurae.png",
      layout: ""
    },
    {
      title: "Satu Dari: Edukasi Kesehatan Mental",
      category: "KONTEN VIDEO / REELS",
      desc: "Konten edukasi tentang kesehatan mental dengan informasi dari WHO.",
      src: "assets/foto/reel-satu-dari-kesehatan-mental.png",
      layout: ""
    },
    {
      title: "Jebakan Tsundoku: Lembar Pertama",
      category: "FILM PENDEK",
      desc: "A Film by Raisa Azzahra — karya video literasi dan sinematografi.",
      src: "assets/foto/film-jebakan-tsundoku.jpg",
      layout: "is-wide"
    },
    {
      title: "Dongeng Sangkuriang: Dua Bahasa",
      category: "ILUSTRASI BUKU",
      desc: "Sampul dongeng Sangkuriang dalam bahasa Sunda dan Indonesia, dilengkapi audio.",
      src: "assets/foto/dongeng-sangkuriang.jpg",
      layout: "is-square"
    }
  ],

  /* ---------- VIDEO PROYEK (SLIDE 8) ----------
     - videoSrc: isi path video lokal di assets/video
     - externalUrl: isi link YouTube/IG/Drive jika ingin dibuka di tab baru
     - Jika keduanya kosong, tombol Putar membuka pratinjau penuh di Lightbox */
  videoProjects: [
    {
      pill: "SHORT FILM",
      pillTheme: "blue",
      stat: "95%",
      title: "Jebakan Tsundoku: Lembar Pertama",
      shortDesc: "Film pendek literasi dengan arahan visual & editing sinematik.",
      fileName: "PRATINJAU_PROYEK.MP4",
      thumb: "assets/foto/film-jebakan-tsundoku.jpg",
      videoSrc: "assets/video/pratinjau-proyek.mp4",
      externalUrl: ""
    },
    {
      pill: "MINI VLOG",
      pillTheme: "green",
      stat: "90%",
      title: "Hai Hai Hai Akurae",
      shortDesc: "Pacing storytelling kreatif, transisi dinamis & audio sync.",
      fileName: "PRATINJAU_PROYEK.MP4",
      thumb: "assets/foto/reel-hai-hai-akurae.png",
      videoSrc: "assets/video/pratinjau-proyek.mp4",
      externalUrl: ""
    },
    {
      pill: "EDUKASI REELS",
      pillTheme: "sky",
      stat: "85%",
      title: "Satu Dari — Kesehatan Mental",
      shortDesc: "Konten reels edukatif berbasis data WHO dengan tipografi jelas.",
      fileName: "PRATINJAU_PROYEK.MP4",
      thumb: "assets/foto/reel-satu-dari-kesehatan-mental.png",
      videoSrc: "assets/video/pratinjau-proyek.mp4",
      externalUrl: ""
    }
  ]
};