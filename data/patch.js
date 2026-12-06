/* =====================================================================
   PATCH.JS : progres Dzerofour Patch 1.0 Overhaul Edition.
   File ini yang paling sering diubah.

   status modul / roadmap:
     "done"      = Selesai
     "testing"   = Uji di game (sudah terpasang, sedang diuji)
     "progress"  = Dikerjakan
     "planned"   = Direncanakan
     "paused"    = Ditunda
     "cancelled" = Dibatalkan / diganti
   percent: isi 0-100 untuk memunculkan bar. Biarkan null kalau tidak mau menampilkan persen.
   {nama} di dalam teks otomatis diganti angka dari patch-stats.js.
   ===================================================================== */
window.PATCH = {
  name: "Dzerofour Patch",
  edition: "Overhaul Edition",
  version: "1.0",
  season: "2026/27",
  status: "soon",

  intro: {
    id: "Patch PES 2017 musim 2026/27 yang mengubah hampir semua sisi game: database {players} pemain, {newCompetitions} kompetisi baru, format UCL & UEL 36 klub, Piala Dunia 48 tim, menu baru bergaya modern, sampai launcher dengan sistem keamanan sendiri.",
    en: "A 2026/27 PES 2017 patch that reworks almost every part of the game: a {players}-player database, {newCompetitions} new competitions, 36-club UCL & UEL, a 48-team World Cup, a brand-new modern menu and its own secure launcher."
  },

  // Papan skor. key = nama angka di patch-stats.js.
  stats: [
    { key: "players", label: { id: "Pemain", en: "Players" } },
    { key: "teams", label: { id: "Tim", en: "Teams" } },
    { key: "competitions", label: { id: "Kompetisi", en: "Competitions" } },
    { key: "minifaces", label: { id: "Miniface", en: "Minifaces" } },
    { key: "coaches", label: { id: "Pelatih", en: "Coaches" } },
    { key: "teamLogos", label: { id: "Logo tim", en: "Team logos" } }
  ],

  modules: [
    {
      group: "database",
      name: "Database 2026/27",
      status: "done",
      percent: null,
      text: {
        id: "{players} pemain, {teams} tim, dan {coaches} pelatih tanpa pemain dummy. Skuad dari eFootball, EA SPORTS FC 27, Transfermarkt, dan Football Manager. 4 Des: 24 timnas AFC dan 110 klub Asia disinkron dari eFootball 6.2.0 (327 pemain baru). Check database 0 error.",
        en: "{players} players, {teams} teams and {coaches} coaches with no dummy players. Squads from eFootball, EA SPORTS FC 27, Transfermarkt and Football Manager. Dec 4: 24 AFC national teams and 110 Asian clubs synced from eFootball 6.2.0 (327 new players). Database check: 0 errors."
      }
    },
    {
      group: "database",
      name: { id: "Kapasitas database", en: "Database capacity" },
      status: "done",
      percent: null,
      text: {
        id: "Batas bawaan 20.800 pemain dan 648 tim ditembus: kini 40.000 pemain, 2.500 tim, 3.000 pelatih, dan 16.000 laga per musim.",
        en: "The stock limit of 20,800 players and 648 teams is gone: now 40,000 players, 2,500 teams, 3,000 coaches and 16,000 matches per season."
      }
    },
    {
      group: "competition",
      name: { id: "Kompetisi baru", en: "New competitions" },
      status: "done",
      percent: null,
      text: {
        id: "{competitions} kompetisi, {newCompetitions} di antaranya baru: liga, piala, dan super cup Jepang, Indonesia, Arab Saudi, Korea, Thailand, Malaysia, Turki, Belgia, Skotlandia, Carabao Cup, ACL Two, FIFA ASEAN Cup, dan Dzerofour Legends.",
        en: "{competitions} competitions, {newCompetitions} of them new: leagues, cups and super cups from Japan, Indonesia, Saudi Arabia, Korea, Thailand, Malaysia, Türkiye, Belgium and Scotland, plus the Carabao Cup, ACL Two, FIFA ASEAN Cup and Dzerofour Legends."
      }
    },
    {
      group: "competition",
      name: { id: "Regulasi & format", en: "Rules & formats" },
      status: "done",
      percent: null,
      text: {
        id: "UCL & UEL 36 klub, Piala Dunia 48 tim, Piala Asia & AFCON 24 tim, Copa América 16 tim, FIFA ASEAN Cup 14 tim, ACL Elite/Two, dan Club World Cup 32 klub. Promosi/degradasi BRI Super League ↔ Pegadaian dan J1 ↔ J2 terbukti di Master League (5 Des).",
        en: "36-club UCL & UEL, 48-team World Cup, 24-team Asian Cup & AFCON, 16-team Copa América, 14-team FIFA ASEAN Cup, ACL Elite/Two and the 32-club Club World Cup. BRI Super League ↔ Pegadaian and J1 ↔ J2 promotion/relegation proven in Master League (Dec 5)."
      }
    },
    {
      group: "competition",
      name: "Master League",
      status: "testing",
      percent: null,
      text: {
        id: "Tahun mulai 2026/27, keluarga liga baru, timnas, dan Tim Terbaik Bulan Ini untuk J1, J2, Liga 2, dan Dzerofour League. Uji lintas musim 5 Des: crash Agustus dan teks regulasi promosi sudah diperbaiki.",
        en: "2026/27 start year, the new league families, national teams and Team of the Month for J1, J2, Liga 2 and Dzerofour League. Multi-season test on Dec 5: the August crash and the promotion rule texts are fixed."
      }
    },
    {
      group: "visual",
      name: { id: "Menu Overhaul (HUD)", en: "Overhaul menus (HUD)" },
      status: "testing",
      percent: null,
      text: {
        id: "Menu baru bergaya modern sudah terpasang di game lewat PES HUD Editor: Main Menu, Exhibition, League, Master League, Pause, serta mode UCL, UEL, ACL Elite, dan dua mode baru ACL Two dan Club World Cup. Sudah masuk paket rilis tim 6 Des.",
        en: "The new modern menus are in the game through PES HUD Editor: Main Menu, Exhibition, League, Master League, Pause and the UCL, UEL and ACL Elite modes, plus two brand-new modes, ACL Two and Club World Cup. Part of the Dec 6 team release pack."
      }
    },
    {
      group: "visual",
      name: { id: "Intro & boot", en: "Intro & boot" },
      status: "testing",
      percent: null,
      text: {
        id: "Logo KONAMI dengan warna D04, film CI \"The Pitch is Ours\" versi Dzerofour, dan intro lisensi baru untuk UCL, UEL, ACL Elite, ACL Two, dan Libertadores.",
        en: "The KONAMI logo in D04 colours, a Dzerofour cut of the \"The Pitch is Ours\" CI film, and new licence intros for UCL, UEL, ACL Elite, ACL Two and Libertadores."
      }
    },
    {
      group: "visual",
      name: "Miniface",
      status: "done",
      percent: null,
      text: {
        id: "{minifaces} miniface pemain dari eFootball, FC 27, dan Transfermarkt (framing kepala Konami & AI cut-out), ditambah 546 foto pelatih berlatar seragam.",
        en: "{minifaces} player minifaces from eFootball, FC 27 and Transfermarkt (Konami head framing & AI cut-out), plus 546 coach photos on a matching background."
      }
    },
    {
      group: "visual",
      name: { id: "Logo & badge", en: "Logos & badges" },
      status: "done",
      percent: null,
      text: {
        id: "Logo semua tim yang ikut kompetisi (256/512/1024 px), {competitionLogos} logo kompetisi, 90 slot sleeve badge, dan honour badge tanpa strip RESPECT.",
        en: "Logos for every team in a competition (256/512/1024 px), {competitionLogos} competition logos, 90 sleeve badge slots and honour badges without the RESPECT strip."
      }
    },
    {
      group: "visual",
      name: "Facepack",
      status: "progress",
      percent: null,
      text: {
        id: "Facepack klub dan timnas dari FC 27 dan eFootball lewat PES Face Converter. Wajah tambahan Dzerofour League menyusul sesudah rilis database.",
        en: "Club and national team facepacks from FC 27 and eFootball through PES Face Converter. Extra Dzerofour League faces follow after the database release."
      }
    },
    {
      group: "visual",
      name: "Kitpack",
      status: "progress",
      percent: null,
      text: {
        id: "Kitpack kompetisi Eropa: {kits} kit dari {kitTeams} tim.",
        en: "European competitions kitpack: {kits} kits across {kitTeams} teams."
      }
    },
    {
      group: "language",
      name: { id: "Bahasa", en: "Language" },
      status: "done",
      percent: null,
      text: {
        id: "Nama resmi 2026/27 di 18 bahasa game, ditambah teks baru: Inggris v1, Indonesia v1 (11.193 teks), Bahasa Gaul, Spanyol Amerika Latin, dan Portugis Brasil.",
        en: "Official 2026/27 names in all 18 game languages, plus new texts: English v1, Indonesian v1 (11,193 lines), Bahasa Gaul (Indonesian slang), Latin American Spanish and Brazilian Portuguese."
      }
    },
    {
      group: "language",
      name: { id: "Audio & walk-out", en: "Audio & walk-out" },
      status: "done",
      percent: null,
      text: {
        id: "Musik walk-out untuk semua klub kandang (section .clubbgm di exe) dan chant 4-channel lewat PES Audio Editor.",
        en: "Walk-out music for every home club (.clubbgm exe section) and 4-channel chants through PES Audio Editor."
      }
    },
    {
      group: "system",
      name: "Dzerofour Launcher 0.4.0",
      status: "done",
      percent: null,
      text: {
        id: "Login tim, CPK terenkripsi dengan kunci terbungkus (0.3.0 dimatikan 6 Des), Mod Manager, sakelar PRIME On/Off, dan mesin stadion. Exe Dzerofour NL32 dijalankan langsung dari memori.",
        en: "Team login, encrypted CPKs with sealed keys (0.3.0 switched off on Dec 6), Mod Manager, PRIME On/Off switch and the stadium engine. The Dzerofour NL32 exe runs straight from memory."
      }
    },
    {
      group: "system",
      name: { id: "Online: Friendly Match Lobby", en: "Online: Friendly Match Lobby" },
      status: "progress",
      percent: null,
      text: {
        id: "Main Friendly Match lawan teman lewat Radmin VPN: satu launcher jadi host lobby, laga berjalan P2P. Menggantikan rencana server myClub yang dijeda.",
        en: "Play Friendly Matches with friends over Radmin VPN: one launcher hosts the lobby and matches run P2P. Replaces the paused myClub server plan."
      }
    },
    {
      group: "system",
      name: "One Kick-Off",
      status: "progress",
      percent: null,
      text: {
        id: "Kick-off satu pemain seperti game sepak bola modern. Rancangan baru: cukup satu sakelar On/Off di Launcher, tanpa launcher terpisah.",
        en: "One-player kick-offs like modern football games. New plan: a single On/Off switch in the Launcher, no separate launcher."
      }
    },
    {
      group: "system",
      name: { id: "Selebrasi", en: "Celebrations" },
      status: "progress",
      percent: null,
      text: {
        id: "Riset cara menambah slot selebrasi gol baru (slot 123 ke atas) di exe Dzerofour, di atas 122 selebrasi bawaan.",
        en: "Researching how to add new goal celebration slots (123 and up) to the Dzerofour exe, on top of the 122 stock celebrations."
      }
    }
  ],

  moduleGroups: [
    { id: "database", name: "Database" },
    { id: "competition", name: { id: "Kompetisi", en: "Competitions" } },
    { id: "visual", name: { id: "Tampilan", en: "Visuals" } },
    { id: "language", name: { id: "Bahasa & audio", en: "Language & audio" } },
    { id: "system", name: { id: "Launcher & sistem", en: "Launcher & system" } }
  ],

  // Daftar kompetisi baru, dikelompokkan per negara.
  competitionsList: {
    title: { id: "{newCompetitions} kompetisi baru", en: "{newCompetitions} new competitions" },
    text: {
      id: "Dulu dianggap mustahil. Kini liga, piala, dan super cup dari Asia, Eropa, dan ASEAN hadir lengkap dengan jadwal, klub, dan pialanya.",
      en: "It was once thought impossible. Now leagues, cups and super cups from Asia, Europe and ASEAN arrive with their own fixtures, clubs and trophies."
    },
    items: [
      { group: { id: "Jepang", en: "Japan" }, items: ["Meiji Yasuda J1 League", "Meiji Yasuda J2 League", "J.League YBC Levain Cup", "FUJIFILM Super Cup"] },
      { group: "Indonesia", items: ["BRI Super League", "Pegadaian Championship", "Piala Indonesia", "Piala Presiden"] },
      { group: { id: "Arab Saudi", en: "Saudi Arabia" }, items: ["ROSHN Saudi League", "King's Cup", "Saudi Super Cup"] },
      { group: { id: "Korea Selatan", en: "South Korea" }, items: ["Hana Bank K League 1", "Hana Bank Korea Cup", "K League Super Cup"] },
      { group: "Thailand", items: ["Thai League 1", "Chang FA Cup", "Thailand Champions Cup"] },
      { group: "Malaysia", items: ["unifi Liga Super", "Piala FA Malaysia", "Piala Sumbangsih"] },
      { group: { id: "Turki", en: "Türkiye" }, items: ["Trendyol Süper Lig", "Ziraat Türkiye Kupası", "Turkcell Süper Kupa"] },
      { group: { id: "Belgia", en: "Belgium" }, items: ["Jupiler Pro League", "Croky Cup"] },
      { group: { id: "Skotlandia", en: "Scotland" }, items: ["William Hill Premiership", "Scottish Cup"] },
      { group: { id: "Inggris", en: "England" }, items: ["Carabao Cup"] },
      { group: { id: "Asia & ASEAN", en: "Asia & ASEAN" }, items: ["AFC Champions League Two", "FIFA ASEAN Cup"] },
      { group: { id: "Legenda & Fantasi", en: "Legends & Fantasy" }, items: ["Dzerofour Legends League", "Dzerofour Legends Cup", "Dzerofour Legends Super Cup"] }
    ],
    note: {
      id: "Juga diperbarui: Piala Dunia 48 tim, Piala Asia & AFCON 24 tim, Copa América 16 tim, MLS, Liga Profesional Argentina, Bundesliga, dan Liga MX.",
      en: "Also updated: 48-team World Cup, 24-team Asian Cup & AFCON, 16-team Copa América, MLS, Argentina's Liga Profesional, the Bundesliga and Liga MX."
    }
  },

  formats: {
    title: { id: "Format kompetisi baru", en: "New competition formats" },
    text: {
      id: "Regulasi kompetisi di PES 2017 sebagian tertanam di exe, jadi format baru butuh patch database dan patch exe sekaligus.",
      en: "Part of PES 2017's competition rules live inside the exe, so every new format needs both a database patch and an exe patch."
    },
    compare: {
      title: { id: "UEFA Champions League: lama vs baru", en: "UEFA Champions League: old vs new" },
      before: { id: "Format lama", en: "Old format" },
      after: { id: "Format Dzerofour", en: "Dzerofour format" },
      rows: [
        { label: { id: "Peserta", en: "Clubs" }, before: "32", after: "36" },
        { label: { id: "Tahap awal", en: "First stage" }, before: { id: "8 grup isi 4", en: "8 groups of 4" }, after: { id: "Satu tabel 36 klub", en: "One 36-club table" } },
        { label: { id: "Laga per klub", en: "Matches per club" }, before: "6", after: { id: "8, lawan berbeda", en: "8, all different opponents" } },
        { label: { id: "Lolos", en: "Through" }, before: { id: "Juara dan runner-up grup", en: "Group winners and runners-up" }, after: { id: "1-8 langsung, 9-24 lewat play-off", en: "1-8 direct, 9-24 via play-offs" } },
        { label: { id: "Tersingkir", en: "Out" }, before: { id: "Peringkat 3 dan 4 grup", en: "3rd and 4th in each group" }, after: { id: "Peringkat 25-36", en: "Places 25-36" } },
        { label: { id: "Laga tahap awal", en: "First-stage matches" }, before: "96", after: "144" }
      ],
      note: {
        id: "Jadwal fase liga dibuat ulang tiap turnamen: 1 lawan kandang dan 1 tandang dari tiap pot, tanpa lawan senegara, dan tidak 3 kali kandang atau tandang berturut-turut.",
        en: "League-phase fixtures are drawn fresh every tournament: one home and one away opponent from each pot, no clubs from the same country, and never three home or away games in a row."
      }
    },
    items: [
      {
        name: "UEFA Champions League",
        status: "done",
        facts: [{ id: "36 klub", en: "36 clubs" }, { id: "8 laga (MD7-8 Jan)", en: "8 matches (Jan MD7-8)" }, { id: "Play-off 9-24", en: "Play-offs 9-24" }, { id: "Menu UCL baru", en: "New UCL menus" }],
        text: { id: "Dimainkan penuh dari undian sampai juara di mode UCL dan Master League, dengan kalender Januari resmi dan teks fase liga di 18 bahasa.", en: "Played in full from the draw to the final in UCL mode and Master League, with the official January matchdays and league-phase texts in 18 languages." }
      },
      {
        name: "UEFA Europa League",
        status: "done",
        facts: [{ id: "36 klub", en: "36 clubs" }, { id: "Satu tabel", en: "One table" }, { id: "Play-off 9-24", en: "Play-offs 9-24" }],
        text: { id: "Dari 48 slot dan 12 grup menjadi format baru 36 klub. Undian, jadwal, dan klasemen terbukti di mode UEL, League Mode, dan Master League.", en: "From 48 slots and 12 groups to the new 36-club format. Draw, fixtures and table proven across UEL mode, League Mode and Master League." }
      },
      {
        name: "FIFA Club World Cup",
        status: "done",
        facts: [{ id: "32 klub", en: "32 clubs" }, { id: "8 grup × 4", en: "8 groups of 4" }, { id: "Mode sendiri di Main Menu", en: "Own mode in the Main Menu" }],
        text: { id: "Format 2025: fase grup satu putaran, lalu 16 besar sampai final. Sejak 5 Des punya kartu mode sendiri di tab COMPETITION dengan tema hitam-emas.", en: "The 2025 format: a single-round group stage, then a round of 16 to the final. Since Dec 5 it has its own mode card in the COMPETITION tab with a black-and-gold theme." }
      },
      {
        name: "AFC Champions League Elite & Two",
        status: "done",
        facts: [{ id: "ACLE 32 klub (West/East)", en: "ACLE 32 clubs (West/East)" }, { id: "ACL Two 8 grup", en: "ACL Two 8 groups" }, { id: "ACL Two jadi mode baru", en: "ACL Two as a new mode" }],
        text: { id: "ACL Elite memakai fase liga per wilayah dengan pot resmi 2026/27. ACL Two hadir sebagai kompetisi baru 32 klub dan kini punya mode turnamen sendiri di Main Menu.", en: "ACL Elite uses a regional league phase with official 2026/27 pots. ACL Two arrives as a new 32-club competition and now has its own tournament mode in the Main Menu." }
      },
      {
        name: "FIFA World Cup 2026",
        status: "done",
        facts: [{ id: "48 timnas", en: "48 national teams" }, { id: "12 grup tetap", en: "12 fixed groups" }, { id: "32 besar Annex C", en: "Annex C round of 32" }],
        text: { id: "48 timnas dengan skuad 23-26 pemain, 12 grup asli A-L, dan bagan 32 besar FIFA (495 kombinasi 8 peringkat ketiga terbaik). Lolos penuh sampai juara.", en: "48 national teams with 23-26 player squads, the 12 official groups A-L, and FIFA's round of 32 bracket (495 best-third combinations). Played in full to the trophy." }
      },
      {
        name: "AFC Asian Cup & AFCON",
        status: "done",
        facts: [{ id: "24 timnas", en: "24 national teams" }, { id: "6 grup × 4", en: "6 groups of 4" }, { id: "4 peringkat 3 terbaik", en: "4 best third-placed" }],
        text: { id: "Piala Asia dan Piala Afrika naik ke format resmi 24 timnas: 6 grup, juara + runner-up + 4 peringkat ketiga terbaik lolos ke 16 besar.", en: "The Asian Cup and Africa Cup of Nations upgraded to the official 24-team format: 6 groups, with winners, runners-up and 4 best thirds advancing to the round of 16." }
      },
      {
        name: "Copa América & FIFA ASEAN Cup",
        status: "done",
        facts: [{ id: "Copa 16 tim (4 grup)", en: "Copa 16 teams (4 groups)" }, { id: "ASEAN 14 tim (2×7)", en: "ASEAN 14 teams (2×7)" }],
        text: { id: "Copa América memakai fase 4 grup × 4 sebelum perempat final. FIFA ASEAN Cup hadir dengan 14 timnas dalam 2 grup isi 7, semifinal silang, sampai upacara trofi.", en: "Copa América features a 4×4 group stage before the quarter-finals. The FIFA ASEAN Cup debuts with 14 national teams in two groups of 7, cross semi-finals and a trophy ceremony." }
      },
      {
        name: { id: "Liga 30 klub & PRIME", en: "30-club leagues & PRIME" },
        status: "done",
        facts: ["MLS", { id: "Liga Argentina", en: "Argentine league" }, { id: "22 Prime + 8 Fantasy", en: "22 Prime + 8 Fantasy" }],
        text: { id: "Liga 30 klub satu putaran (29 pekan). Dzerofour Legends League membawa 22 Prime Team bersejarah (1962-2020) dan 8 Fantasy Team, dengan sakelar On/Off di Launcher.", en: "Single-round 30-club leagues (29 matchdays). Dzerofour Legends League brings 22 historic Prime Teams (1962-2020) and 8 Fantasy Teams, with a Launcher On/Off switch." }
      }
    ]
  },

  gallery: {
    title: { id: "Bukti di game", en: "Seen in the game" },
    text: {
      id: "Satu turnamen UEFA Champions League format baru dimainkan penuh di PES 2017, dari fase liga sampai juara.",
      en: "One full new-format UEFA Champions League tournament played in PES 2017, from the league phase to the trophy."
    },
    items: [
      { image: "assets/img/patch/ucl-standings.jpg", caption: { id: "Klasemen satu tabel 36 klub: peringkat 1-8 ke 16 besar, 9-24 ke play-off", en: "One 36-club table: places 1-8 go to the round of 16, 9-24 to the play-offs" } },
      { image: "assets/img/patch/ucl-matchday.jpg", caption: { id: "Matchday 8 fase liga, semua 36 klub main di hari yang sama", en: "League phase matchday 8, all 36 clubs play on the same day" } },
      { image: "assets/img/patch/ucl-playoff.jpg", caption: { id: "Play-off knockout dua leg", en: "Two-legged knockout play-offs" } },
      { image: "assets/img/patch/ucl-round16.jpg", caption: { id: "16 besar dengan bracket tetap sampai final", en: "Round of 16 on a fixed bracket to the final" } },
      { image: "assets/img/patch/ucl-winner.jpg", caption: { id: "Layar juara di akhir turnamen", en: "The winner screen at the end of the tournament" } }
    ]
  },

  // original = angka PES 2017 asli. key = angka dari patch-stats.js. limit = batas baru (boleh null).
  database: {
    title: { id: "Database: asli vs Dzerofour", en: "Database: stock vs Dzerofour" },
    text: {
      id: "Batas bawaan PES 2017 adalah 20.800 pemain dan 648 tim. Exe Dzerofour memindah tabel pemain di memori, sehingga database bisa jauh lebih besar.",
      en: "Stock PES 2017 stops at 20,800 players and 648 teams. The Dzerofour exe moves the player table in memory, so the database can grow far larger."
    },
    rows: [
      { label: { id: "Pemain", en: "Players" }, original: 12333, key: "players", limit: 40000 },
      { label: { id: "Tim", en: "Teams" }, original: 501, key: "teams", limit: 2500 },
      { label: { id: "Pelatih", en: "Coaches" }, original: 501, key: "coaches", limit: 3000 },
      { label: { id: "Kompetisi", en: "Competitions" }, original: 61, key: "competitions", limit: null },
      { label: { id: "Regulasi kompetisi", en: "Competition rules" }, original: 153, key: "regulations", limit: null },
      { label: { id: "Slot peserta kompetisi", en: "Competition entry slots" }, original: 803, key: "competitionEntries", limit: null }
    ]
  },

  // Rencana berikutnya + yang ditunda atau dibatalkan.
  roadmap: [
    { status: "testing", name: { id: "Uji tim tester: menu Overhaul & database", en: "Tester round: Overhaul menus & database" }, text: { id: "Paket rilis tim 6 Des (Database, Logo, Miniface, Bahasa, HUD, dan grafis D04) diuji dulu sebelum database dibekukan untuk rilis.", en: "The Dec 6 team pack (Database, Logos, Minifaces, Language, HUD and D04 graphics) gets tested before the database is frozen for release." } },
    { status: "progress", name: { id: "Scoreboard UEFA Champions League", en: "UEFA Champions League scoreboard" }, text: { id: "Scoreboard, matchcard, dan layar formasi UCL baru, menyusul scoreboard Premier League yang sudah jadi.", en: "A new UCL scoreboard, matchcard and formation screen, following the finished Premier League scoreboard." } },
    { status: "progress", name: { id: "Latar Hot News Master League", en: "Master League Hot News backdrops" }, text: { id: "Mengganti semua latar gambar berita di Hub Master League yang masih asli 2016.", en: "Replacing every news image backdrop in the Master League hub, still the original 2016 ones." } },
    { status: "progress", name: { id: "Dzerofour Launcher UI V2", en: "Dzerofour Launcher UI V2" }, text: { id: "Mode Simple ala aplikasi HP plus Launcher Setup & Mod Manager (stadion, kit, warna tim, face per kompetisi), bergaya menu Overhaul.", en: "A phone-app style Simple mode plus Launcher Setup & Mod Manager (stadiums, kits, team colours, faces per competition), styled after the Overhaul menus." } },
    { status: "planned", name: { id: "2. Bundesliga & Liga Super China", en: "2. Bundesliga & Chinese Super League" }, text: { id: "Cita-cita ekspansi berikutnya setelah data skuad siap.", en: "Future expansion goals once squad data is ready." } },
    { status: "planned", name: { id: "Trofi & cutscene per kompetisi", en: "Per-competition trophies & cutscenes" }, text: { id: "Tahap Element HUD: upacara trofi, HUD, dan cutscene khusus untuk lebih banyak turnamen.", en: "The Element HUD stage: dedicated trophy ceremonies, HUD and cutscenes for more tournaments." } },
    { status: "paused", name: { id: "Server lokal myClub", en: "Local myClub server" }, text: { id: "Dijeda sejak 10 Nov. Main online bersama teman dialihkan ke Friendly Match Lobby di Launcher.", en: "Paused since Nov 10. Playing online with friends moves to the Launcher's Friendly Match Lobby instead." } },
    { status: "paused", name: { id: "Launcher di Android (Winlator)", en: "Launcher on Android (Winlator)" }, text: { id: "Riset awal selesai 28 Nov, dilanjutkan nanti.", en: "Initial research done on Nov 28, to be continued later." } },
    { status: "cancelled", name: { id: "Launcher One Kick-Off terpisah", en: "Standalone One Kick-Off launcher" }, text: { id: "Diganti sakelar One Kick-Off di Dzerofour Launcher.", en: "Replaced by a One Kick-Off switch inside Dzerofour Launcher." } },
    { status: "cancelled", name: { id: "Target 500+ selebrasi eFootball", en: "500+ eFootball celebrations target" }, text: { id: "Diganti riset slot selebrasi baru di exe Dzerofour.", en: "Replaced by research into new celebration slots in the Dzerofour exe." } },
    { status: "cancelled", name: { id: "Fair play & ranking FIFA Piala Dunia", en: "World Cup fair play & FIFA ranking" }, text: { id: "Tidak dikerjakan: Piala Dunia 48 tim dinyatakan selesai 21 Nov.", en: "Dropped: the 48-team World Cup was signed off on Nov 21." } }
  ]
};
