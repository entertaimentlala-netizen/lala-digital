'use strict';
/* ============================================================
   LALA DIGITAL — Tema Premium Batch 1 (10 tema)
   Setiap tema dirancang satu-satu sebagai desain utuh:
   palet + ornamen SVG original + tipografi + layout sampul khas.
   Bukan kombinasi otomatis. Demo: contoh.html?tema=<slug>
   ============================================================ */
const TEMA_PREMIUM=[
{slug:'jawa-keraton',nama:'Jawa Keraton',tag:'Adat Jawa',layout:'keraton',
 desc:'Foto mempelai besar berbingkai ukiran emas, gunungan detail, tekstur batik sogan, kelopak melati jatuh. Sakral dan mewah seperti prosesi di pendapa keraton.',
 bg:'#faf3e6',card:'#fffdf7',ink:'#2e1d10',muted:'#6f563d',utama:'#3d2412',aksen:'#a87c2a',lembut:'#ecd9ae',
 cover:['#5a3a1e','#1d0f05'],coverInk:'#f3d98b',script:"'Pinyon Script',cursive",judul:"'Cinzel',Georgia,serif",
 svg:'<path d="M60 6 104 96H16Z"/><path d="M60 26 90 96H30Z"/><path d="M60 48 76 96H44Z"/><circle cx="60" cy="70" r="7"/><path d="M8 96h104M20 106h80"/>'},
{slug:'sunda-priangan',nama:'Sunda Priangan',tag:'Adat Sunda',layout:'lengkung',
 desc:'Hijau daun teh dan krem susu dengan lengkung kujang abstrak. Sejuk, lembut, menenangkan.',
 bg:'#f4f7ee',card:'#ffffff',ink:'#22301f',muted:'#56684f',utama:'#2c4a2e',aksen:'#7a9a52',lembut:'#dde8cd',
 cover:['#3d6038','#16281a'],coverInk:'#eef5dc',script:"'Parisienne',cursive",judul:"'Cormorant Garamond',Georgia,serif",
 svg:'<path d="M60 8c26 22 30 52 6 78-6 7-16 12-24 12 16-8 24-24 22-42C62 34 54 18 60 8Z"/><path d="M38 98c10-30 18-56 22-84"/><path d="M20 108c26-10 54-10 80 0"/>'},
{slug:'minang-gonjong',nama:'Minang Gonjong',tag:'Adat Minang',layout:'gonjong',
 desc:'Merah marun, hitam, dan emas songket dengan garis atap gonjong. Gagah dan meriah khas Minangkabau.',
 bg:'#fdf6ec',card:'#ffffff',ink:'#33190f',muted:'#7a5138',utama:'#6d1f12',aksen:'#b8862b',lembut:'#f0d9ac',
 cover:['#7c2415','#2a0d06'],coverInk:'#fbe3b8',script:"'Great Vibes',cursive",judul:"'Marcellus',Georgia,serif",
 svg:'<path d="M14 44 60 16l46 28"/><path d="M8 58 60 28l52 30"/><path d="M28 58v34M92 58v34M28 92h64"/><path d="M44 92V72h32v20"/><path d="M14 104h92"/>'},
{slug:'bali-pura',nama:'Bali Pura',tag:'Adat Bali',layout:'bawah',
 desc:'Bata terakota, pasir, dan hijau tropis dengan tingkatan pura abstrak. Hangat seperti senja di Bali.',
 bg:'#fbf3e8',card:'#ffffff',ink:'#38241a',muted:'#7d5c48',utama:'#7a3b22',aksen:'#c2693a',lembut:'#f2ddc4',
 cover:['#8a4a2a','#33190c'],coverInk:'#ffe9d2',script:"'Alex Brush',cursive",judul:"'Cormorant Garamond',Georgia,serif",
 svg:'<path d="M48 14h24M42 30h36M36 46h48M30 62h60M24 78h72M18 94h84"/><path d="M60 4v10"/><circle cx="60" cy="4" r="2.5"/><path d="M14 106h92"/>'},
{slug:'elegan-noir',nama:'Elegan Noir Emas',tag:'Elegan Mewah',layout:'deco',
 desc:'Hitam pekat, emas champagne, garis art-deco. Glamor malam ballroom, versi paling mewah kami.',
 bg:'#100e0c',card:'#1c1813',ink:'#f0e7d3',muted:'#c9b995',utama:'#e8cf8f',aksen:'#c9a24b',lembut:'#33291a',
 cover:['#241c12','#070605'],coverInk:'#f3d98b',script:"'Pinyon Script',cursive",judul:"'Cinzel',Georgia,serif",gelap:1,
 svg:'<path d="M60 92V30M60 92 34 42M60 92l26-50M60 92 18 62M60 92l42-30"/><circle cx="60" cy="24" r="7"/><path d="M24 100h72M36 108h48"/>'},
{slug:'floral-peony',nama:'Floral Peony',tag:'Floral',layout:'sudut-bunga',
 desc:'Peony merah muda, sage, dan ivory dengan kelopak berlapis. Romantis, segar, sangat feminin.',
 bg:'#fdf6f4',card:'#ffffff',ink:'#3d2129',muted:'#7d5260',utama:'#6e3542',aksen:'#c26d85',lembut:'#f6dbe0',
 cover:['#96536a','#3d1c28'],coverInk:'#ffe9ee',script:"'Parisienne',cursive",judul:"'Cormorant Garamond',Georgia,serif",
 svg:'<circle cx="60" cy="56" r="13"/><path d="M60 30c10 8 10 18 0 26-10-8-10-18 0-26ZM60 82c-10-8-10-18 0-26 10 8 10 18 0 26ZM34 56c8-10 18-10 26 0-8 10-18 10-26 0ZM86 56c-8 10-18 10-26 0 8-10 18-10 26 0Z"/><path d="M38 96c14 8 30 8 44 0"/>'},
{slug:'islami-zamrud',nama:'Islami Zamrud',tag:'Islami',layout:'kubah',
 desc:'Zamrud dalam dan emas lembut, bintang delapan dan lengkung kubah. Tenang, sakral, berkelas.',
 bg:'#f2f7f1',card:'#ffffff',ink:'#17301f',muted:'#4a6b52',utama:'#0f4a2c',aksen:'#b9975b',lembut:'#dcead9',
 cover:['#145c38','#072417'],coverInk:'#f7e7bd',script:"'Great Vibes',cursive",judul:"'Marcellus',Georgia,serif",
 svg:'<path d="M60 14l11 24 26-8-15 22 15 22-26-8L60 90 49 66l-26 8 15-22-15-22 26 8Z"/><circle cx="60" cy="52" r="10"/><path d="M24 104h72"/>'},
{slug:'rustic-bohemian',nama:'Rustic Bohemian',tag:'Rustic',layout:'boho',
 desc:'Terakota pudar, krem pasir, lengkung boho dan pampas. Bebas, hangat, untuk acara outdoor.',
 bg:'#f8f0e4',card:'#fffaf2',ink:'#3a2a1c',muted:'#7a5f46',utama:'#6b4630',aksen:'#c08a5a',lembut:'#eeddc4',
 cover:['#7d5433','#33200f'],coverInk:'#fff1dc',script:"'Sacramento',cursive",judul:"'Fraunces',Georgia,serif",
 svg:'<path d="M28 104V58a32 32 0 0 1 64 0v46"/><path d="M40 104V62a20 20 0 0 1 40 0v42"/><path d="M60 104V44M48 104c0-22 4-36 10-46M72 104c0-22-4-36-10-46"/>'},
{slug:'minimalis-editorial',nama:'Minimalis Editorial',tag:'Minimalis',layout:'editorial',
 desc:'Putih galeri, tinta hitam, satu garis emas. Seperti majalah mode: bersih, tegas, modern.',
 bg:'#fbfaf7',card:'#ffffff',ink:'#1d1c19',muted:'#5f5c54',utama:'#22211d',aksen:'#a8894a',lembut:'#e9e2d2',
 cover:['#3a382f','#14130f'],coverInk:'#f7f2e6',script:"'Herr Von Muellerhoff',cursive",judul:"'Jost',sans-serif",gelap:1,
 svg:'<path d="M18 100V20M18 20h64"/><circle cx="92" cy="20" r="4"/><path d="M18 100h84"/><path d="M34 84h52"/>'},
{slug:'romantis-blush',nama:'Romantis Blush',tag:'Romantis',layout:'oval',
 desc:'Blush, rose gold, dan ivory dalam bingkai oval karangan daun. Manis dan anggun tanpa berlebihan.',
 bg:'#fdf5f6',card:'#ffffff',ink:'#3a222b',muted:'#7d5561',utama:'#70384a',aksen:'#c98a9b',lembut:'#f7dee4',
 cover:['#8a465e','#351a25'],coverInk:'#ffeaf0',script:"'Allura',cursive",judul:"'Cormorant Garamond',Georgia,serif",
 svg:'<ellipse cx="60" cy="56" rx="34" ry="44"/><path d="M34 30c-8 4-12 12-11 20M86 30c8 4 12 12 11 20M34 84c8 7 18 10 26 10s18-3 26-10"/><circle cx="60" cy="56" r="4"/>'}];
const svgPremium=(t,cls)=>`<svg class="${cls||'ornamen-premium'}" viewBox="0 0 120 116" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t.svg}</svg>`;
const escPremium=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* galeri tema premium utama di index */
function pasangGaleriPremium(){
  const wadah=document.getElementById('galeriPremium');
  if(!wadah) return;
  wadah.innerHTML=TEMA_PREMIUM.map(t=>`
  <div class="kartu tema reveal">
    <div class="mini mini-premium layout-${t.layout}${t.slug==='jawa-keraton'?' mini-jawa':''}" ${t.slug==='jawa-keraton'?'data-mini-jawa="1"':''} style="background:linear-gradient(165deg,${t.cover[0]},${t.cover[1]});color:${t.coverInk};--font-script:${t.script}">
      ${t.slug==='jawa-keraton'?'<img class="gunungan-mini" data-aset-jawa="gunungan" alt="Gunungan Jawa">':svgPremium(t)}<div class="kecil2">The Wedding Of</div>
      <div class="script" style="color:${t.coverInk}">Rizki &amp; Ayu</div><div class="tgl">14 · 02 · 2027</div>
    </div>
    <div class="isi"><span class="tag">${escPremium(t.tag)}</span><h3>${escPremium(t.nama)}</h3>
    <p>${escPremium(t.desc)}</p>
    <a class="btn" href="contoh.html?tema=${t.slug}&amp;to=Bapak%2FIbu%20Tamu%20Undangan">Lihat Contoh Live</a></div>
  </div>`).join('');
  muatAsetJawa(()=>{const m=wadah.querySelector('[data-mini-jawa]');if(m&&window.ASET_JAWA){m.style.backgroundImage=`url(${window.ASET_JAWA.thumb})`;m.querySelectorAll('[data-aset-jawa]').forEach(i=>i.src=window.ASET_JAWA[i.dataset.asetJawa]);}});
  if(window.__pengamatReveal) wadah.querySelectorAll('.reveal').forEach(el=>window.__pengamatReveal.observe(el));
  else wadah.querySelectorAll('.reveal').forEach(el=>el.classList.add('tampil'));
}

/* terapkan tema premium ke contoh undangan */
function terapkanPremium(t){
  const b=document.body;
  b.classList.add('premium'); b.dataset.tema='premium'; b.dataset.premium=t.slug; b.dataset.layoutPremium=t.layout;
  const s=b.style;
  s.setProperty('--u-bg',t.bg);s.setProperty('--u-card',t.card);s.setProperty('--u-ink',t.ink);
  s.setProperty('--u-muted2',t.muted);s.setProperty('--u-utama',t.utama);s.setProperty('--u-aksen',t.aksen);
  s.setProperty('--u-lembut',t.lembut);s.setProperty('--cover-grad',`linear-gradient(165deg,${t.cover[0]},${t.cover[1]})`);
  s.setProperty('--cover-ink',t.coverInk);s.setProperty('--font-script',t.script);s.setProperty('--font-judul',t.judul);
  const simbol=document.getElementById('coverSimbol');
  if(simbol){simbol.innerHTML=svgPremium(t,'ornamen-cover');simbol.removeAttribute('style');}
  document.querySelectorAll('.ornamen-svg').forEach(el=>{el.outerHTML=svgPremium(t,'ornamen-svg ornamen-divider');});
  const label=document.getElementById('labelTema');
  if(label){label.hidden=false;
    label.innerHTML=`Tema Premium <b>${escPremium(t.nama)}</b> · `+
    `<a target="_blank" rel="noopener" href="https://wa.me/6280000000000?text=${encodeURIComponent('Halo LALA DIGITAL, saya mau pesan undangan tema premium '+t.nama)}">Pesan tema ini</a>`;}
  document.title=`Undangan Rizki & Ayu — Tema Premium ${t.nama} | LALA DIGITAL`;
  window.__temaPremium=t;
}

/* ===== Jawa Keraton premium: aset gambar + animasi lengkap ===== */
function muatAsetJawa(cb){
  if(window.ASET_JAWA){cb&&cb();return;}
  const sc=document.createElement('script');sc.src='jawa-aset.js';
  sc.onload=()=>cb&&cb();document.head.appendChild(sc);
}
function terapkanJawaPremium(){
  muatAsetJawa(()=>{
    const A=window.ASET_JAWA;if(!A)return;
    document.body.classList.add('jawa-premium');
    const bingkai=document.querySelector('.cover .bingkai');
    if(bingkai){
      bingkai.style.backgroundImage=`linear-gradient(180deg,rgba(18,8,2,.28),rgba(18,8,2,.55)),url(${A.bingkai})`;
      const simbol=document.getElementById('coverSimbol');
      if(simbol) simbol.innerHTML=`<img class="gunungan-cover" src="${A.gunungan}" alt="Gunungan Jawa">`;
      const kecil=bingkai.querySelector('.kecil2');
      if(kecil&&!bingkai.querySelector('.foto-cover-wrap')){
        const wrap=document.createElement('div');wrap.className='foto-cover-wrap';
        wrap.innerHTML=`<img class="foto-cover" src="${A.foto}" alt="Foto contoh mempelai adat Jawa">`;
        kecil.after(wrap);
      }
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
        for(let i=0;i<18;i++){const k=document.createElement('span');k.className='kelopak';
          const uk=7+Math.random()*9;k.style.width=uk+'px';k.style.height=uk*1.35+'px';
          k.style.left=(Math.random()*96)+'%';k.style.animationDuration=(9+Math.random()*8)+'s';
          k.style.animationDelay=(-Math.random()*14)+'s';bingkai.appendChild(k);}
      }
    }
    document.querySelectorAll('.ornamen-divider').forEach(el=>{
      const img=document.createElement('img');img.className='gunungan-divider';img.src=A.gunungan;img.alt='';el.replaceWith(img);});
    document.querySelectorAll('.mempelai .foto').forEach((f,i)=>{
      f.innerHTML=`<img src="${A.foto}" alt="Foto contoh mempelai" style="object-position:${i===0?'28% 18%':'72% 18%'}">`;});
    document.querySelectorAll('.hitung div,.acara,.amplop').forEach(el=>{
      el.style.backgroundImage=`linear-gradient(180deg,rgba(18,8,2,.35),rgba(18,8,2,.55)),url(${A.bingkai})`;});
    const gal=[A.foto,A.gunungan,A.bingkai,A.foto];
    document.querySelectorAll('#galeri button').forEach((btn,i)=>{
      btn.style.backgroundImage=`url(${gal[i%gal.length]})`;btn.textContent='';
      btn.dataset.ikon='';btn.style.backgroundPosition=i===3?'center 65%':'center 20%';});
    const lb=document.getElementById('lbBesar');
    if(lb){const obs=new MutationObserver(()=>{const btns=[...document.querySelectorAll('#galeri button')];
      const aktif=btns.find(b=>document.getElementById('lbLabel').textContent.startsWith(b.dataset.label));
      if(aktif){lb.style.backgroundImage=aktif.style.backgroundImage;lb.style.backgroundSize='cover';lb.style.backgroundPosition='center 20%';lb.textContent='';}});
      obs.observe(document.getElementById('lbLabel'),{childList:true});}
  });
}
if(typeof document!=='undefined'){
  pasangGaleriPremium();
  const slug=new URLSearchParams(location.search).get('tema');
  const t=TEMA_PREMIUM.find(x=>x.slug===slug);
  if(t&&document.getElementById('cover')){terapkanPremium(t);if(t.slug==='jawa-keraton')terapkanJawaPremium();}
}
if(typeof module!=='undefined'&&module.exports) module.exports={TEMA_PREMIUM};
