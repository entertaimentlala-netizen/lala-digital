'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function salin(teks,btn){try{await navigator.clipboard.writeText(teks);if(btn){const o=btn.textContent;btn.textContent='✓ Tersalin';setTimeout(()=>btn.textContent=o,1600);}}catch(e){prompt('Salin manual:',teks);}}

/* ===== animasi muncul saat scroll ===== */
const pengamat=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('tampil');pengamat.unobserve(e.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>pengamat.observe(el));
window.__pengamatReveal=pengamat;

/* ===== contoh undangan ===== */
if($('cover')){
  const q=new URLSearchParams(location.search);
  if(!window.__temaCustom){ /* tema kode premium sudah diterapkan tema.js */
    const tema=['jawa','botanical','blush','elegan','rustic','islami'].includes(q.get('tema'))?q.get('tema'):'jawa';
    document.body.dataset.tema=tema;
    $('coverSimbol').textContent={jawa:'🛕',botanical:'🌿',blush:'🌸',elegan:'✦',rustic:'🌾',islami:'☪'}[tema];
  }
  const to=q.get('to');
  if(to){$('namaTamu').textContent=to;const u=$('uNama');if(u)u.value=to;}
  document.body.style.overflow='hidden';
  /* Musik khas tiap tema premium: file musik-<slug>.js dimuat HANYA saat
     undangan dibuka (lazy), lalu diputar loop. Nama lagu tidak ditampilkan
     di undangan — katalognya internal (KATALOG-MUSIK-INTERNAL.md). */
  const SLUG_MUSIK=['jawa-keraton','sunda-priangan','minang-gonjong','bali-pura','elegan-noir','floral-peony','islami-zamrud','rustic-bohemian','minimalis-editorial','romantis-blush','klasik-nala','betawi-ondel','bugis-makassar','dayak-enggang','papua-cenderawasih','tionghoa-peranakan','arab-melayu','korea-pastel','jepang-sakura','eropa-klasik','tropis-pantai','minimalis-cokelat','wayang-kulit','batak-ulos','aceh-rencong','sasak-lombok','toraja-tongkonan','madura-kerapan','palembang-songket','vintage-sage','minimalist-luxury','floral-navy','banjar-sasirangan','banten-baduy','cirebon-mega-mendung','manado-bunaken','ambon-pala','ntt-tenun','kalimantan-melayu','sunda-klasik','maroon-gold-luxury','sage-botanical','lampung-tapis','jambi-songket','riau-melayu','bengkulu-raflesia','gorontalo-karawo','sulteng-kaili','maluku-utara','papua-barat','terracotta-boho','dusty-blue','nias-omo-sebua','sumba-pasola','flores-manggarai','mandar-sulawesi-barat','tolaki-sulawesi-tenggara','kei-maluku-tenggara','bangka-belitung','lavender-dream','emerald-garden','peach-sunset','tengger-bromo','osing-banyuwangi','melayu-deli','alor-moko','sangir-talaud','asmat-ukiran','rote-tiilangga','bunga-matahari','galaksi-malam','retro-groovy','dieng-kawah','ijen-api-biru','komodo-labuan-bajo','wakatobi-karang','derawan-penyu','danau-toba','pekalongan-batik','kudus-menara','timor-tenun','art-deco-emas','kawah-putih-ciwidey','pantai-pink-lombok','hutan-pinus-mangunan','sawah-terasering-tegalalang','danau-kelimutu','pantai-klayar','candi-prambanan','air-terjun-tumpak-sewu','pasar-terapung-lok-baintan','aurora-borealis'];
  const JUDUL_MUSIK={'jawa-keraton':'Virtutes Instrumenti','sunda-priangan':'Ripples','minang-gonjong':'Folk Round','bali-pura':'Blue Feather','elegan-noir':'Smooth Lovin','floral-peony':'Dreamer','islami-zamrud':'Desert City','rustic-bohemian':'Autumn Day','minimalis-editorial':'Meditation Impromptu 01','romantis-blush':'In Your Arms','klasik-nala':'Prelude in C - BWV 846','betawi-ondel':'Merry Go Slower','bugis-makassar':'At The Shore','dayak-enggang':'Moorland','papua-cenderawasih':'Night of the Owl','tionghoa-peranakan':'Shenyang','arab-melayu':'Dhaka','korea-pastel':'Plucky Daisy','jepang-sakura':'Senbazuru','eropa-klasik':'Frost Waltz','tropis-pantai':'Easy Lemon','minimalis-cokelat':'Gymnopedie No 3','wayang-kulit':'Canon in D Major','batak-ulos':'Wholesome','aceh-rencong':'Eternal Hope','sasak-lombok':'Heartwarming','toraja-tongkonan':'Sincerely','madura-kerapan':'Wholesome','palembang-songket':'Canon in D Major','vintage-sage':'Gymnopedie No 1','minimalist-luxury':'Bathed in the Light','floral-navy':'Sincerely','banjar-sasirangan':'Heartwarming','banten-baduy':'Gymnopedie No 1','cirebon-mega-mendung':'Eternal Hope','manado-bunaken':'Wholesome','ambon-pala':'Sincerely','ntt-tenun':'Canon in D Major','kalimantan-melayu':'Bathed in the Light','sunda-klasik':'Heartwarming','maroon-gold-luxury':'Canon in D Major','sage-botanical':'Gymnopedie No 1','lampung-tapis':'Canon in D Major','jambi-songket':'Wholesome','riau-melayu':'Sincerely','bengkulu-raflesia':'Eternal Hope','gorontalo-karawo':'Heartwarming','sulteng-kaili':'Gymnopedie No 1','maluku-utara':'Bathed in the Light','papua-barat':'Sincerely','terracotta-boho':'Heartwarming','dusty-blue':'Gymnopedie No 1','nias-omo-sebua':'Bathed in the Light','sumba-pasola':'Canon in D Major','flores-manggarai':'Wholesome','mandar-sulawesi-barat':'Sincerely','tolaki-sulawesi-tenggara':'Eternal Hope','kei-maluku-tenggara':'Heartwarming','bangka-belitung':'Gymnopedie No 1','lavender-dream':'Bathed in the Light','emerald-garden':'Canon in D Major','peach-sunset':'Wholesome','tengger-bromo':'Sincerely','osing-banyuwangi':'Heartwarming','melayu-deli':'Canon in D Major','alor-moko':'Eternal Hope','sangir-talaud':'Bathed in the Light','asmat-ukiran':'Gymnopedie No 1','rote-tiilangga':'Wholesome','bunga-matahari':'Heartwarming','galaksi-malam':'Eternal Hope','retro-groovy':'Sincerely','dieng-kawah':'Gymnopedie No 1','ijen-api-biru':'Eternal Hope','komodo-labuan-bajo':'Wholesome','wakatobi-karang':'Bathed in the Light','derawan-penyu':'Heartwarming','danau-toba':'Canon in D Major','pekalongan-batik':'Wholesome','kudus-menara':'Sincerely','timor-tenun':'Eternal Hope','art-deco-emas':'Canon in D Major','kawah-putih-ciwidey':'Gymnopedie No 1','pantai-pink-lombok':'Heartwarming','hutan-pinus-mangunan':'Sincerely','sawah-terasering-tegalalang':'Wholesome','danau-kelimutu':'Eternal Hope','pantai-klayar':'Bathed in the Light','candi-prambanan':'Canon in D Major','air-terjun-tumpak-sewu':'Gymnopedie No 1','pasar-terapung-lok-baintan':'Heartwarming','aurora-borealis':'Eternal Hope'};
  let musikNyala=false,audioEl=null,musikDimuat=false;
  function ikonMusik(){
    $('btnMusik').innerHTML=musikNyala?'<span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>':'<span class="eq-mati" aria-hidden="true">🔇</span>';
    $('btnMusik').classList.toggle('putar',musikNyala);
    $('btnMusik').setAttribute('aria-label',musikNyala?'Matikan musik':'Nyalakan musik');
  }
  function muatMusik(cb){
    if(musikDimuat){cb(audioEl);return;}
    musikDimuat=true;
    const slug=SLUG_MUSIK.includes(q.get('tema'))?q.get('tema'):'klasik-nala';
    $('btnMusik').innerHTML='<span class="eq-mati" aria-hidden="true">⏳</span>';
    const sc=document.createElement('script');sc.src='musik-'+slug+'.js';
    sc.onload=()=>{
      if(window.MUSIK_DATA&&window.MUSIK_DATA.src){
        audioEl=new Audio(window.MUSIK_DATA.src);
        audioEl.loop=true;audioEl.preload='auto';audioEl.volume=0;
      }
      cb(audioEl);
    };
    sc.onerror=()=>cb(null);
    document.head.appendChild(sc);
  }
  function musik(on){
    musikNyala=on;ikonMusik();
    if(on){
      muatMusik(a=>{
        if(!a||!musikNyala){ikonMusik();return;}
        a.play().then(()=>{
          let v=a.volume;const naik=setInterval(()=>{v=Math.min(0.6,v+0.05);a.volume=v;
            if(v>=0.6||!musikNyala)clearInterval(naik);},90);
          ikonMusik();
        }).catch(()=>{musikNyala=false;ikonMusik();});
      });
    }else if(audioEl){audioEl.pause();}
  }
  $('btnBuka').addEventListener('click',()=>{
    const bukaIsi=()=>{
    $('cover').classList.add('buka');
    $('isi').hidden=false;$('btnMusik').hidden=false;
    document.body.style.overflow='';
    window.scrollTo(0,0);
    document.querySelectorAll('#isi .reveal').forEach(el=>pengamat.observe(el));
    musik(true);
    const kredit=document.querySelector('.penutup .kredit');
    const slugMusik=SLUG_MUSIK.includes(q.get('tema'))?q.get('tema'):'klasik-nala';
    if(kredit&&JUDUL_MUSIK[slugMusik]&&!kredit.dataset.musik){
      kredit.dataset.musik='1';
      kredit.insertAdjacentHTML('beforeend','<br><small style="opacity:.75;font-size:10.5px">Musik: “'+JUDUL_MUSIK[slugMusik]+'” Kevin MacLeod (incompetech.com), lisensi CC BY 4.0</small>');
    }
    };
    if(window.__transisiJawa)window.__transisiJawa(bukaIsi);else bukaIsi();
  });
  $('btnMusik').addEventListener('click',()=>musik(!musikNyala));
  const target=new Date('2027-02-14T09:00:00+07:00').getTime();
  const pad=n=>String(n).padStart(2,'0');
  function hitung(){let s=Math.max(0,Math.floor((target-Date.now())/1000));
    $('hHari').textContent=pad(Math.floor(s/86400));$('hJam').textContent=pad(Math.floor(s%86400/3600));
    $('hMenit').textContent=pad(Math.floor(s%3600/60));$('hDetik').textContent=pad(s%60);}
  hitung();setInterval(hitung,1000);
  document.querySelectorAll('[data-salin]').forEach(b=>b.addEventListener('click',()=>salin(b.dataset.salin,b)));
  /* galeri lightbox */
  const foto=[...document.querySelectorAll('#galeri button')];let idx=0;
  function tampilFoto(i){idx=(i+foto.length)%foto.length;
    $('lbBesar').textContent=foto[idx].dataset.ikon;
    $('lbBesar').style.background=foto[idx].style.background;
    $('lbLabel').textContent=foto[idx].dataset.label+' · '+(idx+1)+' dari '+foto.length;}
  foto.forEach((b,i)=>b.addEventListener('click',()=>{tampilFoto(i);$('lightbox').classList.add('terbuka');}));
  $('lbPrev').addEventListener('click',()=>tampilFoto(idx-1));
  $('lbNext').addEventListener('click',()=>tampilFoto(idx+1));
  $('lbTutup').addEventListener('click',()=>$('lightbox').classList.remove('terbuka'));
  $('lightbox').addEventListener('click',e=>{if(e.target===$('lightbox'))$('lightbox').classList.remove('terbuka');});
  document.addEventListener('keydown',e=>{if(!$('lightbox').classList.contains('terbuka'))return;
    if(e.key==='Escape')$('lightbox').classList.remove('terbuka');
    if(e.key==='ArrowLeft')tampilFoto(idx-1);
    if(e.key==='ArrowRight')tampilFoto(idx+1);});
  /* ucapan demo */
  const contoh=[{n:'Keluarga H. Slamet',h:'Hadir',j:'2 orang',p:'Barakallah, semoga lancar sampai hari H, sakinah mawaddah warahmah.'},
                {n:'Teman Alumni',h:'Hadir',j:'1 orang',p:'Selamat Rizki & Ayu! Sampai jumpa di Bojonegoro.'},
                {n:'Sahabat Ayu',h:'Hadir',j:'2 orang',p:'Akhirnya! Semoga dilancarkan segala persiapannya, langgeng sampai kakek nenek.'},
                {n:'Keluarga Tuban',h:'Masih Ragu',j:'1 orang',p:'Insya Allah diusahakan hadir. Doa terbaik untuk kedua mempelai.'}];
  const tampil=()=>{$('daftarUcapan').innerHTML=contoh.map(u=>
    `<div class="ucapan"><b>${esc(u.n)}</b> <span class="status">· ${esc(u.h)}${u.j?' · '+esc(u.j):''}</span><p>${esc(u.p)}</p></div>`).join('');
    const hadir=contoh.filter(u=>u.h==='Hadir').length;
    const ringkas=$('ringkasUcapan');if(ringkas)ringkas.textContent=contoh.length+' ucapan masuk · '+hadir+' konfirmasi hadir (demo)';};
  tampil();
  const pesanEl=$('uPesan'),counterEl=$('uCounter');
  if(pesanEl&&counterEl)pesanEl.addEventListener('input',()=>counterEl.textContent=String(pesanEl.value.length));
  const btnIcs=$('btnIcs');
  if(btnIcs)btnIcs.addEventListener('click',()=>{
    const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//NALA DIGITAL//Undangan//ID','BEGIN:VEVENT',
    'UID:rizki-ayu-20270214@nala-digital','DTSTAMP:20261220T000000Z','DTSTART:20270214T020000Z','DTEND:20270214T060000Z',
    'SUMMARY:Pernikahan Rizki & Ayu','LOCATION:Gedung Serbaguna Contoh\, Jl. Merdeka No. 1\, Bojonegoro',
    'DESCRIPTION:Akad nikah pukul 09.00 WIB\, resepsi 11.00-13.00 WIB. Contoh undangan NALA DIGITAL.',
    'END:VEVENT','END:VCALENDAR'].join('\r\n');
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));
    a.download='pernikahan-rizki-ayu.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);});
  $('formUcapan').addEventListener('submit',e=>{e.preventDefault();
    contoh.unshift({n:$('uNama').value.trim(),h:$('uHadir').value,j:$('uJumlah')?$('uJumlah').value:'',p:$('uPesan').value.trim()});
    tampil();$('uPesan').value='';const c=$('uCounter');if(c)c.textContent='0';});
}

/* ===== pembuat link tamu ===== */
if($('btnBuat')){
  let semua='';
  $('btnBuat').addEventListener('click',()=>{
    let alamat=$('alamat').value.trim()||'contoh.html';
    if(!/^https?:\/\//i.test(alamat))alamat=new URL(alamat,location.href).href;
    const nama=$('nama').value.split('\n').map(s=>s.trim()).filter(Boolean);
    if(!nama.length){$('hasil').innerHTML='<p style="margin-top:16px;color:var(--muted)">Isi dulu daftar nama tamunya ya.</p>';return;}
    const links=nama.map(n=>alamat+(alamat.includes('?')?'&':'?')+'to='+encodeURIComponent(n));
    semua=nama.map((n,i)=>`Kepada Yth. ${n}\n${links[i]}`).join('\n\n');
    $('hasil').innerHTML=links.map((l,i)=>
      `<div class="hasil-link"><span><b>${esc(nama[i])}</b><br><a href="${esc(l)}" target="_blank" rel="noopener">${esc(l)}</a></span><button data-link="${esc(l)}">Salin</button></div>`).join('');
    $('btnSalinSemua').hidden=false;
    document.querySelectorAll('[data-link]').forEach(b=>b.addEventListener('click',()=>salin(b.dataset.link,b)));
  });
  $('btnSalinSemua').addEventListener('click',e=>salin(semua,e.currentTarget));
}
