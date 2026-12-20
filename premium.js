'use strict';
/* ============================================================
   NALA DIGITAL — Tema Premium Batch 1 (10 tema)
   Setiap tema dirancang satu-satu sebagai desain utuh:
   palet + ornamen SVG original + tipografi + layout sampul khas.
   Bukan kombinasi otomatis. Demo: contoh.html?tema=<slug>
   ============================================================ */
const TEMA_PREMIUM=[
{slug:'jawa-keraton',nama:'Jawa Keraton',tag:'Adat Jawa',layout:'keraton',
 desc:'Foto mempelai besar berbingkai ukiran emas, gunungan detail, tekstur batik sogan, kelopak melati jatuh. Sakral dan mewah seperti prosesi di pendapa keraton.',
 bg:'#faf3e6',card:'#fffdf7',ink:'#2e1d10',muted:'#6f563d',utama:'#3d2412',aksen:'#a87c2a',lembut:'#ecd9ae',
 cover:['#5a3a1e','#1d0f05'],coverInk:'#f3d98b',script:"'Pinyon Script',cursive",judul:"'Cinzel Decorative',Georgia,serif",
 svg:'<path d="M60 6 104 96H16Z"/><path d="M60 26 90 96H30Z"/><path d="M60 48 76 96H44Z"/><circle cx="60" cy="70" r="7"/><path d="M8 96h104M20 106h80"/>'},
{slug:'sunda-priangan',nama:'Sunda Priangan',tag:'Adat Sunda',layout:'lengkung',
 desc:'Hijau daun teh dan krem susu dengan lengkung kujang abstrak. Sejuk, lembut, menenangkan.',
 bg:'#f4f7ee',card:'#ffffff',ink:'#22301f',muted:'#56684f',utama:'#2c4a2e',aksen:'#7a9a52',lembut:'#dde8cd',
 cover:['#3d6038','#16281a'],coverInk:'#eef5dc',script:"'Parisienne',cursive",judul:"'Italiana',Georgia,serif",
 svg:'<path d="M60 8c26 22 30 52 6 78-6 7-16 12-24 12 16-8 24-24 22-42C62 34 54 18 60 8Z"/><path d="M38 98c10-30 18-56 22-84"/><path d="M20 108c26-10 54-10 80 0"/>'},
{slug:'minang-gonjong',nama:'Minang Gonjong',tag:'Adat Minang',layout:'gonjong',
 desc:'Merah marun, hitam, dan emas songket dengan garis atap gonjong. Gagah dan meriah khas Minangkabau.',
 bg:'#fdf6ec',card:'#ffffff',ink:'#33190f',muted:'#7a5138',utama:'#6d1f12',aksen:'#b8862b',lembut:'#f0d9ac',
 cover:['#7c2415','#2a0d06'],coverInk:'#fbe3b8',script:"'Rouge Script',cursive",judul:"'Marcellus',Georgia,serif",
 svg:'<path d="M14 44 60 16l46 28"/><path d="M8 58 60 28l52 30"/><path d="M28 58v34M92 58v34M28 92h64"/><path d="M44 92V72h32v20"/><path d="M14 104h92"/>'},
{slug:'bali-pura',nama:'Bali Pura',tag:'Adat Bali',layout:'bawah',
 desc:'Bata terakota, pasir, dan hijau tropis dengan tingkatan pura abstrak. Hangat seperti senja di Bali.',
 bg:'#fbf3e8',card:'#ffffff',ink:'#38241a',muted:'#7d5c48',utama:'#7a3b22',aksen:'#c2693a',lembut:'#f2ddc4',
 cover:['#8a4a2a','#33190c'],coverInk:'#ffe9d2',script:"'Alex Brush',cursive",judul:"'Prata',Georgia,serif",
 svg:'<path d="M48 14h24M42 30h36M36 46h48M30 62h60M24 78h72M18 94h84"/><path d="M60 4v10"/><circle cx="60" cy="4" r="2.5"/><path d="M14 106h92"/>'},
{slug:'elegan-noir',nama:'Elegan Noir Emas',tag:'Elegan Mewah',layout:'deco',
 desc:'Hitam pekat, emas champagne, garis art-deco. Glamor malam ballroom, versi paling mewah kami.',
 bg:'#100e0c',card:'#1c1813',ink:'#f0e7d3',muted:'#c9b995',utama:'#e8cf8f',aksen:'#c9a24b',lembut:'#33291a',
 cover:['#241c12','#070605'],coverInk:'#f3d98b',script:"'Monsieur La Doulaise',cursive",judul:"'Playfair Display',Georgia,serif",gelap:1,
 svg:'<path d="M60 92V30M60 92 34 42M60 92l26-50M60 92 18 62M60 92l42-30"/><circle cx="60" cy="24" r="7"/><path d="M24 100h72M36 108h48"/>'},
{slug:'floral-peony',nama:'Floral Peony',tag:'Floral',layout:'sudut-bunga',
 desc:'Peony merah muda, sage, dan ivory dengan kelopak berlapis. Romantis, segar, sangat feminin.',
 bg:'#fdf6f4',card:'#ffffff',ink:'#3d2129',muted:'#7d5260',utama:'#6e3542',aksen:'#c26d85',lembut:'#f6dbe0',
 cover:['#96536a','#3d1c28'],coverInk:'#ffe9ee',script:"'Ms Madi',cursive",judul:"'Lora',Georgia,serif",
 svg:'<circle cx="60" cy="56" r="13"/><path d="M60 30c10 8 10 18 0 26-10-8-10-18 0-26ZM60 82c-10-8-10-18 0-26 10 8 10 18 0 26ZM34 56c8-10 18-10 26 0-8 10-18 10-26 0ZM86 56c-8 10-18 10-26 0 8-10 18-10 26 0Z"/><path d="M38 96c14 8 30 8 44 0"/>'},
{slug:'islami-zamrud',nama:'Islami Zamrud',tag:'Islami',layout:'kubah',
 desc:'Zamrud dalam dan emas lembut, bintang delapan dan lengkung kubah. Tenang, sakral, berkelas.',
 bg:'#f2f7f1',card:'#ffffff',ink:'#17301f',muted:'#4a6b52',utama:'#0f4a2c',aksen:'#b9975b',lembut:'#dcead9',
 cover:['#145c38','#072417'],coverInk:'#f7e7bd',script:"'Fleur De Leah',cursive",judul:"'Cinzel',Georgia,serif",
 svg:'<path d="M60 14l11 24 26-8-15 22 15 22-26-8L60 90 49 66l-26 8 15-22-15-22 26 8Z"/><circle cx="60" cy="52" r="10"/><path d="M24 104h72"/>'},
{slug:'rustic-bohemian',nama:'Rustic Bohemian',tag:'Rustic',layout:'boho',
 desc:'Terakota pudar, krem pasir, lengkung boho dan pampas. Bebas, hangat, untuk acara outdoor.',
 bg:'#f8f0e4',card:'#fffaf2',ink:'#3a2a1c',muted:'#7a5f46',utama:'#6b4630',aksen:'#c08a5a',lembut:'#eeddc4',
 cover:['#7d5433','#33200f'],coverInk:'#fff1dc',script:"'Sacramento',cursive",judul:"'Fraunces',Georgia,serif",
 svg:'<path d="M28 104V58a32 32 0 0 1 64 0v46"/><path d="M40 104V62a20 20 0 0 1 40 0v42"/><path d="M60 104V44M48 104c0-22 4-36 10-46M72 104c0-22-4-36-10-46"/>'},
{slug:'minimalis-editorial',nama:'Minimalis Editorial',tag:'Minimalis',layout:'editorial',
 desc:'Putih galeri, tinta hitam, satu garis emas. Seperti majalah mode: bersih, tegas, modern.',
 bg:'#fbfaf7',card:'#ffffff',ink:'#1d1c19',muted:'#5f5c54',utama:'#22211d',aksen:'#a8894a',lembut:'#e9e2d2',
 cover:['#3a382f','#14130f'],coverInk:'#f7f2e6',script:"'Herr Von Muellerhoff',cursive",judul:"'Archivo',sans-serif",gelap:1,
 svg:'<path d="M18 100V20M18 20h64"/><circle cx="92" cy="20" r="4"/><path d="M18 100h84"/><path d="M34 84h52"/>'},
{slug:'romantis-blush',nama:'Romantis Blush',tag:'Romantis',layout:'oval',
 desc:'Blush, rose gold, dan ivory dalam bingkai oval karangan daun. Manis dan anggun tanpa berlebihan.',
 bg:'#fdf5f6',card:'#ffffff',ink:'#3a222b',muted:'#7d5561',utama:'#70384a',aksen:'#c98a9b',lembut:'#f7dee4',
 cover:['#8a465e','#351a25'],coverInk:'#ffeaf0',script:"'Allura',cursive",judul:"'Bodoni Moda',Georgia,serif",
 svg:'<ellipse cx="60" cy="56" rx="34" ry="44"/><path d="M34 30c-8 4-12 12-11 20M86 30c8 4 12 12 11 20M34 84c8 7 18 10 26 10s18-3 26-10"/><circle cx="60" cy="56" r="4"/>'},
{slug:'klasik-nala',nama:'Klasik NALA',tag:'Klasik Elegan',layout:'lengkung',
 desc:'Adaptasi fitur template undangan open-source berlisensi MIT (dewanakl/undangan) dengan desain dan branding NALA sendiri: sampul nama tamu, hitung mundur, galeri, RSVP, amplop, musik. Biru malam, perak, dan emas pucat.',
 bg:'#f4f6fa',card:'#ffffff',ink:'#1d2735',muted:'#5a6a7d',utama:'#22344d',aksen:'#b9975b',lembut:'#dfe7f2',
 cover:['#2c4465','#0d1626'],coverInk:'#f0e6cf',script:"'Italianno',cursive",judul:"'Libre Baskerville',Georgia,serif",
 svg:'<path d="M28 104V56a32 32 0 0 1 64 0v48"/><path d="M40 104V60a20 20 0 0 1 40 0v44"/><circle cx="60" cy="34" r="5"/><path d="M18 104h84M60 12v10"/>'}];

/* identitas visual khas tiap tema: pola latar, partikel, gerak, bentuk */
const KARAKTER_TEMA={
 'jawa-keraton':{pola:'kawung',partikel:'melati',gerak:'melayang',bentuk:'lengkung'},
 'sunda-priangan':{pola:'daun-teh',partikel:'daun',gerak:'ayun',bentuk:'lengkung'},
 'minang-gonjong':{pola:'songket',partikel:'emas',gerak:'denyut',bentuk:'gonjong'},
 'bali-pura':{pola:'kamboja',partikel:'kamboja',gerak:'melayang',bentuk:'gerbang'},
 'elegan-noir':{pola:'deco',partikel:'deco',gerak:'kilau',bentuk:'deco'},
 'floral-peony':{pola:'peony',partikel:'kelopak',gerak:'ayun',bentuk:'bulat'},
 'islami-zamrud':{pola:'geometris',partikel:'bintang',gerak:'denyut',bentuk:'kubah'},
 'rustic-bohemian':{pola:'anyaman',partikel:'pampas',gerak:'ayun',bentuk:'boho'},
 'minimalis-editorial':{pola:'garis',partikel:'garis',gerak:'geser',bentuk:'kotak'},
 'romantis-blush':{pola:'mawar',partikel:'mawar',gerak:'melayang',bentuk:'oval'},
 'klasik-nala':{pola:'klasik',partikel:'tanpa',gerak:'diam',bentuk:'lengkung'}};
/* GAYA DESAIN tiap tema: beda beneran, bukan satu cetakan ganti kulit.
   gaya = tata letak sampul; urutan = ritme susunan bagian undangan. */
const GAYA_TEMA={
 'jawa-keraton':{gaya:'sinematik-keraton',urutan:['ayat','profil','cerita','hitung','acara','galeri','rsvp','amplop','protokol']},
 'sunda-priangan':{gaya:'split-lembar',urutan:['profil','ayat','galeri','cerita','hitung','acara','amplop','rsvp','protokol']},
 'minang-gonjong':{gaya:'atap-gonjong',urutan:['hitung','profil','acara','ayat','cerita','galeri','rsvp','amplop','protokol']},
 'bali-pura':{gaya:'sinematik-kiri',urutan:['galeri','profil','ayat','cerita','acara','hitung','amplop','rsvp','protokol']},
 'elegan-noir':{gaya:'medali-deco',urutan:['profil','hitung','galeri','acara','cerita','ayat','amplop','rsvp','protokol']},
 'floral-peony':{gaya:'kartu-bunga',urutan:['ayat','galeri','profil','cerita','hitung','acara','rsvp','amplop','protokol']},
 'islami-zamrud':{gaya:'gerbang-kubah',urutan:['ayat','profil','acara','hitung','cerita','galeri','amplop','rsvp','protokol']},
 'rustic-bohemian':{gaya:'arch-krem',urutan:['galeri','ayat','profil','cerita','acara','hitung','rsvp','amplop','protokol']},
 'minimalis-editorial':{gaya:'editorial-kiri',urutan:['profil','galeri','acara','hitung','cerita','ayat','amplop','rsvp','protokol']},
 'romantis-blush':{gaya:'oval-kartu',urutan:['profil','ayat','galeri','cerita','hitung','acara','rsvp','amplop','protokol']},
 'klasik-nala':{gaya:'kartu-klasik',urutan:['ayat','profil','acara','hitung','galeri','cerita','rsvp','amplop','protokol']}};

/* ===== EFEK KHAS TIAP TEMA: partikel, motif melayang, sudut =====
   Tidak ada elemen generik berulang: kupu/burung emoji, ❀, percik,
   dan kilau yang sama di semua tema sudah dihapus. Tiap tema punya
   partikel + motif pembuka + ornamen sudut sesuai karakternya.
   mode: jatuh | tempat (berkilau di tempat) | naik | geser */
const EFEK_TEMA={
 'jawa-keraton':{partikel:'melati',mode:'jatuh',jumlah:14,percik:14,sudut:'✿'},
 'sunda-priangan':{partikel:'daun',mode:'jatuh',jumlah:12,percik:0,sudut:'❧'},
 'minang-gonjong':{partikel:'emas',mode:'tempat',jumlah:18,percik:0,sudut:'◆'},
 'bali-pura':{partikel:'kamboja',mode:'jatuh',jumlah:11,percik:0,sudut:'✾'},
 'elegan-noir':{partikel:'deco',mode:'naik',jumlah:16,percik:10,sudut:'✦'},
 'floral-peony':{partikel:'kelopak',mode:'jatuh',jumlah:13,percik:0,sudut:'❀'},
 'islami-zamrud':{partikel:'bintang',mode:'tempat',jumlah:14,percik:0,sudut:'✴'},
 'rustic-bohemian':{partikel:'pampas',mode:'naik',jumlah:15,percik:0,sudut:'❦'},
 'minimalis-editorial':{partikel:'garis',mode:'geser',jumlah:7,percik:0,sudut:'—'},
 'romantis-blush':{partikel:'mawar',mode:'jatuh',jumlah:12,percik:0,sudut:'❁'},
 'klasik-nala':{partikel:'tanpa',mode:'diam',jumlah:0,percik:0,sudut:'❖'}};
/* motif melayang pembuka: SVG original, beda tiap tema */
const MOTIF_SVG={
 'jawa-keraton':'<circle cx="50" cy="26" r="15"/><circle cx="73" cy="43" r="15"/><circle cx="64" cy="70" r="15"/><circle cx="36" cy="70" r="15"/><circle cx="27" cy="43" r="15"/><circle cx="50" cy="50" r="8" fill="#d9b45f"/>',
 'sunda-priangan':'<path d="M78 14C46 20 26 42 22 78c34-4 56-26 60-58 0-4-1-6-4-6Z"/><path d="M28 76C42 54 58 38 76 24" stroke="#2c4a2e" stroke-width="3" fill="none"/>',
 'minang-gonjong':'<path d="M50 8 88 50 50 92 12 50Z"/><path d="M50 26 72 50 50 74 28 50Z" fill="#6d1f12"/><circle cx="50" cy="50" r="7"/>',
 'bali-pura':'<g><ellipse cx="50" cy="26" rx="13" ry="22"/><ellipse cx="50" cy="26" rx="13" ry="22" transform="rotate(72 50 50)"/><ellipse cx="50" cy="26" rx="13" ry="22" transform="rotate(144 50 50)"/><ellipse cx="50" cy="26" rx="13" ry="22" transform="rotate(216 50 50)"/><ellipse cx="50" cy="26" rx="13" ry="22" transform="rotate(288 50 50)"/><circle cx="50" cy="50" r="8" fill="#c2693a"/></g>',
 'elegan-noir':'<g stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M50 88V34M50 88 26 46M50 88l24-42M50 88 12 66M50 88l38-22"/></g><circle cx="50" cy="26" r="10"/>',
 'floral-peony':'<circle cx="50" cy="50" r="34" opacity=".45"/><circle cx="50" cy="50" r="24" opacity=".65"/><circle cx="50" cy="50" r="14"/><circle cx="50" cy="50" r="6" fill="#fff"/>',
 'islami-zamrud':'<path d="M50 6l10 26 26-10-16 23 22 16-27 3-3 27-12-24-12 24-3-27-27-3 22-16L14 22l26 10Z"/>',
 'rustic-bohemian':'<path d="M50 96V40" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><ellipse cx="50" cy="30" rx="13" ry="28"/><path d="M50 78C38 66 32 52 32 38M50 78c12-12 18-26 18-40" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round"/>',
 'minimalis-editorial':'<rect x="10" y="44" width="62" height="5"/><rect x="10" y="58" width="40" height="5" opacity=".55"/><circle cx="84" cy="46" r="7"/>',
 'romantis-blush':'<path d="M50 88c-24-6-36-22-32-40 3-15 17-24 32-24s29 9 32 24c4 18-8 34-32 40Z"/><path d="M50 72c-13-3-20-12-18-22 2-9 10-14 18-14s16 5 18 14c2 10-5 19-18 22Z" fill="#fff" opacity=".65"/><circle cx="50" cy="52" r="7"/>',
 'klasik-nala':'<path d="M50 12 84 50 50 88 16 50Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M50 30 68 50 50 70 32 50Z"/><circle cx="50" cy="50" r="4" fill="#f4f6fa"/>'};
function motifPembuka(slug){
  const isi=MOTIF_SVG[slug];if(!isi)return '';
  const svg=`<svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">${isi}</svg>`;
  return `<span class="motif-pembuka motif-${slug} m1">${svg}</span><span class="motif-pembuka motif-${slug} m2">${svg}</span>`;
}
function sudutHtml(slug){
  const g=(EFEK_TEMA[slug]||{}).sudut||'✿';
  return `<span class="sudut-ornamen ka">${g}</span><span class="sudut-ornamen kb">${g}</span><span class="kilau-sapu"></span>`;
}
/* partikel khas: bentuk, arah, dan ritme beda per tema (CSS per kelas) */
function buatPartikel(bingkai,slug){
  const e=EFEK_TEMA[slug];if(!e||!e.jumlah)return;
  for(let i=0;i<e.jumlah;i++){
    const k=document.createElement('span');
    k.className='partikel partikel-'+e.partikel;
    const uk=e.partikel==='garis'?26+Math.random()*30:7+Math.random()*10;
    k.style.width=uk+'px';
    k.style.height=(e.partikel==='garis'?2:e.partikel==='pampas'?uk*2.6:uk*1.25)+'px';
    k.style.left=(Math.random()*94)+'%';
    if(e.mode==='tempat'||e.mode==='geser')k.style.top=(6+Math.random()*82)+'%';
    if(e.mode==='naik')k.style.top='auto',k.style.bottom='-4%';
    k.style.animationDuration=(e.mode==='tempat'?3.2+Math.random()*3.4:9+Math.random()*8)+'s';
    k.style.animationDelay=(-Math.random()*12)+'s';
    bingkai.appendChild(k);
  }
  for(let i=0;i<(e.percik||0);i++){
    const px=document.createElement('span');px.className='percik';
    const uk=4+Math.random()*7;px.style.width=uk+'px';px.style.height=uk+'px';
    px.style.left=(Math.random()*96)+'%';px.style.top=(8+Math.random()*80)+'%';
    px.style.animationDelay=(-Math.random()*5)+'s';bingkai.appendChild(px);
  }
}
const svgPremium=(t,cls)=>`<svg class="${cls||'ornamen-premium'}" viewBox="0 0 120 116" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t.svg}</svg>`;
const escPremium=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* galeri tema premium utama di index */
function pasangGaleriPremium(){
  const wadah=document.getElementById('galeriPremium');
  if(!wadah) return;
  wadah.innerHTML=TEMA_PREMIUM.map(t=>`
  <div class="kartu tema reveal" style="--tema-utama:${t.utama};--tema-aksen:${t.aksen}">
    <div class="mini mini-premium mini-foto layout-${t.layout}" data-mini-tema="${t.slug}" style="background:linear-gradient(165deg,${t.cover[0]},${t.cover[1]});color:${t.coverInk};--font-script:${t.script}">
      <img class="foto-mini" data-foto-tema="${t.slug}" alt="Foto contoh tema ${escPremium(t.nama)}" loading="lazy" hidden>
      <span class="tag-mini">${escPremium(t.tag)}</span><span class="harga-mini">mulai Rp15rb</span>
      <img class="ornamen-mini" data-ornamen-tema="${t.slug}" alt="Ornamen ${escPremium(t.nama)}" hidden>${svgPremium(t)}<div class="kecil2">The Wedding Of</div>
      <div class="script" style="color:${t.coverInk}">Rizki &amp; Ayu</div><div class="tgl">14 · 02 · 2027</div>
    </div>
    <div class="isi"><span class="tag">${escPremium(t.tag)}</span><h3>${escPremium(t.nama)}</h3>
    <p>${escPremium(t.desc)}</p>
    <div class="aksi-tema"><a class="btn tema-utama" href="contoh.html?tema=${t.slug}&amp;to=Bapak%2FIbu%20Tamu%20Undangan">Lihat Contoh Live →</a><a class="btn pesan-mini" target="_blank" rel="noopener" href="https://wa.me/6285136947971?text=${encodeURIComponent('Halo NALA DIGITAL, saya mau pesan undangan tema premium '+t.nama)}">💬 Pesan</a></div></div>
  </div>`).join('');
  const muatGaleri=()=>muatThumbTema(()=>{const T=window.THUMB_TEMA||{};
    /* foto asli di mockup HP hero toko */
    const layar=document.querySelector('.phone .screen');
    if(layar&&T['jawa-keraton']&&!layar.querySelector('.foto-hero')){
      const fh=document.createElement('img');fh.className='foto-hero';fh.src=T['jawa-keraton'].thumb;fh.alt='Contoh undangan tema Jawa Keraton';
      layar.prepend(fh);const g=layar.querySelector('.gunungan');if(g)g.remove();}
    wadah.querySelectorAll('[data-mini-tema]').forEach(m=>{const a=T[m.dataset.miniTema];if(!a)return;
      const foto=m.querySelector('[data-foto-tema]');
      if(foto&&a.thumb){foto.src=a.thumb;foto.hidden=false;}else m.style.backgroundImage=`url(${a.thumb})`;
      const img=m.querySelector('[data-ornamen-tema]');if(img&&a.ornamen){img.src=a.ornamen;img.hidden=false;const svg=m.querySelector('.ornamen-premium');if(svg)svg.remove();}});});
  if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();muatGaleri();}},{rootMargin:'700px'});io.observe(wadah);const heroEl=document.querySelector('.hero');if(heroEl)io.observe(heroEl);}else muatGaleri();
  if(window.__pengamatReveal) wadah.querySelectorAll('.reveal').forEach(el=>window.__pengamatReveal.observe(el));
  else wadah.querySelectorAll('.reveal').forEach(el=>el.classList.add('tampil'));
}

/* terapkan tema premium ke contoh undangan */
function terapkanPremium(t){
  const b=document.body;
  b.classList.add('premium'); b.dataset.tema='premium'; b.dataset.premium=t.slug; b.dataset.layoutPremium=t.layout; const kr=KARAKTER_TEMA[t.slug]||{}; b.dataset.pola=kr.pola||''; b.dataset.partikel=kr.partikel||''; b.dataset.gerak=kr.gerak||''; b.dataset.bentuk=kr.bentuk||'';
  const s=b.style;
  s.setProperty('--u-bg',t.bg);s.setProperty('--u-card',t.card);s.setProperty('--u-ink',t.ink);
  s.setProperty('--u-muted2',t.muted);s.setProperty('--u-utama',t.utama);s.setProperty('--u-aksen',t.aksen);
  s.setProperty('--u-lembut',t.lembut);s.setProperty('--cover-grad',`linear-gradient(165deg,${t.cover[0]},${t.cover[1]})`);
  s.setProperty('--cover-ink',t.coverInk);s.setProperty('--font-script',t.script);s.setProperty('--font-judul',t.judul);
  const simbol=document.getElementById('coverSimbol');
  if(simbol){simbol.innerHTML=svgPremium(t,'ornamen-cover');simbol.removeAttribute('style');}
  document.querySelectorAll('.ornamen-svg').forEach(el=>{el.outerHTML=svgPremium(t,'ornamen-svg ornamen-divider');});
  /* gaya desain khas + ritme urutan bagian yang beda per tema */
  const gt=GAYA_TEMA[t.slug]||{}; b.dataset.gaya=gt.gaya||'';
  const isiEl=document.getElementById('isi');
  if(isiEl&&gt.urutan){
    const namaBagian=['ayat','profil','hitung','acara','galeri','cerita','rsvp','amplop','protokol'];
    const blok=[...isiEl.querySelectorAll(':scope > .blok')];
    blok.forEach((el,i)=>{if(!el.dataset.bagian&&namaBagian[i])el.dataset.bagian=namaBagian[i];});
    const penutupEl=isiEl.querySelector(':scope > .penutup');
    gt.urutan.forEach(nama=>{const el=blok.find(x=>x.dataset.bagian===nama);if(el)isiEl.appendChild(el);});
    if(penutupEl)isiEl.appendChild(penutupEl);
  }
  const label=document.getElementById('labelTema');
  if(label){label.hidden=false;
    label.innerHTML=`Tema Premium <b>${escPremium(t.nama)}</b> · `+
    `<a target="_blank" rel="noopener" href="https://wa.me/6285136947971?text=${encodeURIComponent('Halo NALA DIGITAL, saya mau pesan undangan tema premium '+t.nama)}">Pesan tema ini</a>`;}
  document.title=`Undangan Rizki & Ayu — Tema Premium ${t.nama} | NALA DIGITAL`;
  window.__temaPremium=t;
}

/* ===== Jawa Keraton premium: aset gambar + animasi lengkap ===== */
function muatAsetJawa(cb,semua){
  if(window.ASET_JAWA&&window.ASET_CANVA&&(!semua||window.ASET_JAWA2)){cb&&cb();return;}
  let sisa=0;const selesai=()=>{if(--sisa<=0)cb&&cb();};
  [['jawa-aset.js','ASET_JAWA'],['jawa-aset3.js','ASET_CANVA']].concat(semua?[['jawa-aset2.js','ASET_JAWA2']]:[]).forEach(([src,k])=>{
    if(window[k])return;sisa++;const sc=document.createElement('script');sc.src=src;
    sc.onload=selesai;sc.onerror=selesai;document.head.appendChild(sc);});
  if(!sisa)cb&&cb();
}
function terapkanJawaPremium(){
  muatAsetJawa(()=>{
    const A=window.ASET_JAWA,B=window.ASET_JAWA2;if(!A)return;if(window.ASET_CANVA){A.gunungan=window.ASET_CANVA.gunungan;A.bingkai=window.ASET_CANVA.bingkai;if(B){B.joglo=window.ASET_CANVA.joglo;B.bunga=window.ASET_CANVA.bunga;}}if(!B){muatAsetJawa(()=>terapkanJawaPremium(),true);return;}
    const body=document.body;body.classList.add('jawa-premium');
    body.style.setProperty('--kawung',`url(${B.kawung})`);
    body.style.setProperty('--bingkai-ukir',`url(${A.bingkai})`);
    body.style.setProperty('--foto-jawa',`url(${A.foto})`);
    const gerak=!matchMedia('(prefers-reduced-motion: reduce)').matches;
    /* preloader monogram */
    const pre=document.createElement('div');pre.className='preloader-jawa';
    pre.innerHTML='<div class="mono">R &amp; A</div><div class="cincin"></div><p>THE WEDDING OF</p>';
    body.appendChild(pre);setTimeout(()=>{pre.classList.add('hilang');setTimeout(()=>pre.remove(),900);},1100);
    /* panel kiri desktop */
    const panel=document.createElement('aside');panel.className='panel-kiri';
    panel.innerHTML=`<img class="panel-gunungan" src="${A.gunungan}" alt=""><div class="panel-label">The Wedding Of</div><div class="panel-script">Rizki &amp; Ayu</div><div class="panel-tanggal">SABTU · 14 FEBRUARI 2027</div><img class="panel-bunga" src="${B.bunga}" alt="">`;
    body.appendChild(panel);
    /* sampul foto full-bleed */
    const cover=document.getElementById('cover'),bingkai=cover.querySelector('.bingkai');
    bingkai.style.backgroundImage=`linear-gradient(180deg,rgba(18,8,2,.42) 0%,rgba(18,8,2,.08) 34%,rgba(18,8,2,.28) 58%,rgba(12,5,1,.88) 100%),url(${A.foto})`;
    const simbol=document.getElementById('coverSimbol');
    if(simbol)simbol.innerHTML=`<img class="gunungan-cover" src="${A.gunungan}" alt="Gunungan Jawa">`;
    const btn=document.getElementById('btnBuka');if(btn)btn.innerHTML='✉&nbsp; Buka Undangan';
    if(gerak)buatPartikel(bingkai,'jawa-keraton');
    /* ilustrasi pembuka joglo berlapis + parallax */
    const isi=document.getElementById('isi');
    const pembuka=document.createElement('section');pembuka.className='pembuka-joglo reveal';
    pembuka.innerHTML=`<div class="joglo-lapis"><img class="joglo-img" src="${B.joglo}" alt="Ilustrasi joglo Jawa dengan janur, pohon ukiran, burung, dan kupu-kupu">
      <img class="bunga-sudut kiri" src="${B.bunga}" alt=""><img class="bunga-sudut kanan" src="${B.bunga}" alt="">
      ${motifPembuka('jawa-keraton')}
      <div class="siluet-daun"></div></div>
      <img class="gunungan-pembuka" src="${A.gunungan}" alt="">
      <p class="pembuka-teks">Dengan memohon rahmat dan ridha Allah SWT,<br>kami mengundang Bapak/Ibu/Saudara/i<br>untuk hadir dan memberikan doa restu.</p>`;
    isi.prepend(pembuka);
    if(window.__pengamatReveal)window.__pengamatReveal.observe(pembuka);
    if(gerak){let tick=false;addEventListener('scroll',()=>{if(tick)return;tick=true;
      requestAnimationFrame(()=>{const r=pembuka.getBoundingClientRect();
        const img=pembuka.querySelector('.joglo-img');
        if(img&&r.bottom>0&&r.top<innerHeight)img.style.transform=`translateY(${(-r.top)*0.12}px) scale(1.12)`;
        tick=false;});},{passive:true});}
    /* gunungan motif berulang, ukuran beda antar bagian */
    const ukuran=[64,110,80,128,72,96];
    document.querySelectorAll('.ornamen-divider').forEach((el,i)=>{
      const img=document.createElement('img');img.className='gunungan-divider';
      img.style.width=ukuran[i%ukuran.length]+'px';img.src=A.gunungan;img.alt='';el.replaceWith(img);});
    document.querySelectorAll('#isi .blok').forEach((blok,i)=>{
      if(!blok.querySelector('.gunungan-divider')&&i>0){
        const img=document.createElement('img');img.className='gunungan-divider';
        img.style.width=ukuran[(i+2)%ukuran.length]+'px';img.src=A.gunungan;img.alt='';
        blok.prepend(img);}});
    /* profil arch + ornamen menyembul + bunga sudut + nama overlap */
    document.querySelectorAll('.mempelai > div').forEach((d,i)=>{
      const f=d.querySelector('.foto');if(!f)return;
      f.innerHTML=`<img src="${A.foto}" alt="Foto contoh mempelai" style="object-position:${i===0?'28% 16%':'72% 16%'}">`;
      const bungkus=document.createElement('div');bungkus.className='profil-bungkus';
      f.before(bungkus);bungkus.appendChild(f);
      bungkus.insertAdjacentHTML('afterbegin',`<img class="gunungan-profil" src="${A.gunungan}" alt="">`);
      bungkus.insertAdjacentHTML('beforeend',`<img class="bunga-profil" src="${B.bunga}" alt="">`);
      const nama=d.querySelector('.script');if(nama)nama.classList.add('nama-overlap');});
    /* galeri foto asli */
    const gal=[A.foto,B.joglo,A.gunungan,A.bingkai];
    document.querySelectorAll('#galeri button').forEach((btn,i)=>{
      btn.style.backgroundImage=`url(${gal[i%gal.length]})`;btn.textContent='';btn.dataset.ikon='';
      btn.style.backgroundPosition=i===0?'center 18%':'center';});
    const lb=document.getElementById('lbBesar'),lbLabel=document.getElementById('lbLabel');
    if(lb&&lbLabel){new MutationObserver(()=>{
      const btns=[...document.querySelectorAll('#galeri button')];
      const aktif=btns.find(b=>lbLabel.textContent.startsWith(b.dataset.label));
      if(aktif){lb.style.backgroundImage=aktif.style.backgroundImage;lb.style.backgroundSize='cover';
        lb.style.backgroundPosition='center 20%';lb.textContent='';}}).observe(lbLabel,{childList:true});
    }
    /* ornamen & animasi tambahan: percik emas, sudut, kilau, segel ND */
    document.querySelectorAll('#isi .blok,#isi .penutup').forEach(blok=>{
      blok.insertAdjacentHTML('beforeend',sudutHtml('jawa-keraton'));});
    const segel='<div class="segel-nala" aria-hidden="true"><svg viewBox="0 0 100 100"><defs><path id="lingkarSegel" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"/></defs><circle cx="50" cy="50" r="47" fill="none" stroke="#d9b45f" stroke-width="1"/><circle cx="50" cy="50" r="29" fill="none" stroke="#d9b45f" stroke-width=".7"/><text font-size="8.2" letter-spacing="2.6" fill="#f3d98b"><textPath href="#lingkarSegel">NALA DIGITAL • UNDANGAN PREMIUM • </textPath></text></svg><div class="inti">ND</div></div>';
    const penutup=document.querySelector('#isi .penutup');if(penutup)penutup.insertAdjacentHTML('beforeend',segel);
    panel.insertAdjacentHTML('beforeend',segel.replaceAll('lingkarSegel','lingkarSegelPanel'));
    if(gerak){let tick2=false;addEventListener('scroll',()=>{if(tick2)return;tick2=true;
      requestAnimationFrame(()=>{document.querySelectorAll('.gunungan-divider').forEach(g=>{
        const r=g.getBoundingClientRect();
        if(r.bottom>0&&r.top<innerHeight)g.style.translate=`0 ${((innerHeight/2-r.top)*0.045).toFixed(1)}px`;});
        tick2=false;});},{passive:true});}
    /* transisi buka: gunungan membesar memenuhi layar lalu menetap + auto-scroll */
    const trans=document.createElement('div');trans.className='transisi-gunungan';
    trans.innerHTML=`<img src="${A.gunungan}" alt="">`;body.appendChild(trans);
    const btnScroll=document.createElement('button');btnScroll.className='scroll-btn';btnScroll.hidden=true;
    btnScroll.setAttribute('aria-label','Gulir otomatis');btnScroll.textContent='⏸';body.appendChild(btnScroll);
    let gulir=false,raf=null;
    const langkah=()=>{if(!gulir)return;scrollBy(0,0.45);
      if(innerHeight+scrollY>=document.body.scrollHeight-4){gulir=false;btnScroll.textContent='▶';return;}
      raf=requestAnimationFrame(langkah);};
    const aturGulir=on=>{gulir=on&&gerak;btnScroll.textContent=gulir?'⏸':'▶';
      cancelAnimationFrame(raf);if(gulir)raf=requestAnimationFrame(langkah);};
    btnScroll.addEventListener('click',()=>aturGulir(!gulir));
    ['wheel','touchstart'].forEach(ev=>addEventListener(ev,()=>{if(gulir)aturGulir(false);},{passive:true}));
    window.__transisiJawa=bukaIsi=>{
      if(!gerak){bukaIsi();btnScroll.hidden=false;return;}
      trans.classList.add('jalan');
      setTimeout(()=>{bukaIsi();},750);
      setTimeout(()=>{trans.classList.add('menetap');
        const gp=pembuka.querySelector('.gunungan-pembuka');
        if(gp)gp.classList.add('denyut-sekali');},1250);
      setTimeout(()=>{trans.remove();btnScroll.hidden=false;aturGulir(true);},2100);
    };
  });
}

/* ===== 10 tema lain: aset Canva original + animasi sekelas Jawa ===== */
function muatThumbTema(cb){
  if(window.THUMB_TEMA){cb&&cb();return;}
  const sc=document.createElement('script');sc.src='tema-thumb.js';
  sc.onload=()=>cb&&cb();sc.onerror=()=>cb&&cb();document.head.appendChild(sc);
}
function muatAsetTema(t,cb){
  if(window.ASET_TEMA&&window.ASET_TEMA[t.slug]){cb(window.ASET_TEMA[t.slug]);return;}
  const sc=document.createElement('script');sc.src='tema-aset-'+t.slug+'.js';
  sc.onload=()=>cb(window.ASET_TEMA&&window.ASET_TEMA[t.slug]);
  sc.onerror=()=>cb(null);document.head.appendChild(sc);
}
function terapkanTemaAset(t){
  muatAsetTema(t,A=>{
    if(!A)return;
    const body=document.body;body.classList.add('tema-aset');
    const st=body.style;
    st.setProperty('--tp-foto',`url(${A.foto})`);
    st.setProperty('--tp-ilustrasi',`url(${A.ilustrasi})`);
    st.setProperty('--tp-gelap',t.cover[1]);st.setProperty('--tp-terang',t.cover[0]);
    st.setProperty('--tp-ink-cover',t.coverInk);st.setProperty('--tp-aksen',t.aksen);
    const gerak=!matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pre=document.createElement('div');pre.className='preloader-tema';
    pre.innerHTML='<div class="mono">R &amp; A</div><div class="cincin"></div><p>THE WEDDING OF</p>';
    body.appendChild(pre);setTimeout(()=>{pre.classList.add('hilang');setTimeout(()=>pre.remove(),900);},1000);
    const panel=document.createElement('aside');panel.className='panel-kiri panel-tema';
    panel.innerHTML=`<img class="panel-ornamen" src="${A.ornamen}" alt=""><div class="panel-label">The Wedding Of</div><div class="panel-script">Rizki &amp; Ayu</div><div class="panel-tanggal">SABTU · 14 FEBRUARI 2027</div><div class="panel-tema-nama">${escPremium(t.nama)}</div>`;
    body.appendChild(panel);
    const cover=document.getElementById('cover'),bingkai=cover.querySelector('.bingkai');
    /* latar sampul = ilustrasi tema; foto jadi elemen sendiri agar bentuknya
       bisa beda per gaya (split/arch/oval/medali/polaroid/full-bleed) */
    bingkai.style.backgroundImage=`linear-gradient(180deg,rgba(10,6,4,.52) 0%,rgba(10,6,4,.34) 40%,rgba(8,4,2,.78) 100%),url(${A.ilustrasi})`;
    const fotoSampul=document.createElement('div');fotoSampul.className='foto-sampul';
    fotoSampul.innerHTML=`<img src="${A.foto}" alt="Foto contoh mempelai tema ${escPremium(t.nama)}">`;
    bingkai.prepend(fotoSampul);
    const simbol=document.getElementById('coverSimbol');
    if(simbol)simbol.innerHTML=`<img class="ornamen-cover-img" src="${A.ornamen}" alt="Ornamen ${escPremium(t.nama)}">`;
    const btn=document.getElementById('btnBuka');if(btn)btn.innerHTML='✉&nbsp; Buka Undangan';
    if(gerak)buatPartikel(bingkai,t.slug);
    const isi=document.getElementById('isi');
    const pembuka=document.createElement('section');pembuka.className='pembuka-tema reveal';
    pembuka.innerHTML=`<div class="ilustrasi-lapis"><img class="ilustrasi-img" src="${A.ilustrasi}" alt="Ilustrasi pembuka tema ${escPremium(t.nama)}">
      <img class="ornamen-sudut kiri" src="${A.ornamen}" alt=""><img class="ornamen-sudut kanan" src="${A.ornamen}" alt="">
      ${motifPembuka(t.slug)}
      <div class="siluet-daun"></div></div>
      <img class="ornamen-pembuka" src="${A.ornamen}" alt="">
      <p class="pembuka-teks">Dengan memohon rahmat dan ridha Allah SWT,<br>kami mengundang Bapak/Ibu/Saudara/i<br>untuk hadir dan memberikan doa restu.</p>`;
    isi.prepend(pembuka);
    if(window.__pengamatReveal)window.__pengamatReveal.observe(pembuka);
    if(gerak){let tick=false;addEventListener('scroll',()=>{if(tick)return;tick=true;
      requestAnimationFrame(()=>{const r=pembuka.getBoundingClientRect();
        const img=pembuka.querySelector('.ilustrasi-img');
        if(img&&r.bottom>0&&r.top<innerHeight)img.style.transform=`translateY(${(-r.top)*0.10}px) scale(1.14)`;
        document.querySelectorAll('.ornamen-divider-img').forEach(g=>{const gr=g.getBoundingClientRect();
          if(gr.bottom>0&&gr.top<innerHeight)g.style.translate=`0 ${((innerHeight/2-gr.top)*0.04).toFixed(1)}px`;});
        tick=false;});},{passive:true});}
    const ukuran=[66,112,82,128,74,98];
    document.querySelectorAll('.ornamen-divider').forEach((el,i)=>{
      const img=document.createElement('img');img.className='ornamen-divider-img';
      img.style.width=ukuran[i%ukuran.length]+'px';img.src=A.ornamen;img.alt='';el.replaceWith(img);});
    document.querySelectorAll('#isi .blok').forEach((blok,i)=>{
      if(!blok.querySelector('.ornamen-divider-img')&&i>0){
        const img=document.createElement('img');img.className='ornamen-divider-img';
        img.style.width=ukuran[(i+2)%ukuran.length]+'px';img.src=A.ornamen;img.alt='';
        blok.prepend(img);}});
    document.querySelectorAll('.mempelai > div').forEach((d,i)=>{
      const f=d.querySelector('.foto');if(!f)return;
      f.innerHTML=`<img src="${A.foto}" alt="Foto contoh mempelai" style="object-position:${i===0?'28% 16%':'72% 16%'}">`;
      const bungkus=document.createElement('div');bungkus.className='profil-bungkus';
      f.before(bungkus);bungkus.appendChild(f);
      bungkus.insertAdjacentHTML('afterbegin',`<img class="ornamen-profil" src="${A.ornamen}" alt="">`);
      bungkus.insertAdjacentHTML('beforeend',`<img class="ornamen-profil-bawah" src="${A.ornamen}" alt="">`);
      const nama=d.querySelector('.script');if(nama)nama.classList.add('nama-overlap');});
    const gal=[A.foto,A.ilustrasi,A.ornamen,A.thumb||A.foto];
    document.querySelectorAll('#galeri button').forEach((btn,i)=>{
      btn.style.backgroundImage=`url(${gal[i%gal.length]})`;btn.textContent='';btn.dataset.ikon='';
      btn.style.backgroundPosition=i===0?'center 18%':'center';
      if(i===2)btn.style.backgroundSize='contain';});
    const lb=document.getElementById('lbBesar'),lbLabel=document.getElementById('lbLabel');
    if(lb&&lbLabel){new MutationObserver(()=>{
      const btns=[...document.querySelectorAll('#galeri button')];
      const aktif=btns.find(b=>lbLabel.textContent.startsWith(b.dataset.label));
      if(aktif){lb.style.backgroundImage=aktif.style.backgroundImage;
        lb.style.backgroundSize=aktif.style.backgroundSize||'cover';
        lb.style.backgroundPosition='center 20%';lb.textContent='';}}).observe(lbLabel,{childList:true});}
    document.querySelectorAll('#isi .blok,#isi .penutup').forEach(blok=>{
      blok.insertAdjacentHTML('beforeend',sudutHtml(t.slug));});
    const segel='<div class="segel-nala" aria-hidden="true"><svg viewBox="0 0 100 100"><defs><path id="lingkarSegelTema" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"/></defs><circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" stroke-width="1"/><circle cx="50" cy="50" r="29" fill="none" stroke="currentColor" stroke-width=".7"/><text font-size="8.2" letter-spacing="2.6" fill="currentColor"><textPath href="#lingkarSegelTema">NALA DIGITAL • UNDANGAN PREMIUM • </textPath></text></svg><div class="inti">ND</div></div>';
    const penutup=document.querySelector('#isi .penutup');if(penutup)penutup.insertAdjacentHTML('beforeend',segel);
    panel.insertAdjacentHTML('beforeend',segel.replaceAll('lingkarSegelTema','lingkarSegelTemaPanel'));
    const trans=document.createElement('div');trans.className='transisi-ornamen';
    trans.innerHTML=`<img src="${A.ornamen}" alt="">`;body.appendChild(trans);
    const btnScroll=document.createElement('button');btnScroll.className='scroll-btn scroll-btn-tema';btnScroll.hidden=true;
    btnScroll.setAttribute('aria-label','Gulir otomatis');btnScroll.textContent='⏸';body.appendChild(btnScroll);
    let gulir=false,raf=null;
    const langkah=()=>{if(!gulir)return;scrollBy(0,0.45);
      if(innerHeight+scrollY>=document.body.scrollHeight-4){gulir=false;btnScroll.textContent='▶';return;}
      raf=requestAnimationFrame(langkah);};
    const aturGulir=on=>{gulir=on&&gerak;btnScroll.textContent=gulir?'⏸':'▶';
      cancelAnimationFrame(raf);if(gulir)raf=requestAnimationFrame(langkah);};
    btnScroll.addEventListener('click',()=>aturGulir(!gulir));
    ['wheel','touchstart'].forEach(ev=>addEventListener(ev,()=>{if(gulir)aturGulir(false);},{passive:true}));
    window.__transisiJawa=bukaIsi=>{
      if(!gerak){bukaIsi();btnScroll.hidden=false;return;}
      trans.classList.add('jalan');
      setTimeout(()=>{bukaIsi();},750);
      setTimeout(()=>{trans.classList.add('menetap');
        const gp=pembuka.querySelector('.ornamen-pembuka');
        if(gp)gp.classList.add('denyut-sekali');},1250);
      setTimeout(()=>{trans.remove();btnScroll.hidden=false;aturGulir(true);},2100);
    };
  });
}

if(typeof document!=='undefined'){
  pasangGaleriPremium();
  const slug=new URLSearchParams(location.search).get('tema');
  const t=TEMA_PREMIUM.find(x=>x.slug===slug);
  if(t&&document.getElementById('cover')){terapkanPremium(t);if(t.slug==='jawa-keraton')terapkanJawaPremium();else terapkanTemaAset(t);}
}
if(typeof module!=='undefined'&&module.exports) module.exports={TEMA_PREMIUM};
