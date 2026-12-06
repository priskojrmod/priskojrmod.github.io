/* =====================================================================
   SITE.JS : kontak, menu, dan semua label tombol/judul.
   Teks dua bahasa ditulis { id: "...", en: "..." }.
   Kalau cuma ditulis "teks biasa", teks itu dipakai di kedua bahasa.
   ===================================================================== */
window.SITE = {
  brand: "Dzerofour Project",
  author: "Prisko Jr Mod",
  url: "https://priskojrmod.github.io/",

  // Kontak. Ganti di sini saja, semua tombol ikut berubah.
  whatsapp: "62895609621497",
  facebook: "https://www.facebook.com/priskojrmod",
  github: "https://github.com/priskojrmod",

  // Penghitung pengunjung (muncul di footer).
  counter: { enabled: true, url: "https://priskojrmod.github.io/", baseCount: 0 },

  // Menu atas. page = nilai data-page di <body>.
  nav: [
    { page: "home", href: "index.html", label: "Home" },
    { page: "progress", href: "progress.html", label: { id: "Progres", en: "Progress" } },
    { page: "competitions", href: "competitions.html", label: { id: "Kompetisi", en: "Competitions" } },
    { page: "showcase", href: "showcase.html", label: "Showcase" },
    { page: "database", href: "database.html", label: "Database ID" },
    { page: "tools", href: "tools.html", label: "Tools" }
  ],

  home: {
    kicker: "PES 2017 · Patch 1.0 · Overhaul Edition",
    press: { id: "Lihat progres patch", en: "See patch progress" },
    secondary: { id: "Lihat menu baru", en: "See the new menus" },
    statusLabel: { id: "Status", en: "Status" },
    statusSoon: { id: "Dalam pengerjaan · tahap uji tester", en: "In development · tester stage" },
    overall: { id: "Modul selesai", en: "Modules done" },
    dockTitle: { id: "Jelajahi", en: "Explore" },
    dock: [
      { page: "progress", href: "progress.html", kicker: { id: "Patch 1.0", en: "Patch 1.0" }, title: { id: "Progres", en: "Progress" }, image: "assets/img/showcase/thumb/lg-hub.jpg" },
      { page: "competitions", href: "competitions.html", kicker: { id: "92 kompetisi", en: "92 competitions" }, title: { id: "Kompetisi", en: "Competitions" }, image: "assets/img/showcase/thumb/ucl-table.jpg" },
      { page: "showcase", href: "showcase.html", kicker: { id: "Menu Overhaul", en: "Overhaul menus" }, title: "Showcase", image: "assets/img/showcase/thumb/main-competition.jpg" },
      { page: "database", href: "database.html", kicker: { id: "Cari & salin", en: "Search & copy" }, title: "Database ID", image: "assets/img/showcase/thumb/ml-squad.jpg" },
      { page: "tools", href: "tools.html", kicker: "Prisko Jr Mod", title: "Tools", image: "assets/img/face-3d.jpg" }
    ],
    updatesTitle: { id: "Update terbaru", en: "Latest updates" },
    nextTitle: { id: "Sedang dikerjakan", en: "Now in progress" },
    toolsTitle: { id: "Tools modding PES 2017", en: "PES 2017 modding tools" },
    toolsText: { id: "Dibuat sendiri oleh Prisko Jr Mod, dipakai langsung untuk membangun Dzerofour Patch.", en: "Made in-house by Prisko Jr Mod and used to build Dzerofour Patch itself." }
  },

  ui: {
    lang: { id: "EN", en: "ID" },
    langTitle: { id: "Switch to English", en: "Ganti ke Bahasa Indonesia" },
    menu: "Menu",
    back: { id: "Kembali", en: "Back" },
    home: "Home",
    notFound: { id: "Tool ini tidak ditemukan.", en: "This tool could not be found." },
    close: { id: "Tutup", en: "Close" },
    prev: { id: "Sebelumnya", en: "Previous" },
    next: { id: "Berikutnya", en: "Next" },
    all: { id: "Semua", en: "All" },
    updatedOn: { id: "Angka per", en: "Figures as of" },
    sample: { id: "Data contoh", en: "Sample data" },

    status: {
      done: { id: "Selesai", en: "Done" },
      testing: { id: "Uji di game", en: "In-game testing" },
      progress: { id: "Dikerjakan", en: "In progress" },
      planned: { id: "Direncanakan", en: "Planned" },
      paused: { id: "Ditunda", en: "Paused" },
      cancelled: { id: "Dibatalkan / diganti", en: "Dropped / replaced" },
      released: "Released",
      soon: "Coming Soon"
    },

    // Progres
    progressCrumb: "Dzerofour Patch 1.0",
    progressTitle: { id: "Progres patch", en: "Patch progress" },
    modulesTitle: { id: "Isi patch per modul", en: "Patch contents by module" },
    roadmapTitle: { id: "Rencana & perubahan", en: "Plans & changes" },
    roadmapNext: { id: "Berikutnya", en: "Coming next" },
    roadmapChanged: { id: "Ditunda & dibatalkan", en: "Paused & dropped" },
    databaseTitle: { id: "Database: asli vs Dzerofour", en: "Database: stock vs Dzerofour" },
    colStock: { id: "PES 2017 asli", en: "Stock PES 2017" },
    colNow: { id: "Dzerofour", en: "Dzerofour" },
    colLimit: { id: "Batas baru", en: "New limit" },
    updatesTitle: { id: "Riwayat update", en: "Update history" },
    allUpdates: { id: "Tampilkan semua update", en: "Show all updates" },
    lessUpdates: { id: "Tampilkan lebih sedikit", en: "Show fewer" },

    // Kompetisi
    compCrumb: "Dzerofour Patch 1.0",
    compTitle: { id: "Kompetisi", en: "Competitions" },
    formatsTitle: { id: "Format baru", en: "New formats" },
    newCompsTitle: { id: "Kompetisi baru", en: "New competitions" },
    leaguesTitle: { id: "Isi kompetisi", en: "Competition by competition" },
    leaguesText: { id: "Daftar klub dibaca langsung dari database patch. Pilih kompetisi untuk melihat pesertanya.", en: "Club lists are read straight from the patch database. Pick a competition to see who's in it." },
    clubs: { id: "klub", en: "clubs" },
    teams: { id: "tim", en: "teams" },
    isNew: { id: "Baru", en: "New" },
    galleryTitle: { id: "Bukti di game", en: "Seen in the game" },

    // Showcase
    showcaseCrumb: { id: "Menu Overhaul", en: "Overhaul menus" },
    showcaseTitle: "Showcase",
    showcaseText: { id: "Tampilan menu baru Dzerofour Patch 1.0 Overhaul Edition, dari layar boot sampai mode turnamen.", en: "The new Dzerofour Patch 1.0 Overhaul Edition menus, from the boot screens to the tournament modes." },
    screens: { id: "layar", en: "screens" },

    // Database ID
    dbCrumb: { id: "Katalog ID", en: "ID Catalog" },
    dbTitle: "Database ID",
    dbIntro: { id: "Daftar kompetisi, ID & nama tim, serta ID & nama pemain di Dzerofour Patch. Cari nama atau ID, lalu klik untuk menyalin.", en: "Competitions, team IDs & names and player IDs & names in Dzerofour Patch. Search a name or ID, then click to copy." },
    dbSearch: { id: "Cari tim atau pemain (nama atau ID)…", en: "Search a team or player (name or ID)…" },
    dbCompetitions: { id: "Kompetisi", en: "Competitions" },
    dbTeams: { id: "Tim", en: "Teams" },
    dbPlayers: { id: "Pemain", en: "Players" },
    dbPickComp: { id: "Pilih kompetisi di kiri.", en: "Pick a competition on the left." },
    dbPickTeam: { id: "Pilih tim untuk melihat pemainnya.", en: "Pick a team to see its players." },
    dbNoResult: { id: "Tidak ada yang cocok.", en: "No matches." },
    dbResults: { id: "Hasil pencarian", en: "Search results" },
    dbCopied: { id: "Disalin", en: "Copied" },
    dbCopyHint: { id: "Klik ID atau nama untuk menyalin", en: "Click an ID or name to copy" },
    dbLoading: { id: "Memuat katalog…", en: "Loading catalog…" },

    // Tools
    toolsCrumb: "Prisko Jr Mod",
    toolsTitle: "Tools",
    toolsText: { id: "Tool modding PES 2017 buatan sendiri. Klik salah satu untuk melihat detailnya.", en: "In-house PES 2017 modding tools. Pick one to see the details." },
    viewDetail: { id: "Lihat detail", en: "View details" },
    buy: { id: "Beli via WhatsApp", en: "Buy on WhatsApp" },
    ask: { id: "Tanya via WhatsApp", en: "Ask on WhatsApp" },
    priceNote: { id: "Lisensi pribadi · 1 akun, 1 PC dalam satu waktu", en: "Personal licence · one account, one PC at a time" },
    soonText: { id: "Belum rilis. Mau tanya fitur atau jadwal rilis? Chat langsung saja.", en: "Not released yet. Want to ask about features or the release? Just send a message." },
    sources: { id: "Sumber", en: "Sources" },
    modes: { id: "Mode kerja", en: "Work modes" },
    features: { id: "Fitur", en: "Features" },
    requirements: { id: "Yang dibutuhkan", en: "What you need" },
    previews: { id: "Pratinjau aplikasi", en: "App previews" },
    versions: { id: "Riwayat versi", en: "Version history" },
    otherTools: { id: "Tool lainnya", en: "Other tools" },

    // Footer & kontak
    contactTitle: { id: "Ada pertanyaan?", en: "Got a question?" },
    contactText: { id: "Chat langsung ke Prisko Jr Mod.", en: "Message Prisko Jr Mod directly." },
    waBuy: { id: "Halo Prisko, saya mau beli", en: "Hi Prisko, I would like to buy" },
    waAsk: { id: "Halo Prisko, saya mau tanya tentang", en: "Hi Prisko, I have a question about" },
    waHello: { id: "Halo Prisko, saya mau tanya.", en: "Hi Prisko, I have a question." },
    visitors: { id: "Pengunjung", en: "Visitors" },
    disclaimer: {
      id: "Dzerofour Project adalah karya penggemar dan tidak berafiliasi dengan atau didukung oleh Konami maupun Electronic Arts. PES, Pro Evolution Soccer, dan eFootball adalah merek dagang Konami Digital Entertainment. FC 27 adalah merek dagang Electronic Arts. Logo kompetisi dan klub milik pemiliknya masing-masing.",
      en: "Dzerofour Project is fan-made and is not affiliated with or endorsed by Konami or Electronic Arts. PES, Pro Evolution Soccer and eFootball are trademarks of Konami Digital Entertainment. FC 27 is a trademark of Electronic Arts. Competition and club logos belong to their respective owners."
    }
  }
};
