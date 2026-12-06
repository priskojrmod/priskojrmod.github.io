/* =====================================================================
   SHOWCASE.JS : galeri menu Overhaul Dzerofour Patch.
   Gambar besar: assets/img/showcase/<file>.jpg (1600 px)
   Thumbnail:    assets/img/showcase/thumb/<file>.jpg (640 px)
   status: "done" | "testing" | "progress" | "planned"
   Tambah gambar: salin satu baris { file, caption } ke grup yang sesuai.
   Data di gambar (klub, skor, pemain) adalah contoh desain.
   ===================================================================== */
window.SHOWCASE = {
  note: {
    id: "Gambar adalah render desain resmi menu Overhaul. Klub, skor, dan pemain di dalamnya contoh tampilan.",
    en: "Images are official design renders of the Overhaul menus. Clubs, scores and players shown are sample data."
  },
  video: {
    file: "assets/img/showcase/d04-ci.mp4",
    poster: "assets/img/showcase/thumb/d04-ci.jpg",
    title: { id: "Film pembuka \"The Pitch is Ours\"", en: "\"The Pitch is Ours\" opening film" },
    text: { id: "Pengganti film CI bawaan: perisai PES dan tagline yang sama, dengan gaya mint dan kaca gelap Dzerofour.", en: "Replaces the stock CI film: the same PES shield and tagline, in Dzerofour's mint and dark glass style." }
  },
  groups: [
    {
      id: "main", name: "Main Menu", status: "testing",
      text: { id: "Lima tab (Home, Match, Competition, Football Life, Extras) dengan kartu dock bergaya FC.", en: "Five tabs (Home, Match, Competition, Football Life, Extras) with FC-style dock cards." },
      items: [
        { file: "main-competition", caption: { id: "Tab Competition: UCL, UEL, ACL Elite, League, Cup, Online", en: "Competition tab: UCL, UEL, ACL Elite, League, Cup, Online" } },
        { file: "main-football-life", caption: { id: "Tab Football Life: Master League dan Become a Legend", en: "Football Life tab: Master League and Become a Legend" } },
        { file: "main-extras", caption: { id: "Tab Extras: Edit, Data Management, Gallery", en: "Extras tab: Edit, Data Management, Gallery" } }
      ]
    },
    {
      id: "boot", name: { id: "Boot & Start", en: "Boot & Start" }, status: "testing",
      text: { id: "Layar pertama saat game dibuka: Start Screen, bahasa, dan kontrol.", en: "The first screens when the game opens: Start Screen, language and controls." },
      items: [
        { file: "boot-start", caption: { id: "Start Screen: PRESS ANY BUTTON", en: "Start Screen: PRESS ANY BUTTON" } },
        { file: "boot-language", caption: { id: "Pilih bahasa", en: "Language select" } },
        { file: "boot-controller", caption: { id: "Pengaturan tombol", en: "Button configuration" } }
      ]
    },
    {
      id: "exhibition", name: "Exhibition", status: "testing",
      text: { id: "Alur kick-off cepat dari pilih liga sampai stadion.", en: "The quick kick-off flow from league select to stadium." },
      items: [
        { file: "ex-league", caption: { id: "Pilih liga", en: "League select" } },
        { file: "ex-team", caption: { id: "Pilih tim kandang & tandang", en: "Home & away team select" } },
        { file: "ex-match", caption: { id: "Ringkasan laga", en: "Match overview" } },
        { file: "ex-settings", caption: { id: "Pengaturan laga", en: "Match settings" } },
        { file: "ex-stadium", caption: { id: "Pilih stadion", en: "Stadium select" } }
      ]
    },
    {
      id: "league", name: "League Mode", status: "testing",
      text: { id: "Setup liga, hub musim, jadwal, skuad, klasemen, dan Game Plan.", en: "League setup, season hub, schedule, squad, rankings and Game Plan." },
      items: [
        { file: "lg-select", caption: { id: "Pilih liga", en: "League select" } },
        { file: "lg-team", caption: { id: "Pilih tim + daftar skuad", en: "Team select + squad list" } },
        { file: "lg-hub", caption: { id: "Hub musim", en: "Season hub" } },
        { file: "lg-schedule", caption: { id: "Jadwal", en: "Schedule" } },
        { file: "lg-squad", caption: { id: "Daftar skuad", en: "Squad list" } },
        { file: "lg-ranking", caption: { id: "Klasemen liga", en: "League table" } },
        { file: "gp-main", caption: { id: "Game Plan", en: "Game Plan" } },
        { file: "gp-lineup", caption: { id: "Game Plan: susunan pemain", en: "Game Plan: line-up" } }
      ]
    },
    {
      id: "ml", name: "Master League", status: "testing",
      text: { id: "Hub baru dengan berita, kalender, sekretaris klub, bursa transfer, dan Tim Terbaik Bulan Ini.", en: "A new hub with news, calendar, club secretary, transfers and Team of the Month." },
      items: [
        { file: "ml-hub", caption: { id: "Hub Master League", en: "Master League hub" } },
        { file: "ml-budget", caption: { id: "Sekretaris: anggaran klub", en: "Secretary: club budget" } },
        { file: "ml-negotiation", caption: { id: "Negosiasi transfer", en: "Transfer negotiations" } },
        { file: "ml-search", caption: { id: "Pencarian pemain lanjutan", en: "Advanced player search" } },
        { file: "ml-squad", caption: { id: "Daftar skuad", en: "Squad list" } },
        { file: "ml-career", caption: { id: "Karier manajer", en: "Management career" } },
        { file: "ml-secretary", caption: { id: "Ekspresi sekretaris klub", en: "Club secretary moods" } },
        { file: "ml-totm", caption: { id: "Tim Terbaik Bulan Ini", en: "Team of the Month" } }
      ]
    },
    {
      id: "pause", name: { id: "Menu Pause", en: "Pause Menu" }, status: "testing",
      text: { id: "Menu saat laga dijeda: papan skor, statistik, dan Game Plan.", en: "The in-match pause menu: scoreboard, stats and Game Plan." },
      items: [
        { file: "pause-menu", caption: { id: "Menu pause + statistik", en: "Pause menu + stats" } },
        { file: "pause-gameplan", caption: { id: "Game Plan saat laga", en: "In-match Game Plan" } }
      ]
    },
    {
      id: "ucl", name: "UEFA Champions League", status: "testing",
      text: { id: "Mode UCL format 36 klub: undian pot, fase liga satu tabel, play-off, dan bagan.", en: "The 36-club UCL mode: pot draw, one-table league phase, play-offs and bracket." },
      items: [
        { file: "ucl-select", caption: { id: "Pilih klub", en: "Club select" } },
        { file: "ucl-pot", caption: { id: "Undian pot", en: "Pot draw" } },
        { file: "ucl-hub", caption: { id: "Hub turnamen", en: "Tournament hub" } },
        { file: "ucl-table", caption: { id: "Klasemen fase liga 36 klub", en: "36-club league phase table" } },
        { file: "ucl-bracket", caption: { id: "Bagan fase gugur", en: "Knockout bracket" } },
        { file: "ucl-match", caption: { id: "Menu laga", en: "Match menu" } }
      ]
    },
    {
      id: "uel", name: "UEFA Europa League", status: "testing",
      text: { id: "Tata letak sama dengan UCL, warna dan branding Europa League.", en: "The same layout as UCL, in Europa League colours and branding." },
      items: [
        { file: "uel-hub", caption: { id: "Hub turnamen", en: "Tournament hub" } },
        { file: "uel-pot", caption: { id: "Undian pot", en: "Pot draw" } },
        { file: "uel-table", caption: { id: "Klasemen fase liga", en: "League phase table" } }
      ]
    },
    {
      id: "acl", name: "AFC Champions League Elite", status: "testing",
      text: { id: "32 klub dibagi wilayah West dan East.", en: "32 clubs split into West and East regions." },
      items: [
        { file: "acl-hub", caption: { id: "Hub turnamen", en: "Tournament hub" } },
        { file: "acl-draw", caption: { id: "Undian", en: "Draw" } },
        { file: "acl-table", caption: { id: "Klasemen West", en: "West table" } }
      ]
    },
    {
      id: "acl2", name: "AFC Champions League Two", status: "testing",
      text: { id: "Mode turnamen baru di Main Menu, memakai slot mode Konami yang tidak terpakai.", en: "A new tournament mode in the Main Menu, built on an unused Konami mode slot." },
      items: [
        { file: "acl2-hub", caption: { id: "Hub turnamen", en: "Tournament hub" } },
        { file: "acl2-table", caption: { id: "Klasemen grup West", en: "West group table" } }
      ]
    },
    {
      id: "cwc", name: "FIFA Club World Cup", status: "testing",
      text: { id: "Mode baru bertema hitam-emas: 32 klub, 8 grup, 16 besar sampai final.", en: "A new black-and-gold mode: 32 clubs, 8 groups, round of 16 to the final." },
      items: [
        { file: "cwc-select", caption: { id: "Pilih klub", en: "Club select" } },
        { file: "cwc-hub", caption: { id: "Hub turnamen", en: "Tournament hub" } },
        { file: "cwc-group", caption: { id: "Klasemen grup", en: "Group table" } },
        { file: "cwc-bracket", caption: { id: "16 besar", en: "Round of 16" } }
      ]
    }
  ]
};
