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
  let musikNyala=false,audioCtx=null,osilator=null;
  function musik(on){
    musikNyala=on;
    $('btnMusik').textContent=on?'🎵':'🔇';
    $('btnMusik').classList.toggle('putar',on);
    if(on&&!audioCtx){ /* placeholder nada lembut, ganti file musik saat pesanan asli */
      audioCtx=new(window.AudioContext||window.webkitAudioContext)();
      const gain=audioCtx.createGain();gain.gain.value=0.04;gain.connect(audioCtx.destination);
      const nada=[523.25,587.33,659.25,783.99,659.25,587.33];let i=0;
      const main=()=>{if(!musikNyala)return;osilator=audioCtx.createOscillator();osilator.type='sine';
        osilator.frequency.value=nada[i++%nada.length];osilator.connect(gain);
        osilator.start();osilator.stop(audioCtx.currentTime+0.9);setTimeout(main,950);};
      main();
    }else if(!on&&osilator){try{osilator.stop();}catch(e){}}
  }
  $('btnBuka').addEventListener('click',()=>{
    const bukaIsi=()=>{
    $('cover').classList.add('buka');
    $('isi').hidden=false;$('btnMusik').hidden=false;
    document.body.style.overflow='';
    window.scrollTo(0,0);
    document.querySelectorAll('#isi .reveal').forEach(el=>pengamat.observe(el));
    musik(true);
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
  const contoh=[{n:'Keluarga H. Slamet',h:'Hadir',p:'Barakallah, semoga lancar sampai hari H, sakinah mawaddah warahmah.'},
                {n:'Teman Alumni',h:'Hadir',p:'Selamat Rizki & Ayu! Sampai jumpa di Bojonegoro.'}];
  const tampil=()=>{$('daftarUcapan').innerHTML=contoh.map(u=>
    `<div class="ucapan"><b>${esc(u.n)}</b> <span class="status">· ${esc(u.h)}</span><p>${esc(u.p)}</p></div>`).join('');};
  tampil();
  $('formUcapan').addEventListener('submit',e=>{e.preventDefault();
    contoh.unshift({n:$('uNama').value.trim(),h:$('uHadir').value,p:$('uPesan').value.trim()});
    tampil();$('uPesan').value='';});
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
