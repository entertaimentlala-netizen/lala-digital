'use strict';
/* NALA DIGITAL — Studio Bebas Desain Premium.
   Memakai mesin tema tema.js (PALET/ORNAMEN/FONT/LAYOUT/MOTIF,
   paletDariWarna, kodeDesain) tanpa aturan kategori: semua bebas. */
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function salin(teks,btn){
  try{await navigator.clipboard.writeText(teks);
    if(btn){const o=btn.textContent;btn.textContent='✓ Tersalin';setTimeout(()=>btn.textContent=o,1600);}
  }catch(e){prompt('Salin manual:',teks);}
}

const AWAL={palet:0,warna:null,ornamen:0,font:0,layout:0,motif:6};
let state={...AWAL};
const WARNA_INPUT={bg:'warnaBg',utama:'warnaUtama',aksen:'warnaAksen',sampul:'warnaSampul'};
const WARNA_HEX={bg:'hexBg',utama:'hexUtama',aksen:'hexAksen',sampul:'hexSampul'};

function paletAktif(){
  if(state.warna) return paletDariWarna(state.warna);
  return {palet:PALET[state.palet],peringatan:[]};
}
function namaDesain(){
  const dasar=state.warna?'Desain Custom':PALET[state.palet].n;
  return `${dasar} ${ORNAMEN[state.ornamen].ep} ${FONT[state.font].ep}`;
}
function rincian(){
  const baris=[
    ['Palet',state.warna?'Warna custom sendiri':`${PALET[state.palet].n} (${PALET[state.palet].kategori||PALET[state.palet].k})`]
  ];
  if(state.warna){
    baris.push(['Warna latar',state.warna.bg.toUpperCase()]);
    baris.push(['Warna judul',state.warna.utama.toUpperCase()]);
    baris.push(['Warna aksen',state.warna.aksen.toUpperCase()]);
    baris.push(['Warna sampul',state.warna.sampul.toUpperCase()]);
  }
  baris.push(['Huruf',FONT[state.font].n]);
  baris.push(['Bingkai',ORNAMEN[state.ornamen].n]);
  baris.push(['Layout sampul',LAYOUT[state.layout].n]);
  baris.push(['Motif latar',MOTIF[state.motif].n]);
  return baris;
}

/* ---------- bangun pilihan ---------- */
function buatPilihan(wadahId,isi,ambil,atur){
  const wadah=$(wadahId);
  wadah.innerHTML=isi.map((html,i)=>
    `<button type="button" class="opsi" data-i="${i}" aria-pressed="false">${html}</button>`).join('');
  wadah.querySelectorAll('.opsi').forEach(b=>b.addEventListener('click',()=>{
    atur(parseInt(b.dataset.i,10)); gambar();
  }));
  return ()=>wadah.querySelectorAll('.opsi').forEach(b=>{
    const aktif=parseInt(b.dataset.i,10)===ambil();
    b.classList.toggle('aktif',aktif);
    b.setAttribute('aria-pressed',aktif?'true':'false');
  });
}
const tandaiPalet=buatPilihan('pilihanPalet',
  PALET.map(p=>`<span class="swatch" style="background:linear-gradient(140deg,${p.cover[0]},${p.cover[1]})">${p.i}</span><span class="opsi-nama">${esc(p.n)}</span><span class="opsi-kecil">${esc(p.k)}</span>`),
  ()=>state.warna?-1:state.palet,
  i=>{state.palet=i;state.warna=null;});
const tandaiFont=buatPilihan('pilihanFont',
  FONT.map(f=>`<span class="opsi-script" style="font-family:${f.script}">Rizki &amp; Ayu</span><span class="opsi-kecil">${esc(f.n)}</span>`),
  ()=>state.font, i=>{state.font=i;});
const tandaiOrnamen=buatPilihan('pilihanOrnamen',
  ORNAMEN.map(o=>`<span class="opsi-nama">${esc(o.n)}</span>`),
  ()=>state.ornamen, i=>{state.ornamen=i;});
const tandaiLayout=buatPilihan('pilihanLayout',
  LAYOUT.map(l=>`<span class="opsi-nama">${esc(l.n)}</span>`),
  ()=>state.layout, i=>{state.layout=i;});
const tandaiMotif=buatPilihan('pilihanMotif',
  MOTIF.map(m=>`<span class="opsi-nama">${esc(m.n)}</span>`),
  ()=>state.motif, i=>{state.motif=i;});

/* ---------- warna custom ---------- */
function warnaDariInput(){
  return {bg:$('warnaBg').value,utama:$('warnaUtama').value,
          aksen:$('warnaAksen').value,sampul:$('warnaSampul').value};
}
function sinkronInputWarna(w){
  for(const k of Object.keys(WARNA_INPUT)){
    $(WARNA_INPUT[k]).value=w[k];
    $(WARNA_HEX[k]).textContent=w[k].toLowerCase();
  }
}
for(const k of Object.keys(WARNA_INPUT)){
  $(WARNA_INPUT[k]).addEventListener('input',()=>{
    state.warna=warnaDariInput();
    $(WARNA_HEX[k]).textContent=$(WARNA_INPUT[k]).value;
    gambar();
  });
}
$('btnResetWarna').addEventListener('click',()=>{state.warna=null;gambar();});
$('btnPerbaiki').addEventListener('click',()=>{
  if(!state.warna) return;
  const w={...state.warna};
  w.utama=perbaikiKontras(w.utama,w.bg,3.2);
  w.aksen=perbaikiKontras(w.aksen,w.bg,3.2);
  /* sampul terlalu di tengah: geser menjauhi abu tengah */
  if(Math.min(kontras('#ffffff',w.sampul),kontras('#211a12',w.sampul))<4.5)
    w.sampul=campur(w.sampul,kontras('#ffffff',w.sampul)>=kontras('#211a12',w.sampul)?'#000000':'#ffffff',0.35);
  state.warna=w; gambar();
});

/* ---------- tab pratinjau ---------- */
function tab(isi){
  $('pvCover').hidden=isi; $('pvIsi').hidden=!isi;
  $('tabSampul').classList.toggle('aktif',!isi);
  $('tabIsi').classList.toggle('aktif',isi);
}
$('tabSampul').addEventListener('click',()=>tab(false));
$('tabIsi').addEventListener('click',()=>tab(true));

/* ---------- acak & reset ---------- */
$('btnAcak').addEventListener('click',()=>{
  const acak=n=>Math.floor(Math.random()*n);
  state={palet:acak(PALET.length),warna:null,ornamen:acak(ORNAMEN.length),
         font:acak(FONT.length),layout:acak(LAYOUT.length),motif:acak(MOTIF.length)};
  gambar();
});
$('btnReset').addEventListener('click',()=>{state={...AWAL};gambar();});

/* ---------- gambar ulang semuanya ---------- */
function gambar(){
  const {palet:p,peringatan}=paletAktif();
  const pv=$('pv');
  pv.dataset.ornamen=state.ornamen;
  pv.dataset.layout=state.layout;
  pv.dataset.motif=state.motif;
  const s=pv.style;
  s.setProperty('--u-bg',p.bg); s.setProperty('--u-card',p.card);
  s.setProperty('--u-ink',p.ink); s.setProperty('--u-muted2',p.muted);
  s.setProperty('--u-utama',p.utama); s.setProperty('--u-aksen',p.aksen);
  s.setProperty('--u-aksen2',p.aksen2); s.setProperty('--u-lembut',p.aksen2);
  s.setProperty('--cover-grad',`linear-gradient(160deg,${p.cover[0]},${p.cover[1]})`);
  s.setProperty('--cover-ink',p.coverInk);
  s.setProperty('--font-script',FONT[state.font].script);
  s.setProperty('--font-judul',FONT[state.font].judul);
  s.setProperty('--u-btn-ink',kontras('#ffffff',p.aksen)>=kontras('#1a1208',p.aksen)?'#ffffff':'#1a1208');
  $('pvSimbol').textContent=p.i;

  if(!state.warna)
    sinkronInputWarna({bg:p.bg,utama:p.utama,aksen:p.aksen,sampul:p.cover[0]});
  $('btnResetWarna').hidden=!state.warna;

  const kotakPeringatan=$('peringatan');
  if(peringatan.length){
    kotakPeringatan.hidden=false;
    kotakPeringatan.innerHTML='<b>⚠ Peringatan keterbacaan</b><ul>'+
      peringatan.map(t=>`<li>${esc(t)}</li>`).join('')+'</ul>'+
      '<p>Desain tetap bisa dipesan, tapi tamu mungkin sulit membacanya. Kami sarankan diperbaiki dulu.</p>';
    $('btnPerbaiki').hidden=false;
  }else{
    kotakPeringatan.hidden=true;
    $('btnPerbaiki').hidden=true;
  }

  tandaiPalet(); tandaiFont(); tandaiOrnamen(); tandaiLayout(); tandaiMotif();

  const kode=kodeDesain(state);
  const nama=namaDesain();
  const baris=rincian();
  $('kodeDesain').textContent=kode;
  $('rincianDesain').innerHTML=
    `<li><span>Nama desain</span><b>${esc(nama)}</b></li>`+
    baris.map(([k,v])=>`<li><span>${esc(k)}</span><b>${esc(v)}</b></li>`).join('');
  const tautanPratinjau=new URL(`contoh.html?desain=${kode}&to=Bapak%2FIbu%20Tamu%20Undangan`,location.href).href;
  $('btnPratinjauPenuh').href=tautanPratinjau;
  const pesan=[
    'Halo NALA DIGITAL, saya mau pesan undangan paket Premium (Rp49.000) dengan desain rancangan saya sendiri di Studio Bebas Desain.',
    '',
    `Kode desain: ${kode}`,
    `Nama desain: ${nama}`,
    ...baris.map(([k,v])=>`${k}: ${v}`),
    '',
    `Pratinjau desain saya: ${tautanPratinjau}`
  ].join('\n');
  $('btnPesanWa').href=window.linkWaForm?window.linkWaForm({paket:'Premium Rp49.000',tema:'Studio Bebas Desain — '+nama+' ('+kode+')',catatan:pesan}):`https://wa.me/6285136947971?text=${encodeURIComponent(pesan)}`;
  $('btnSalinKode').onclick=e=>salin(kode,e.currentTarget);
  $('btnSalinRincian').onclick=e=>salin(pesan,e.currentTarget);
}
gambar();
