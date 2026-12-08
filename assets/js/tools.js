/* Dzerofour Project · the toolkit apps, shared by the home page and toolkit.html.
   Edit an app here and both pages follow. Each app is shown by its own logo (DZT.art), not a screenshot:
   the logo is assets/img/tools/logo/<id>.svg (white mark from the app's repo, painted silver by CSS),
   tint = the accent colour (r,g,b) of the soft glow behind it.
   shot = screenshot in assets/img/tools/, shown only on toolkit.html. */
(()=>{
const TOOLS=[
{id:"face-converter",n:"Face Converter",tint:"225,120,105",shot:"pes_face_00",v:"v1.5.1",rel:1,p:{en:"US$55",id:"Rp 850.000"},
  tag:{en:"New faces, the old skeleton.",id:"Wajah baru, kerangka lama."},
  d:{en:"Converts eFootball and FC 27 faces, ready to drop into your game.",id:"Mengubah face eFootball dan FC 27, siap dipasang ke game-mu."},
  f:[[{en:"Single, batch or project",id:"Satuan, batch, atau proyek"},{en:"Convert one face, a whole folder, or keep a project per team.",id:"Konversi satu face, satu folder penuh, atau simpan proyek per tim."}],
     [{en:"3D face preview",id:"Pratinjau face 3D"},{en:"Rotate, move and zoom every face before it goes into the game.",id:"Putar, geser, dan zoom setiap face sebelum masuk ke game."}],
     [{en:"Replace real faces",id:"Ganti face asli"},{en:"From a face folder or an existing CPK, then re-convert or remove it later.",id:"Dari folder face atau CPK yang sudah ada, lalu bisa dikonversi ulang atau dihapus."}],
     [{en:"Build CPK",id:"Build CPK"},{en:"A project builds straight into a CPK, ready to load.",id:"Proyek langsung dibangun jadi CPK, siap dimuat."}],
     [{en:"Find any player",id:"Cari pemain mana pun"},{en:"Browse by team, or search by name or ID.",id:"Telusuri per tim, atau cari lewat nama atau ID."}],
     [{en:"Player details",id:"Detail pemain"},{en:"ID, position, age, height and nationality at a glance.",id:"ID, posisi, umur, tinggi, dan negara dalam sekali lihat."}]]},
{id:"database-editor",n:"Database Editor",tint:"80,135,230",shot:"pes_database_01",v:"v1.1.0",
  tag:{en:"One app, the whole database.",id:"Satu aplikasi, seluruh database."},
  d:{en:"Players, teams, competitions, even text in 18 languages.",id:"Pemain, tim, kompetisi, sampai teks 18 bahasa."},
  f:[[{en:"Every part of the database",id:"Semua bagian database"},{en:"Players, teams, coaches, competitions and stadiums.",id:"Pemain, tim, pelatih, kompetisi, dan stadion."}],
     [{en:"Every attribute",id:"Semua atribut"},{en:"Profile, abilities, skills, positions, appearance and motion.",id:"Profil, kemampuan, skill, posisi, penampilan, dan gerakan."}],
     [{en:"Transfers and bulk edit",id:"Transfer dan edit massal"},{en:"Move players, duplicate them, or change many at once.",id:"Pindahkan pemain, gandakan, atau ubah banyak sekaligus."}],
     [{en:"Import Center",id:"Import Center"},{en:"Bring in updated data instead of typing it by hand.",id:"Masukkan data terbaru tanpa mengetik manual."}],
     [{en:"Assets and texts",id:"Aset dan teks"},{en:"Minifaces, logos, badges and game text in 18 languages.",id:"Miniface, logo, badge, dan teks game dalam 18 bahasa."}],
     [{en:"Check, build and install",id:"Cek, build, dan pasang"},{en:"Check the database before release, then build and install it.",id:"Periksa database sebelum rilis, lalu build dan pasang."}]]},
{id:"audio-editor",n:"Audio Editor",tint:"150,105,230",shot:"pes_audio_00",v:"v0.1.0",
  tag:{en:"Stadium sound, your version.",id:"Suara stadion, versimu."},
  d:{en:"Commentary, callnames, chants and walk-out music.",id:"Commentary, callname, chant, dan musik walk-out."},
  f:[[{en:"42,000 commentary cues",id:"42.000 cue commentary"},{en:"Every commentary bank, searchable by cue, slot or player name.",id:"Semua bank commentary, bisa dicari lewat cue, slot, atau nama pemain."}],
     [{en:"Callname builder",id:"Callname builder"},{en:"Give new players their own spoken names.",id:"Beri pemain baru nama panggilan sendiri."}],
     [{en:"Drop to replace",id:"Tarik untuk mengganti"},{en:"Drop a file on a cue, compare it with the game's version, or export it as WAV.",id:"Tarik file ke sebuah cue, bandingkan dengan versi game, atau ekspor jadi WAV."}],
     [{en:"Chants, stadium and music",id:"Chant, stadion, dan musik"},{en:"Crowd chants, stadium sound and walk-out music in one app.",id:"Chant suporter, suara stadion, dan musik walk-out dalam satu aplikasi."}],
     [{en:"Build into the game",id:"Build ke game"},{en:"Changes are collected and built in one go.",id:"Perubahan dikumpulkan dan dibangun sekaligus."}]]},
{id:"cpk-manager",n:"CPK Manager",tint:"70,175,215",shot:"cpk_manager_00",v:"v2.0",
  tag:{en:"Unpack and build CPKs.",id:"Bongkar dan bangun CPK."},
  d:{en:"Works with the official schema, no re-extracting.",id:"Memakai skema resmi, tanpa ekstrak ulang."},
  f:[[{en:"Explore like folders",id:"Jelajahi seperti folder"},{en:"Open a CPK and browse it as a folder tree, with image previews.",id:"Buka CPK dan telusuri seperti pohon folder, lengkap dengan pratinjau gambar."}],
     [{en:"Search and filter",id:"Cari dan filter"},{en:"Wildcards and regular expressions, then extract one file or all of them.",id:"Wildcard dan regex, lalu ekstrak satu file atau semuanya."}],
     [{en:"Build and compare",id:"Build dan bandingkan"},{en:"Build new CPKs and compare two of them side by side.",id:"Bangun CPK baru dan bandingkan dua CPK berdampingan."}],
     [{en:"Presets and log",id:"Preset dan log"},{en:"Save the jobs you repeat and see everything that was done.",id:"Simpan pekerjaan yang sering diulang dan lihat semua yang sudah dilakukan."}],
     [{en:"Full file details",id:"Detail file lengkap"},{en:"Size, compression, offset and TOC, and it detects protection.",id:"Ukuran, kompresi, offset, dan TOC, serta mendeteksi proteksi."}]]},
{id:"hud-editor",n:"HUD Editor",tint:"215,95,165",shot:"hud-editor",v:"v0.1.0",
  tag:{en:"Redesign the menus visually.",id:"Ganti menu secara visual."},
  d:{en:"Menus, video backgrounds and HUD in one CPK.",id:"Menu, latar video, dan HUD jadi satu CPK."},
  f:[[{en:"Visual menu editor",id:"Editor menu visual"},{en:"Header, tiles, ribbons and screens, laid out the way you see them.",id:"Header, tile, ribbon, dan layar, ditata seperti yang kamu lihat."}],
     [{en:"Live preview",id:"Pratinjau langsung"},{en:"A 1920×1080 preview. Ctrl+click picks any object.",id:"Pratinjau 1920×1080. Ctrl+klik memilih objek mana pun."}],
     [{en:"Position and colour",id:"Posisi dan warna"},{en:"Move, resize and turn objects, and colour tiles and plates.",id:"Geser, ubah ukuran, dan putar objek, serta warnai tile dan plate."}],
     [{en:"Video backgrounds",id:"Latar video"},{en:"Moving menu backgrounds, with the exe patch.",id:"Latar menu bergerak, dengan patch exe."}],
     [{en:"Export or install",id:"Ekspor atau pasang"},{en:"Export a CPK, or install it to the game in one click.",id:"Ekspor CPK, atau pasang ke game dengan satu klik."}]]}];

const TX={all:{en:"All",id:"Semua"},rel:{en:"Released",id:"Rilis"},soon:{en:"Coming soon",id:"Segera hadir"},lic:{en:"Personal licence",id:"Lisensi pribadi"},
  buy:{en:"Buy now",id:"Beli sekarang"},ask:{en:"Ask about the release",id:"Tanya jadwal rilis"},more:{en:"See the app",id:"Lihat aplikasi"},none:{en:"No apps here yet.",id:"Belum ada aplikasi di sini."},
  buyMsg:{en:"Hi Prisko, I would like to buy ",id:"Halo Prisko, saya mau beli "},askMsg:{en:"Hi Prisko, when will this be released: ",id:"Halo Prisko, kapan rilis: "}};

/* the logo on its background: the silver mark on a dark app tile, over a blurred glow */
const art=(t,cls="")=>{const m=`-webkit-mask-image:url(assets/img/tools/logo/${t.id}.svg);mask-image:url(assets/img/tools/logo/${t.id}.svg)`;
  return `<div class="tart ${cls}" style="--tint:${t.tint}" aria-hidden="true"><span class="tapp"><i style="${m}"></i></span></div>`};

window.DZT={TOOLS,TX,art};
})();
