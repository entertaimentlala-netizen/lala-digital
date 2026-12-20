'use strict';
/* ===== FORM PESAN WHATSAPP NALA DIGITAL =====
   Semua tombol pesan WA membuka chat ke 6285136947971 dengan teks
   form isian lengkap, pelanggan tinggal mengisi lalu kirim. */
window.NOMOR_WA_NALA='6285136947971';
window.formPesanWa=function(pilihan){
  pilihan=pilihan||{};
  const baris=[
    'Halo NALA DIGITAL, saya mau pesan undangan digital. Berikut data saya, saya isi lengkap ya:',
    '',
    '— PILIHAN UNDANGAN —',
    'Tema: '+(pilihan.tema||''),
    'Paket (Promo Rp15.000 / Normal Rp25.000 / Premium Rp49.000): '+(pilihan.paket||''),
    'Lagu pilihan (lagu tema / pustaka 1-7 / lagu sendiri): ',
    'Warna / permintaan khusus: ',
    '',
    '— MEMPELAI PRIA —',
    'Nama panggilan: ',
    'Nama lengkap + gelar: ',
    'Anak ke- dari Bapak: ',
    'dan Ibu: ',
    'Alamat / kota asal: ',
    'Instagram: ',
    '',
    '— MEMPELAI WANITA —',
    'Nama panggilan: ',
    'Nama lengkap + gelar: ',
    'Anak ke- dari Bapak: ',
    'dan Ibu: ',
    'Alamat / kota asal: ',
    'Instagram: ',
    '',
    '— ACARA —',
    'Akad — hari/tanggal: ',
    'Akad — jam: ',
    'Akad — tempat & alamat lengkap: ',
    'Akad — link Google Maps: ',
    'Resepsi — hari/tanggal: ',
    'Resepsi — jam: ',
    'Resepsi — tempat & alamat lengkap: ',
    'Resepsi — link Google Maps: ',
    'Dresscode tamu (kalau ada): ',
    '',
    '— ISI UNDANGAN —',
    'Ayat / kutipan pilihan (kalau ada): ',
    'Cerita cinta singkat (kalau mau ditampilkan): ',
    'Foto: saya kirim menyusul di chat ini (foto sampul + galeri)',
    'Amplop digital — bank/e-wallet, nomor, atas nama: ',
    'Alamat kirim kado (kalau mau ditampilkan): ',
    'Nama tamu contoh untuk link undangan: ',
    '',
    '— KONTAK PEMESAN —',
    'Nama pemesan: ',
    'Nomor WA aktif: ',
    'Catatan lain: ',
    '',
    'Terima kasih, ditunggu info pembayaran dan prosesnya ya.'
  ];
  if(pilihan.catatan)baris.splice(2,0,pilihan.catatan,'');
  return baris.join('\n');
};
window.linkWaForm=function(pilihan){
  return 'https://wa.me/'+window.NOMOR_WA_NALA+'?text='+encodeURIComponent(window.formPesanWa(pilihan));
};
/* ubah semua tombol WA statis jadi form, paket/tema terdeteksi dari teks lama */
if(typeof document!=='undefined'){
  const ubahTombolWa=()=>{
    document.querySelectorAll('a[href*="wa.me/6285136947971"]').forEach(a=>{
      if(a.dataset.formWa)return;a.dataset.formWa='1';
      let teksLama='';
      try{teksLama=new URL(a.href).searchParams.get('text')||'';}catch(e){}
      const paket=/Promo/i.test(teksLama)?'Promo Rp15.000':/Normal/i.test(teksLama)?'Normal Rp25.000':/Premium/i.test(teksLama)?'Premium Rp49.000':'';
      const temaMatch=teksLama.match(/tema premium (.+)$/i);
      a.href=window.linkWaForm({paket:paket,tema:temaMatch?temaMatch[1]:''});
    });
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ubahTombolWa);
  else ubahTombolWa();
  /* tombol yang dibuat belakangan (galeri tema dll) ikut diubah saat diklik */
  document.addEventListener('click',e=>{
    const a=e.target.closest&&e.target.closest('a[href*="wa.me/6285136947971"]');
    if(a&&!a.dataset.formWa)ubahTombolWa();
  },true);
}

/* ============================================================
   NALA DIGITAL — Mesin Tema Premium
   Bukan tema ngasal: setiap tema adalah kombinasi terkurasi dari
   25 palet premium x ornamen x tipografi x layout cover x motif,
   disaring aturan kompatibilitas per kategori + aturan kontras.
   Kode tema: ND-<palet>-<ornamen>-<font>-<layout>-<motif>
   Contoh: contoh.html?tema=ND-07-02-01-03-05
   ============================================================ */

/* ---------- 25 palet premium terkurasi ---------- */
/* bg=latar, card=kartu, ink=teks utama, muted=teks sekunder,
   utama=warna judul, aksen=aksen, aksen2=aksen terang,
   cover=[gradasi sampul], coverInk=teks di sampul */
const PALET = [
 /* adat */
 {n:'Sogan Keraton',k:'adat',i:'🛕',bg:'#faf5ec',card:'#ffffff',ink:'#2e2118',muted:'#6d5942',utama:'#3b2416',aksen:'#a87f2e',aksen2:'#e8cf8f',cover:['#6b4426','#241407'],coverInk:'#f7e3ae'},
 {n:'Batik Mega Mendung',k:'adat',i:'🌊',bg:'#f2f6fa',card:'#ffffff',ink:'#1c2b3a',muted:'#4d6379',utama:'#1d4e6b',aksen:'#2e7fa8',aksen2:'#bfe0f2',cover:['#2e6b8f','#12293d'],coverInk:'#e3f2fb'},
 {n:'Songket Palembang',k:'adat',i:'🧵',bg:'#fdf6ec',card:'#ffffff',ink:'#3a1f14',muted:'#7a5138',utama:'#7c2d12',aksen:'#b45309',aksen2:'#f6d9a8',cover:['#9a3412','#431407'],coverInk:'#fdeeda'},
 {n:'Ulos Danau Toba',k:'adat',i:'🏔️',bg:'#f7f3ee',card:'#ffffff',ink:'#2b2118',muted:'#6b5540',utama:'#5b2c1e',aksen:'#9a3412',aksen2:'#e7c9a9',cover:['#7c3a21','#2e150c'],coverInk:'#f9e8d8'},
 {n:'Tenun Ikat Flores',k:'adat',i:'🌺',bg:'#fbf3f0',card:'#ffffff',ink:'#33201c',muted:'#75544c',utama:'#6d28d9',aksen:'#b45309',aksen2:'#f3d9c8',cover:['#5b21b6','#2a0a4a'],coverInk:'#f3e8ff'},
 /* elegan */
 {n:'Hitam Emas Ballroom',k:'elegan',i:'✦',bg:'#12100e',card:'#1d1914',ink:'#efe6d4',muted:'#c9b995',utama:'#e8cf8f',aksen:'#c9a24b',aksen2:'#f3d98b',cover:['#2b241a','#0b0908'],coverInk:'#f3d98b',gelap:1},
 {n:'Navy Safir',k:'elegan',i:'💎',bg:'#0f172a',card:'#1a2742',ink:'#e8eefc',muted:'#aebedd',utama:'#dbe7ff',aksen:'#93b8f5',aksen2:'#dbe7ff',cover:['#1e3a5f','#0a1226'],coverInk:'#e8eefc',gelap:1},
 {n:'Burgundy Velvet',k:'elegan',i:'🍷',bg:'#1c0f14',card:'#2b1620',ink:'#f7e8ec',muted:'#d3aebb',utama:'#f3d3dc',aksen:'#c96f8a',aksen2:'#f3d3dc',cover:['#5b2135','#220a14'],coverInk:'#fbe9ee',gelap:1},
 {n:'Champagne Ivory',k:'elegan',i:'🥂',bg:'#fdfaf3',card:'#ffffff',ink:'#3a3226',muted:'#756a54',utama:'#57492c',aksen:'#a8894a',aksen2:'#ecdfba',cover:['#6f5a36','#453a22'],coverInk:'#fdf6e0'},
 {n:'Charcoal Platinum',k:'elegan',i:'◆',bg:'#16181d',card:'#21242c',ink:'#eceef2',muted:'#b6bcc9',utama:'#f2f4f8',aksen:'#c8cfdb',aksen2:'#ffffff',cover:['#333945','#101216'],coverInk:'#f2f4f8',gelap:1},
 /* floral */
 {n:'Blush Peony',k:'floral',i:'🌸',bg:'#fdf5f6',card:'#ffffff',ink:'#3d2129',muted:'#7d5260',utama:'#6e3542',aksen:'#c26d85',aksen2:'#f9dbe2',cover:['#8f465c','#4a2230'],coverInk:'#ffe3ea'},
 {n:'Lavender Provence',k:'floral',i:'🪻',bg:'#f7f4fc',card:'#ffffff',ink:'#2e2440',muted:'#655a80',utama:'#4c3a75',aksen:'#7c63b8',aksen2:'#e2d8f7',cover:['#6d54a8','#2c1e4d'],coverInk:'#efe9ff'},
 {n:'Sage Botanical',k:'floral',i:'🌿',bg:'#f4f8f2',card:'#ffffff',ink:'#22301f',muted:'#52664e',utama:'#2f4636',aksen:'#5c7a5e',aksen2:'#dcead9',cover:['#47634a','#1e2f23'],coverInk:'#e6f2dc'},
 {n:'Terracotta Bloom',k:'floral',i:'🌼',bg:'#fdf4ec',card:'#ffffff',ink:'#3a2417',muted:'#7d5a40',utama:'#7c3f21',aksen:'#c2693a',aksen2:'#f6ddc8',cover:['#94481f','#4a2410'],coverInk:'#fdeeda'},
 {n:'Mawar Dusty',k:'floral',i:'🌹',bg:'#faf3f2',card:'#ffffff',ink:'#38252a',muted:'#775c62',utama:'#71404c',aksen:'#a86a78',aksen2:'#efdcdf',cover:['#7d4a58','#3d1e27'],coverInk:'#fbeef0'},
 /* islami */
 {n:'Zamrud Madinah',k:'islami',i:'☪',bg:'#f2f7f2',card:'#ffffff',ink:'#17301f',muted:'#4a6b52',utama:'#14532d',aksen:'#1e7a45',aksen2:'#dcead9',cover:['#1e6b45','#0b2e1c'],coverInk:'#f7e7bd'},
 {n:'Teal Andalusia',k:'islami',i:'🕌',bg:'#eff7f7',card:'#ffffff',ink:'#14302f',muted:'#476b68',utama:'#0f4c4c',aksen:'#17807c',aksen2:'#d3ecea',cover:['#14665f','#072726'],coverInk:'#e0f5f2'},
 {n:'Pasir Nabawi',k:'islami',i:'🌙',bg:'#faf6ec',card:'#ffffff',ink:'#38301e',muted:'#71644a',utama:'#5c4d26',aksen:'#a8894a',aksen2:'#ecdfba',cover:['#7a6535','#332a12'],coverInk:'#fdf3d8'},
 {n:'Ungu Ramadhan',k:'islami',i:'✨',bg:'#171126',card:'#241a3d',ink:'#efe9ff',muted:'#c2b3e6',utama:'#e6dcff',aksen:'#a78bfa',aksen2:'#e6dcff',cover:['#3b2a6b','#140b2e'],coverInk:'#f3efff',gelap:1},
 /* minimalis */
 {n:'Putih Galeri',k:'minimalis',i:'◐',bg:'#fbfbf9',card:'#ffffff',ink:'#1f1f1d',muted:'#5c5c56',utama:'#26261f',aksen:'#8a7a52',aksen2:'#e8e2d2',cover:['#4a463c','#1c1a15'],coverInk:'#f7f3e8'},
 {n:'Abu Skandinavia',k:'minimalis',i:'○',bg:'#f4f5f6',card:'#ffffff',ink:'#23272c',muted:'#59636e',utama:'#2e3742',aksen:'#64748b',aksen2:'#dde4ec',cover:['#55677c','#232c38'],coverInk:'#eef3f9'},
 {n:'Krem Monokrom',k:'minimalis',i:'◑',bg:'#f8f3ea',card:'#fffdf8',ink:'#332b20',muted:'#6f6250',utama:'#443a2a',aksen:'#9a8461',aksen2:'#eaddc4',cover:['#6d5c40','#2e2618'],coverInk:'#faf2df'},
 /* rustic */
 {n:'Gandum Senja',k:'rustic',i:'🌾',bg:'#f6efe3',card:'#fffaf0',ink:'#38291c',muted:'#755c42',utama:'#5b4232',aksen:'#a9744f',aksen2:'#ead9c2',cover:['#7d5a38','#4a3423'],coverInk:'#fff0d6'},
 {n:'Hutan Pinus',k:'rustic',i:'🌲',bg:'#f1f4ec',card:'#fcfdf8',ink:'#22301f',muted:'#54634c',utama:'#33472c',aksen:'#6d8a5a',aksen2:'#dde8d2',cover:['#4c6440','#1e2c18'],coverInk:'#edf5e2'},
 {n:'Tanah Liat',k:'rustic',i:'🏺',bg:'#f9f1e8',card:'#fffaf4',ink:'#3a2718',muted:'#7a5a3e',utama:'#6b3f22',aksen:'#b0703f',aksen2:'#f0dcc4',cover:['#96592e','#40220e'],coverInk:'#fdeeda'}
];

/* ---------- 10 gaya ornamen / bingkai ---------- */
const ORNAMEN = [
 {n:'Ganda Klasik',ep:'Klasik'},
 {n:'Lengkung Kubah',ep:'Kubah'},
 {n:'Jahit Rustic',ep:'Jahit'},
 {n:'Siku Editorial',ep:'Editorial'},
 {n:'Oval Anggun',ep:'Oval'},
 {n:'Garis Tipis',ep:'Minimal'},
 {n:'Titik Mutiara',ep:'Mutiara'},
 {n:'Ukiran Sudut',ep:'Ukiran'},
 {n:'Tanpa Bingkai',ep:'Bersih'},
 {n:'Mahkota Emas',ep:'Mahkota'}
];

/* ---------- 8 pasangan tipografi (script + judul) ---------- */
const FONT = [
 {n:'Great Vibes × Playfair',ep:'Anggun',script:"'Great Vibes',cursive",judul:"'Playfair Display',Georgia,serif"},
 {n:'Parisienne × Cormorant',ep:'Paris',script:"'Parisienne',cursive",judul:"'Cormorant Garamond',Georgia,serif"},
 {n:'Alex Brush × Marcellus',ep:'Roma',script:"'Alex Brush',cursive",judul:"'Marcellus',Georgia,serif"},
 {n:'Pinyon × Cinzel',ep:'Kerajaan',script:"'Pinyon Script',cursive",judul:"'Cinzel',Georgia,serif"},
 {n:'Sacramento × Libre Baskerville',ep:'Sastra',script:"'Sacramento',cursive",judul:"'Libre Baskerville',Georgia,serif"},
 {n:'Dancing × Quicksand',ep:'Ceria',script:"'Dancing Script',cursive",judul:"'Quicksand',sans-serif"},
 {n:'Allura × EB Garamond',ep:'Puitis',script:"'Allura',cursive",judul:"'EB Garamond',Georgia,serif"},
 {n:'Herr Von × Jost',ep:'Modern',script:"'Herr Von Muellerhoff',cursive",judul:"'Jost',sans-serif"}
];

/* ---------- 5 layout cover ---------- */
const LAYOUT = [
 {n:'Tengah Klasik'},{n:'Kartu Melayang'},{n:'Bawah Sinematik'},
 {n:'Monogram Lingkaran'},{n:'Editorial Kiri'}
];

/* ---------- 10 motif latar ---------- */
const MOTIF = [
 {n:'Polos Bersih'},{n:'Titik Halus'},{n:'Garis Diagonal'},{n:'Bunga Sudut'},
 {n:'Daun Lembut'},{n:'Geometri Bintang'},{n:'Kawung'},{n:'Ombak'},
 {n:'Tabur Bintang'},{n:'Kotak Halus'}
];

/* ---------- aturan kompatibilitas per kategori ----------
   Tiap kategori hanya boleh memakai ornamen/motif/font/layout
   yang cocok karakternya. Inilah yang membuat kombinasi tetap
   premium, bukan asal campur. Indeks mengacu daftar di atas. */
const ATURAN = {
 adat:      {o:[0,1,7,9], m:[6,7,1,3], f:[0,3,6,2], l:[0,1,3]},
 elegan:    {o:[0,4,5,9], m:[0,8,1,5], f:[3,2,0,7], l:[0,2,3]},
 floral:    {o:[4,6,1,8], m:[3,4,1,0], f:[1,6,5,0], l:[0,1,2]},
 islami:    {o:[1,7,0,6], m:[5,6,1,8], f:[0,2,6,1], l:[0,1,3]},
 minimalis: {o:[5,8,3,4], m:[0,9,1,2], f:[7,5,2,4], l:[4,0,2]},
 rustic:    {o:[2,8,4,7], m:[4,2,0,7], f:[5,4,1,6], l:[1,0,2]}
};

/* ---------- kontras (WCAG) ---------- */
function _lum(hex){
  const c=hex.replace('#','');
  const v=[0,2,4].map(i=>parseInt(c.substr(i,2),16)/255)
    .map(x=>x<=0.03928?x/12.92:Math.pow((x+0.055)/1.055,2.4));
  return 0.2126*v[0]+0.7152*v[1]+0.0722*v[2];
}
function kontras(a,b){
  const x=_lum(a),y=_lum(b);
  return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05);
}
/* palet lolos bila: teks utama >=7, teks sekunder >=4.5,
   aksen (teks besar) >=3, teks sampul >=4.5 di kedua ujung gradasi */
function paletLolos(p){
  return kontras(p.ink,p.bg)>=7 && kontras(p.ink,p.card)>=7 &&
         kontras(p.muted,p.bg)>=4.5 && kontras(p.muted,p.card)>=4.5 &&
         kontras(p.aksen,p.bg)>=3 &&
         kontras(p.coverInk,p.cover[0])>=4.5 &&
         kontras(p.coverInk,p.cover[1])>=4.5;
}

/* ---------- enumerasi kombinasi valid ---------- */
const pad2=n=>String(n+1).padStart(2,'0');
function buatTema(pi,oi,fi,li,mi){
  const p=PALET[pi];
  return {
    kode:`ND-${pad2(pi)}-${pad2(oi)}-${pad2(fi)}-${pad2(li)}-${pad2(mi)}`,
    nama:`${p.n} ${ORNAMEN[oi].ep} ${FONT[fi].ep}`,
    kategori:p.k, palet:pi, ornamen:oi, font:fi, layout:li, motif:mi
  };
}
function semuaTema(){
  const hasil=[];
  PALET.forEach((p,pi)=>{
    if(!paletLolos(p)) return;
    const a=ATURAN[p.k];
    for(const oi of a.o) for(const fi of a.f)
      for(const li of a.l) for(const mi of a.m)
        hasil.push(buatTema(pi,oi,fi,li,mi));
  });
  return hasil;
}
function temaDariKode(kode){
  const m=/^[LN]D-(\d{2})-(\d{2})-(\d{2})-(\d{2})-(\d{2})$/i.exec(String(kode||'').trim());
  if(!m) return null;
  const [pi,oi,fi,li,mi]=m.slice(1).map(x=>parseInt(x,10)-1);
  if(!PALET[pi]||!ORNAMEN[oi]||!FONT[fi]||!LAYOUT[li]||!MOTIF[mi]) return null;
  const a=ATURAN[PALET[pi].k];
  if(!a.o.includes(oi)||!a.f.includes(fi)||!a.l.includes(li)||!a.m.includes(mi)) return null;
  if(!paletLolos(PALET[pi])) return null;
  return buatTema(pi,oi,fi,li,mi);
}
const urlTema=t=>`contoh.html?tema=${t.kode}&to=Bapak%2FIbu%20Tamu%20Undangan`;

/* ---------- Premium Bebas Desain ----------
   Pembeli Premium bebas menggabungkan palet/font/ornamen/layout/
   motif apa pun (tanpa aturan kategori), atau warna custom sendiri.
   Kode desain: NDC-<palet>-<ornamen>-<font>-<layout>-<motif>
   warna custom: NDC-X-<ornamen>-<font>-<layout>-<motif>-<24 hex:
   latar+utama+aksen+sampul>. Kode bisa dibuka lagi persis sama di
   contoh.html?desain=<kode>. */
function _rgb(hex){
  const c=String(hex).replace('#','');
  return [0,2,4].map(i=>parseInt(c.substr(i,2),16));
}
function _hex(rgb){
  return '#'+rgb.map(v=>Math.max(0,Math.min(255,Math.round(v)))
    .toString(16).padStart(2,'0')).join('');
}
/* campur dua warna hex, t=0 hasil a, t=1 hasil b */
function campur(a,b,t){
  const x=_rgb(a),y=_rgb(b);
  return _hex(x.map((v,i)=>v+(y[i]-v)*t));
}
/* turunkan palet lengkap yang terbaca dari 4 warna pilihan pembeli.
   Teks utama/sekunder dan tinta sampul dipilih otomatis yang paling
   kontras; warna judul/aksen yang terlalu dekat latar diperingatkan. */
function paletDariWarna(w){
  const bg=w.bg, utama=w.utama, aksen=w.aksen, sampul=w.sampul;
  const gelap=_lum(bg)<0.18;
  const ink=kontras('#211a12',bg)>=kontras('#f8f3e9',bg)?'#211a12':'#f8f3e9';
  const card=gelap?campur(bg,'#ffffff',0.09):campur(bg,'#ffffff',0.65);
  let muted=campur(ink,bg,0.38);
  for(let i=0;i<12&&kontras(muted,bg)<4.5;i++) muted=campur(muted,ink,0.18);
  const cover=[sampul,campur(sampul,'#000000',0.45)];
  const tintaSampul=['#ffffff','#211a12']
    .map(c=>[c,Math.min(kontras(c,cover[0]),kontras(c,cover[1]))])
    .sort((a,b)=>b[1]-a[1])[0];
  const peringatan=[];
  if(kontras(ink,bg)<7)
    peringatan.push('Warna latar terlalu di tengah (tidak cukup terang/gelap), teks jadi kurang tegas. Geser latar lebih terang atau lebih gelap.');
  if(kontras(utama,bg)<3)
    peringatan.push('Warna judul terlalu dekat dengan warna latar, judul sulit dibaca. Pilih warna judul yang lebih gelap/terang dari latar.');
  if(kontras(aksen,bg)<3)
    peringatan.push('Warna aksen terlalu dekat dengan warna latar, tombol dan hiasan jadi samar.');
  if(tintaSampul[1]<4.5)
    peringatan.push('Warna sampul terlalu di tengah, tulisan di sampul kurang tegas. Geser warna sampul lebih gelap atau lebih terang.');
  return {
    palet:{n:'Warna Custom',k:'custom',i:'🎨',bg,card,ink,muted,utama,aksen,
      aksen2:campur(aksen,bg,0.75),cover,coverInk:tintaSampul[0],gelap:gelap?1:0},
    peringatan
  };
}
/* geser warna menjauhi latar sampai kontrasnya cukup (perbaiki otomatis) */
function perbaikiKontras(warna,bg,target){
  const ke=kontras('#000000',bg)>=kontras('#ffffff',bg)?'#000000':'#ffffff';
  let hasil=warna;
  for(let i=0;i<24&&kontras(hasil,bg)<target;i++) hasil=campur(hasil,ke,0.12);
  return hasil;
}
function kodeDesain(s){
  const ekor=`${pad2(s.ornamen)}-${pad2(s.font)}-${pad2(s.layout)}-${pad2(s.motif)}`;
  if(s.warna){
    const hex=[s.warna.bg,s.warna.utama,s.warna.aksen,s.warna.sampul]
      .map(c=>c.replace('#','').toUpperCase()).join('');
    return `NDC-X-${ekor}-${hex}`;
  }
  return `NDC-${pad2(s.palet)}-${ekor}`;
}
function desainDariKode(kode){
  const teks=String(kode||'').trim().toUpperCase();
  let m=/^[LN]DC-(\d{2})-(\d{2})-(\d{2})-(\d{2})-(\d{2})$/.exec(teks);
  if(m){
    const [pi,oi,fi,li,mi]=m.slice(1).map(x=>parseInt(x,10)-1);
    if(!PALET[pi]||!ORNAMEN[oi]||!FONT[fi]||!LAYOUT[li]||!MOTIF[mi]) return null;
    return {kode:teks,paletObj:PALET[pi],palet:pi,warna:null,peringatan:[],
      nama:`${PALET[pi].n} ${ORNAMEN[oi].ep} ${FONT[fi].ep}`,
      ornamen:oi,font:fi,layout:li,motif:mi};
  }
  m=/^[LN]DC-X-(\d{2})-(\d{2})-(\d{2})-(\d{2})-([0-9A-F]{24})$/.exec(teks);
  if(m){
    const [oi,fi,li,mi]=m.slice(1,5).map(x=>parseInt(x,10)-1);
    if(!ORNAMEN[oi]||!FONT[fi]||!LAYOUT[li]||!MOTIF[mi]) return null;
    const h=m[5];
    const warna={bg:'#'+h.slice(0,6).toLowerCase(),utama:'#'+h.slice(6,12).toLowerCase(),
      aksen:'#'+h.slice(12,18).toLowerCase(),sampul:'#'+h.slice(18,24).toLowerCase()};
    const {palet,peringatan}=paletDariWarna(warna);
    return {kode:teks,paletObj:palet,palet:null,warna,peringatan,
      nama:`Desain Custom ${ORNAMEN[oi].ep} ${FONT[fi].ep}`,
      ornamen:oi,font:fi,layout:li,motif:mi};
  }
  return null;
}

/* ---------- terapkan tema ke halaman contoh ---------- */
function terapkanTema(t){
  terapkanPalet(PALET[t.palet],t,
    `Tema <b>${t.nama}</b> · Kode <b>${t.kode}</b>`,
    'Halo NALA DIGITAL, saya mau pesan undangan tema '+t.nama+' (kode '+t.kode+')');
}
function terapkanDesain(d){
  terapkanPalet(d.paletObj,d,
    `Desain Bebas Premium <b>${d.nama}</b> · Kode <b>${d.kode}</b>`,
    'Halo NALA DIGITAL, saya mau pesan undangan Premium Bebas Desain kode '+d.kode);
}
function terapkanPalet(p,t,labelHtml,pesanWa){
  const b=document.body;
  b.classList.add('tema-custom');
  b.dataset.tema='custom';
  b.dataset.ornamen=t.ornamen; b.dataset.layout=t.layout; b.dataset.motif=t.motif;
  const s=b.style;
  s.setProperty('--u-bg',p.bg); s.setProperty('--u-card',p.card);
  s.setProperty('--u-ink',p.ink); s.setProperty('--u-muted2',p.muted);
  s.setProperty('--u-utama',p.utama); s.setProperty('--u-aksen',p.aksen);
  s.setProperty('--u-aksen2',p.aksen2); s.setProperty('--u-lembut',p.aksen2);
  s.setProperty('--cover-grad',`linear-gradient(160deg,${p.cover[0]},${p.cover[1]})`);
  s.setProperty('--cover-ink',p.coverInk);
  s.setProperty('--font-script',FONT[t.font].script);
  s.setProperty('--font-judul',FONT[t.font].judul);
  /* tinta tombol aksen: pilih hitam/putih yang kontrasnya lebih tinggi */
  s.setProperty('--u-btn-ink', kontras('#ffffff',p.aksen)>=kontras('#1a1208',p.aksen)?'#ffffff':'#1a1208');
  const simbol=document.getElementById('coverSimbol');
  if(simbol) simbol.textContent=p.i;
  const label=document.getElementById('labelTema');
  if(label){
    label.hidden=false;
    label.innerHTML=`${labelHtml} · `+
      `<a target="_blank" rel="noopener" href="${window.linkWaForm?window.linkWaForm({paket:'Premium Rp49.000',tema:t.nama+' ('+t.kode+')',catatan:pesanWa}):'https://wa.me/6285136947971?text='+encodeURIComponent(pesanWa)}">Pesan desain ini</a>`;
  }
  document.title=`Undangan Rizki & Ayu — Tema ${t.nama} (${t.kode}) | NALA DIGITAL`;
  window.__temaCustom=t;
}

/* ---------- galeri tema di index ---------- */
function pasangGaleri(){
  const wadah=document.getElementById('galeriTema');
  if(!wadah) return;
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const semua=semuaTema();
  /* urutan tampil deterministik tapi tersebar antar palet */
  const hash=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h;};
  semua.sort((a,b)=>hash(a.kode)-hash(b.kode));
  const totalEl=document.getElementById('totalTema');
  if(totalEl) totalEl.textContent=semua.length.toLocaleString('id-ID');
  document.querySelectorAll('[data-total-tema]').forEach(el=>el.textContent=semua.length.toLocaleString('id-ID'));
  let kategori='semua', kata='', tampil=24;
  const hasilEl=document.getElementById('hasilTema');
  const btnLagi=document.getElementById('btnTemaLagi');
  function saring(){
    const q=kata.trim().toLowerCase();
    return semua.filter(t=>{
      if(kategori!=='semua'&&t.kategori!==kategori) return false;
      if(!q) return true;
      const p=PALET[t.palet];
      const teks=`${t.nama} ${t.kode} ${p.n} ${t.kategori} ${ORNAMEN[t.ornamen].n} ${FONT[t.font].n} ${LAYOUT[t.layout].n} ${MOTIF[t.motif].n}`.toLowerCase();
      return q.split(/\s+/).every(w=>teks.includes(w));
    });
  }
  function kartu(t){
    const p=PALET[t.palet];
    return `<div class="kartu tema">
      <div class="mini mini-custom" data-ornamen="${t.ornamen}" data-layout="${t.layout}" data-motif="${t.motif}"
        style="background:linear-gradient(160deg,${p.cover[0]},${p.cover[1]});color:${p.coverInk};--font-script:${FONT[t.font].script};--cover-ink:${p.coverInk};--u-aksen:${p.aksen}">
        <div class="simbol">${p.i}</div><div class="kecil2">The Wedding Of</div>
        <div class="script" style="color:${p.coverInk}">Rizki &amp; Ayu</div><div class="tgl">14 · 02 · 2027</div>
      </div>
      <div class="isi"><span class="tag">${esc(t.kategori)}</span>
        <h3>${esc(t.nama)}</h3>
        <p>Kode <b>${t.kode}</b><br>${esc(ORNAMEN[t.ornamen].n)} · ${esc(LAYOUT[t.layout].n)} · Motif ${esc(MOTIF[t.motif].n)}</p>
        <a class="btn" href="${urlTema(t)}">Lihat Contoh Live</a>
        <button class="btn ghost btn-salin-kode" data-kode="${t.kode}" type="button">Salin Kode</button>
      </div></div>`;
  }
  function gambar(){
    const list=saring();
    wadah.innerHTML=list.slice(0,tampil).map(kartu).join('')||
      '<p class="subjudul">Tidak ada tema yang cocok. Coba kata lain, misalnya “emas”, “kubah”, atau kode tema.</p>';
    if(hasilEl) hasilEl.textContent=`Menampilkan ${Math.min(tampil,list.length).toLocaleString('id-ID')} dari ${list.length.toLocaleString('id-ID')} tema premium`;
    if(btnLagi) btnLagi.hidden=list.length<=tampil;
    wadah.querySelectorAll('.btn-salin-kode').forEach(b=>b.addEventListener('click',async()=>{
      try{await navigator.clipboard.writeText(b.dataset.kode);
        const o=b.textContent;b.textContent='✓ Tersalin';setTimeout(()=>b.textContent=o,1500);
      }catch(e){prompt('Salin kode tema:',b.dataset.kode);}
    }));
  }
  document.querySelectorAll('[data-filter-tema]').forEach(chip=>{
    chip.addEventListener('click',()=>{
      kategori=chip.dataset.filterTema; tampil=24;
      document.querySelectorAll('[data-filter-tema]').forEach(c=>c.classList.toggle('aktif',c===chip));
      gambar();
    });
  });
  const cari=document.getElementById('cariTema');
  if(cari) cari.addEventListener('input',()=>{kata=cari.value;tampil=24;gambar();});
  if(btnLagi) btnLagi.addEventListener('click',()=>{tampil+=24;gambar();});
  const btnAcak=document.getElementById('btnTemaAcak');
  if(btnAcak) btnAcak.addEventListener('click',()=>{
    const list=saring(); if(!list.length) return;
    location.href=urlTema(list[Math.floor(Math.random()*list.length)]);
  });
  gambar();
}

/* ---------- boot ---------- */
if(typeof document!=='undefined'){
  const q=new URLSearchParams(location.search);
  const d=desainDariKode(q.get('desain'));
  const t=temaDariKode(q.get('tema'));
  if(d&&document.getElementById('cover')) terapkanDesain(d);
  else if(t&&document.getElementById('cover')) terapkanTema(t);
  pasangGaleri();
  const totalEl=document.getElementById('totalTema');
  if(totalEl&&!document.getElementById('galeriTema'))
    totalEl.textContent=semuaTema().length.toLocaleString('id-ID');
}
if(typeof module!=='undefined'&&module.exports){
  module.exports={PALET,ORNAMEN,FONT,LAYOUT,MOTIF,ATURAN,kontras,paletLolos,semuaTema,temaDariKode,
    campur,paletDariWarna,perbaikiKontras,kodeDesain,desainDariKode};
}
