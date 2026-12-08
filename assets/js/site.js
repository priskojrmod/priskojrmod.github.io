/* Dzerofour Project · shared script for every page: language, header menu, section highlight,
   reveal on scroll and the tilting cards. A page adds its own text with DZ.text({en:{...},id:{...}})
   and redraws its own parts in DZ.onLang(fn). Elements with data-k get text, data-kh get HTML,
   data-wa get a WhatsApp link with that message. */
(()=>{
const $=id=>document.getElementById(id);
let lang="en";
try{if(localStorage.getItem("dz-lang")==="id")lang="id"}catch(e){}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const WA=t=>"https://wa.me/62895609621497?text="+encodeURIComponent(t);

const L={
en:{home:"Home",patch:"Patch",toolkit:"Toolkit",updates:"Updates",community:"Community",dbid:"Database ID",cta:"Become a member",
  fH:"Ready for the Overhaul Edition?",fP:"One membership: the patch, the launcher and every update while you're active.",
  fTag:"Make your game dreams come true. A project by Prisko Jr Mod.",fc1:"Project",fJoin:"Join",
  fLegal:"© 2026 Dzerofour Project by Prisko Jr Mod. Fan-made, not affiliated with or endorsed by Konami or Electronic Arts. eFootball is a trademark of Konami Digital Entertainment. FC 27 is a trademark of Electronic Arts.",
  wa:"Hi Prisko, I have a question.",top:"Back to top",btn:"ID",btnL:"Ganti ke Bahasa Indonesia",open:"Open menu",close:"Close menu"},
id:{home:"Beranda",patch:"Patch",toolkit:"Toolkit",updates:"Update",community:"Komunitas",dbid:"Database ID",cta:"Jadi member",
  fH:"Siap main Overhaul Edition?",fP:"Satu keanggotaan: patch, launcher, dan semua update selama masa aktif.",
  fTag:"Wujudkan game impianmu. Sebuah proyek dari Prisko Jr Mod.",fc1:"Proyek",fJoin:"Daftar",
  fLegal:"© 2026 Dzerofour Project oleh Prisko Jr Mod. Karya penggemar, tidak berafiliasi dengan atau didukung oleh Konami maupun Electronic Arts. eFootball adalah merek dagang Konami Digital Entertainment. FC 27 adalah merek dagang Electronic Arts.",
  wa:"Halo Prisko, saya mau tanya.",top:"Kembali ke atas",btn:"EN",btnL:"Switch to English",open:"Buka menu",close:"Tutup menu"}};

const renders=[];
const rvObs="IntersectionObserver" in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");rvObs.unobserve(e.target)}}),{threshold:.12}):null;
const reveal=(nodes,step=80)=>[...nodes].forEach((el,i)=>{if(!rvObs||el.classList.contains("rv"))return;el.classList.add("rv");el.style.transitionDelay=(i%3)*step+"ms";rvObs.observe(el)});

/* a card that tilts and catches the light under the pointer (desktop only) */
const tilt=card=>{if(!card||!matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches)return;
  const zone=card.closest(".stage")||card.parentElement;
  zone.addEventListener("pointermove",e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    card.classList.add("live");card.style.setProperty("--ry",((x-.5)*16).toFixed(2)+"deg");card.style.setProperty("--rx",((.5-y)*12).toFixed(2)+"deg");
    card.style.setProperty("--sx",(x*100).toFixed(1)+"%");card.style.setProperty("--sy",(y*100).toFixed(1)+"%")});
  zone.addEventListener("pointerleave",()=>{card.classList.remove("live");["--rx","--ry"].forEach(k=>card.style.setProperty(k,"0deg"));card.style.setProperty("--sx","50%");card.style.setProperty("--sy","50%")})};

window.DZ={get lang(){return lang},T:o=>o==null?"":typeof o==="string"?o:o[lang],esc,WA,reveal,tilt,
  text(d){Object.assign(L.en,d.en);Object.assign(L.id,d.id)},onLang(fn){renders.push(fn)}};

const start=()=>{
  const hdr=$("hdr"),mb=$("menuB");
  const apply=()=>{const t=L[lang];document.documentElement.lang=lang;
    document.querySelectorAll("[data-k]").forEach(a=>{if(t[a.dataset.k]!=null)a.textContent=t[a.dataset.k]});
    document.querySelectorAll("[data-kh]").forEach(a=>{if(t[a.dataset.kh]!=null)a.innerHTML=t[a.dataset.kh]});
    document.querySelectorAll("[data-wa]").forEach(a=>a.href=WA(t[a.dataset.wa]||t.wa));
    $("lang").textContent=t.btn;$("lang").setAttribute("aria-label",t.btnL);
    mb.setAttribute("aria-label",hdr.classList.contains("open")?t.close:t.open);
    document.querySelectorAll(".totop").forEach(a=>a.setAttribute("aria-label",t.top));
    renders.forEach(f=>f())};
  $("lang").onclick=()=>{lang=lang==="en"?"id":"en";try{localStorage.setItem("dz-lang",lang)}catch(e){}apply()};
  mb.onclick=()=>{const o=hdr.classList.toggle("open");mb.setAttribute("aria-expanded",o);apply()};
  $("drop").addEventListener("click",e=>{if(e.target.closest("a")){hdr.classList.remove("open");mb.setAttribute("aria-expanded",false);apply()}});

  /* highlight the menu link of the section in view (only links that point at this page) */
  const here=p=>p.replace(/index\.html$/,"");
  const spy=()=>{hdr.classList.toggle("sc",scrollY>4);let cur="";
    document.querySelectorAll("main section[id],footer[id]").forEach((s,i)=>{if(i===0||s.getBoundingClientRect().top<innerHeight*.4)cur="#"+s.id});
    /* a link to this page without a hash (e.g. Patch on patchoverhaul.html) is current unless a section link is */
    const links=[...document.querySelectorAll(".nav a,.drop a:not(.cta)")],same=a=>here(a.pathname)===here(location.pathname);
    const hit=links.some(a=>same(a)&&a.hash===cur);
    links.forEach(a=>{const on=same(a)&&(a.hash?a.hash===cur:!hit);
      if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")})};
  addEventListener("scroll",spy,{passive:true});
  apply();spy();reveal(document.querySelectorAll("[data-rv]"))};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
