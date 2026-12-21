'use strict';
/* ============================================================
   NALA DIGITAL — Tema Premium Batch 1+2+3+4+5+6+7+8+9 (92 tema)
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
 svg:'<path d="M28 104V56a32 32 0 0 1 64 0v48"/><path d="M40 104V60a20 20 0 0 1 40 0v44"/><circle cx="60" cy="34" r="5"/><path d="M18 104h84M60 12v10"/>'},
{slug:'betawi-ondel',nama:'Betawi Ondel-Ondel',tag:'Adat Betawi',layout:'gigi-balang',
 desc:'Merah, hijau, dan emas khas Betawi dengan ondel-ondel dan gigi balang. Meriah, hangat, penuh warna Jakarta lama.',
 bg:'#fdf4e7',card:'#fffdf6',ink:'#33200f',muted:'#7a5c3d',utama:'#7a1f1f',aksen:'#1e6b4f',lembut:'#f3dfba',
 cover:['#8a2a22','#2a0d08'],coverInk:'#ffe9c4',script:"'Tangerine',cursive",judul:"'Vollkorn',Georgia,serif",
 svg:'<circle cx="60" cy="42" r="24"/><path d="M36 42c6-16 14-24 24-24s18 8 24 24"/><path d="M34 104V76c0-12 10-18 26-18s26 6 26 18v28"/><path d="M14 112l12-10 12 10 12-10 12 10 12-10 12 10 12-10 12 10"/>'},
{slug:'bugis-makassar',nama:'Bugis Makassar',tag:'Adat Bugis',layout:'pinisi',
 desc:'Marun, emas, dan biru laut dengan perahu pinisi dan songket Sulawesi Selatan. Gagah, anggun, berjiwa pelaut.',
 bg:'#fbf3e8',card:'#ffffff',ink:'#33161d',muted:'#7a4a52',utama:'#4a1420',aksen:'#b8862b',lembut:'#f0d9ac',
 cover:['#5c1a28','#1d0810'],coverInk:'#fbe3b8',script:"'Bilbo Swash Caps',cursive",judul:"'Cormorant SC',Georgia,serif",
 svg:'<path d="M14 88c24 14 68 14 92 0l-10 16H24Z"/><path d="M60 88V18"/><path d="M60 22c20 5 34 20 39 42-15-4-28-12-39-24Z"/><path d="M60 34c-15 6-26 18-29 34 11-4 21-11 29-20Z"/><path d="M10 112c14-8 28-8 42 0s28 8 42 0"/>'},
{slug:'dayak-enggang',nama:'Dayak Enggang',tag:'Adat Dayak',layout:'perisai',
 desc:'Hitam, merah, dan emas rimba Kalimantan dengan perisai dan bulu enggang. Sakral, berani, penuh ukiran leluhur.',
 bg:'#f7efe2',card:'#fffaf0',ink:'#2b1a10',muted:'#71543a',utama:'#20140d',aksen:'#a83226',lembut:'#ecd9ae',
 cover:['#3a2415','#120a05'],coverInk:'#f3d98b',script:"'Meddon',cursive",judul:"'IM Fell English SC',Georgia,serif",
 svg:'<path d="M60 8c22 20 31 44 28 74-2 14-12 24-28 26-16-2-26-12-28-26C29 52 38 28 60 8Z"/><circle cx="60" cy="58" r="15"/><path d="M60 43c6 9 6 21 0 30-6-9-6-21 0-30Z"/><path d="M38 92c14 8 30 8 44 0"/>'},
{slug:'papua-cenderawasih',nama:'Papua Cenderawasih',tag:'Adat Papua',layout:'tifa',
 desc:'Cokelat tanah, oranye senja, dan hijau hutan dengan cenderawasih dan tifa. Eksotis, hangat, membumi.',
 bg:'#faf1e4',card:'#fffaf2',ink:'#38220f',muted:'#7d5a38',utama:'#6b3a1e',aksen:'#c2693a',lembut:'#f2ddc4',
 cover:['#7d4a22','#2a1608'],coverInk:'#ffe9d2',script:"'Bilbo',cursive",judul:"'Alegreya SC',Georgia,serif",
 svg:'<path d="M60 104V56"/><ellipse cx="60" cy="44" rx="19" ry="24"/><path d="M44 36C30 20 16 13 8 14c5 13 17 24 32 30M76 36c14-16 28-23 36-22-5 13-17 24-32 30"/><path d="M48 66c-8 18-19 31-32 40M60 68v40M72 66c8 18 19 31 32 40"/>'},
{slug:'tionghoa-peranakan',nama:'Tionghoa Peranakan',tag:'Peranakan',layout:'lampion',
 desc:'Merah lampion, emas, dan krem porselen dengan simbol kebahagiaan ganda. Meriah, beruntung, elegan warisan Peranakan.',
 bg:'#fdf3e9',card:'#fffdf8',ink:'#3a1712',muted:'#7d4a3d',utama:'#8a1f1f',aksen:'#c9973f',lembut:'#f6ddba',
 cover:['#9c2a20','#380d08'],coverInk:'#ffe3ae',script:"'Zhi Mang Xing',cursive",judul:"'Ma Shan Zheng',Georgia,serif",
 svg:'<ellipse cx="60" cy="52" rx="38" ry="40"/><path d="M60 12v80M34 24c9 18 9 38 0 56M86 24c-9 18-9 38 0 56M26 38h68M26 66h68"/><path d="M42 92h36M48 92v18M60 92v22M72 92v18"/>'},
{slug:'arab-melayu',nama:'Arab Melayu',tag:'Arab Melayu',layout:'menara',
 desc:'Zamrud, emas, dan krem pasir dengan kubah, bulan sabit, dan songket Melayu. Anggun, sakral, beraroma rempah.',
 bg:'#f4f6ee',card:'#fffdf6',ink:'#17301f',muted:'#4a6b52',utama:'#0f4a3a',aksen:'#b9975b',lembut:'#dcead9',
 cover:['#145c48','#06231a'],coverInk:'#f7e7bd',script:"'Aref Ruqaa',serif",judul:"'Cormorant Garamond',Georgia,serif",
 svg:'<path d="M60 14c5 16 27 22 27 48v20H33V62c0-26 22-32 27-48Z"/><path d="M60 4a9 9 0 1 0 6 15A11 11 0 1 1 60 4Z"/><path d="M22 82h76M30 82v26M90 82v26M22 108h76"/><path d="M46 108V86a14 14 0 0 1 28 0v22"/>'},
{slug:'korea-pastel',nama:'Korea Pastel',tag:'Korea',layout:'pastel',
 desc:'Pink pastel, biru lembut, dan putih salju dengan hanbok dan norigae. Manis seperti drama Korea, bersih dan romantis.',
 bg:'#fdf5f7',card:'#ffffff',ink:'#3a2a33',muted:'#7d6470',utama:'#8a4a62',aksen:'#d96a7e',lembut:'#f6dbe4',
 cover:['#c98aa6','#4a2a3a'],coverInk:'#fff0f4',script:"'Nanum Brush Script',cursive",judul:"'Gowun Dodum',sans-serif",
 svg:'<circle cx="60" cy="44" r="30"/><path d="M30 44a30 30 0 0 1 60 0 15 15 0 0 1-30 0 15 15 0 0 0-30 0Z"/><circle cx="45" cy="44" r="6"/><circle cx="75" cy="44" r="6"/><path d="M60 74v10M48 84h24M42 96v14M54 96v18M66 96v18M78 96v14"/>'},
{slug:'jepang-sakura',nama:'Jepang Sakura',tag:'Jepang',layout:'torii',
 desc:'Pink sakura, putih washi, dan merah torii. Tenang, puitis, seperti musim semi di Kyoto.',
 bg:'#fdf6f4',card:'#fffdfa',ink:'#38252b',muted:'#7d5c64',utama:'#7a3542',aksen:'#d97e96',lembut:'#f6dbe0',
 cover:['#96536a','#33161f'],coverInk:'#ffe9ee',script:"'Yuji Syuku',serif",judul:"'Shippori Mincho',Georgia,serif",
 svg:'<path d="M8 30c34-9 70-9 104 0M24 48h72M36 30v78M84 30v78"/><path d="M24 108h72"/><circle cx="28" cy="18" r="6"/><circle cx="96" cy="14" r="5"/><circle cx="60" cy="70" r="4"/>'},
{slug:'eropa-klasik',nama:'Eropa Klasik',tag:'Eropa',layout:'kolom',
 desc:'Navy, emas antik, dan ivory dengan fleur-de-lis dan kolom istana. Megah seperti pernikahan di kastel Eropa.',
 bg:'#f5f3ec',card:'#ffffff',ink:'#232a3a',muted:'#5a6478',utama:'#2e3a52',aksen:'#b9975b',lembut:'#e3ddc8',
 cover:['#3a4a6b','#101725'],coverInk:'#f0e6cf',script:"'Petit Formal Script',cursive",judul:"'EB Garamond',Georgia,serif",
 svg:'<path d="M60 8c9 14 9 29 0 43-9-14-9-29 0-43Z"/><path d="M60 51c-16-4-27-15-30-30 15 1 26 11 30 26M60 51c16-4 27-15 30-30-15 1-26 11-30 26"/><path d="M38 60h44M60 66v18M34 92h52M42 92v16M78 92v16M28 108h64"/>'},
{slug:'tropis-pantai',nama:'Tropis Pantai',tag:'Tropis',layout:'ombak',
 desc:'Biru laut, pasir, dan hijau kelapa dengan ombak dan senja pantai. Segar, santai, untuk pernikahan tepi laut.',
 bg:'#f2f8f6',card:'#ffffff',ink:'#17303a',muted:'#4a6b74',utama:'#0f5a6b',aksen:'#e08a3c',lembut:'#d9ecec',
 cover:['#1a7d8c','#07303a'],coverInk:'#e6f7f2',script:"'Style Script',cursive",judul:"'Quicksand',sans-serif",
 svg:'<path d="M62 108c-2-32 1-58 13-80"/><path d="M75 28C57 10 35 4 14 10M75 28c-5-24-20-38-40-43M75 28c13-20 32-29 52-28M75 28c20-11 39-11 54-2"/><path d="M8 112c13-9 26-9 39 0s26 9 39 0 26-9 39 0"/>'},
{slug:'minimalis-cokelat',nama:'Minimalis Cokelat Premium',tag:'Minimalis Premium',layout:'cokelat',
 desc:'Cokelat tua, krem hangat, dan satu garis emas tipis. Palet sempit, ruang napas lega, ornamen menembus tepi panel — minimalis yang terasa mahal.',
 bg:'#f7f1e8',card:'#fffaf2',ink:'#2b1d12',muted:'#7a6350',utama:'#3a2617',aksen:'#a87c4f',lembut:'#e8dcc8',
 cover:['#5a3d26','#211307'],coverInk:'#f3e5cf',script:"'Mea Culpa',cursive",judul:"'Tenor Sans',sans-serif",
 svg:'<path d="M34 108V56a26 26 0 0 1 52 0v52"/><path d="M46 108V60a14 14 0 0 1 28 0v48"/><path d="M60 108V64"/><ellipse cx="60" cy="52" rx="7" ry="15"/><path d="M14 108h92"/>'},
{slug:'wayang-kulit',nama:'Wayang Kulit',tag:'Adat Wayang',layout:'kelir',
 desc:'Kelir hitam, emas ukiran, dan cokelat sogan dengan siluet wayang kulit. Sakral seperti bayangan di layar pertunjukan semalam suntuk.',
 bg:'#f8f1e2',card:'#fffaf0',ink:'#2e1d10',muted:'#6f563d',utama:'#241505',aksen:'#b8862b',lembut:'#ecd9ae',
 cover:['#3a2410','#0d0602'],coverInk:'#f3d98b',script:"'Great Vibes',cursive",judul:"'Spectral SC',Georgia,serif",gelap:1,
 svg:'<path d="M60 8c20 18 28 40 26 66-1 16-10 28-26 34-16-6-25-18-26-34C32 48 40 26 60 8Z"/><path d="M60 30c11 12 16 26 15 42-1 10-6 18-15 22-9-4-14-12-15-22-1-16 4-30 15-42Z"/><circle cx="60" cy="62" r="8"/><path d="M18 112h84"/>'},
{slug:'batak-ulos',nama:'Batak Ulos',tag:'Adat Batak',layout:'ulos',
 desc:'Merah ulos, hitam gorga, dan emas tenun dengan garis zigzag khas Batak. Tegas, hangat, penuh berkat leluhur.',
 bg:'#fdf4e9',card:'#fffdf6',ink:'#331510',muted:'#7a4a3a',utama:'#5c1408',aksen:'#a83226',lembut:'#f3d9ba',
 cover:['#6d1a0c','#200604'],coverInk:'#ffe3b8',script:"'Kaushan Script',cursive",judul:"'Zilla Slab',Georgia,serif",
 svg:'<path d="M14 34h92M14 52h92M14 70h92"/><path d="M28 34l14 18-14 18M56 34l14 18-14 18M84 34l14 18-14 18"/><path d="M60 6l12 20H48Z"/><path d="M24 92c24 12 48 12 72 0M24 108h72"/>'},
{slug:'aceh-rencong',nama:'Aceh Rencong',tag:'Adat Aceh',layout:'rencong',
 desc:'Hijau zamrud, emas, dan krem pasir dengan lengkung rencong dan kubah Baiturrahman. Anggun, islami, berwibawa.',
 bg:'#f2f7f0',card:'#fffdf6',ink:'#17301f',muted:'#4a6b52',utama:'#0c4a34',aksen:'#b9975b',lembut:'#dcead9',
 cover:['#115c40','#052417'],coverInk:'#f7e7bd',script:"'Arizonia',cursive",judul:"'El Messiri',Georgia,serif",
 svg:'<path d="M34 104C40 66 58 32 96 10c-5 40-26 74-54 96Z"/><path d="M34 104l-9 13M44 92c18-26 34-50 44-74"/><path d="M16 66c14-5 26-4 36 2M14 86c15-6 28-4 40 3"/><circle cx="99" cy="12" r="4"/><path d="M18 114h84"/>'},
{slug:'sasak-lombok',nama:'Sasak Lombok',tag:'Adat Sasak',layout:'rinjani',
 desc:'Hijau Rinjani, biru danau Segara Anak, dan krem tenun Sasak. Segar seperti angin pegunungan Lombok.',
 bg:'#f2f8f4',card:'#ffffff',ink:'#17302a',muted:'#4a6b62',utama:'#0f5a4a',aksen:'#2e9db8',lembut:'#d9ecec',
 cover:['#14705c','#062a24'],coverInk:'#e6f7f0',script:"'Dancing Script',cursive",judul:"'Josefin Sans',sans-serif",
 svg:'<path d="M60 12l42 60H18Z"/><path d="M60 36l24 36H36Z"/><path d="M12 90h96M12 104c16-9 32-9 48 0s32 9 48 0"/>'},
{slug:'toraja-tongkonan',nama:'Toraja Tongkonan',tag:'Adat Toraja',layout:'tongkonan',
 desc:'Cokelat tongkonan, merah ukiran, dan krem tanduk kerbau dengan atap melengkung khas Toraja. Megah dan sakral.',
 bg:'#faf1e4',card:'#fffaf2',ink:'#38220f',muted:'#7d5a38',utama:'#4a2a12',aksen:'#a83226',lembut:'#f2ddc4',
 cover:['#5c3418','#1d0e04'],coverInk:'#ffe9d2',script:"'Rochester',cursive",judul:"'Almendra Display',Georgia,serif",
 svg:'<path d="M60 6c16 28 27 50 33 76H27c6-26 17-48 33-76Z"/><path d="M60 32c9 16 15 30 19 46H41c4-16 10-30 19-46Z"/><path d="M40 82v30M80 82v30M34 112h52"/><circle cx="60" cy="94" r="6"/>'},
{slug:'madura-kerapan',nama:'Madura Kerapan',tag:'Adat Madura',layout:'kerapan',
 desc:'Merah berani, hitam, dan emas dengan lengkung kecepatan kerapan sapi. Meriah, gagah, penuh semangat Madura.',
 bg:'#fdf4e9',card:'#fffdf6',ink:'#331510',muted:'#7a4a3a',utama:'#6d1408',aksen:'#c23b2e',lembut:'#f3d9ba',
 cover:['#7c1a0c','#240604'],coverInk:'#ffe3b8',script:"'Yellowtail',cursive",judul:"'Bebas Neue',sans-serif",
 svg:'<path d="M12 84c20-22 42-32 66-32 14 0 26 5 34 15"/><path d="M20 102c17-17 36-24 56-24 12 0 22 4 29 11"/><circle cx="94" cy="44" r="11"/><path d="M94 33V16M84 38L70 27M104 38l14-11"/><path d="M16 114h88"/>'},
{slug:'palembang-songket',nama:'Palembang Songket',tag:'Adat Palembang',layout:'songket',
 desc:'Merah songket, emas benang, dan marun Sriwijaya dengan belah ketupat tenun Palembang. Mewah seperti busana Aesan Gede.',
 bg:'#fdf6ec',card:'#fffdf6',ink:'#33190f',muted:'#7a5138',utama:'#5c1408',aksen:'#b8862b',lembut:'#f0d9ac',
 cover:['#6d1a0c','#200604'],coverInk:'#fbe3b8',script:"'Corinthia',cursive",judul:"'Libre Caslon Display',Georgia,serif",
 svg:'<path d="M60 8l26 32-26 32L34 40Z"/><path d="M60 26l12 14-12 14-12-14Z"/><path d="M16 88h88M16 102l15-11 15 11 15-11 15 11 15-11 15 11"/>'},
{slug:'vintage-sage',nama:'Vintage Sage',tag:'Vintage',layout:'vintage',
 desc:'Hijau sage, krem kertas tua, dan cokelat pudar dengan daun botanical vintage. Lembut, nostalgik, elegan.',
 bg:'#f4f6ee',card:'#fffdf6',ink:'#2e3324',muted:'#667052',utama:'#4a5a3a',aksen:'#8a9a6b',lembut:'#e2e8d2',
 cover:['#5c6e48','#1d2414'],coverInk:'#f2f5e6',script:"'Mrs Saint Delafield',cursive",judul:"'Old Standard TT',Georgia,serif",
 svg:'<path d="M60 112V56"/><path d="M60 82C44 77 33 64 29 47c17 3 28 15 31 35ZM60 68c16-5 27-18 31-35-17 3-28 15-31 35Z"/><circle cx="60" cy="36" r="15"/><circle cx="60" cy="36" r="7"/><path d="M34 112h52"/>'},
{slug:'minimalist-luxury',nama:'Minimalist Luxury',tag:'Minimalis Mewah',layout:'luxury',
 desc:'Putih ivory, emas tipis, dan ruang napas lega. Minimalis yang terasa mahal, bersih tanpa hiasan berlebihan.',
 bg:'#fbf9f4',card:'#ffffff',ink:'#2b2620',muted:'#7a7264',utama:'#3a332a',aksen:'#b9975b',lembut:'#ece4d2',
 cover:['#4a4236','#171310'],coverInk:'#f7f1e2',script:"'Birthstone',cursive",judul:"'Jost',sans-serif",
 svg:'<path d="M34 112V58a26 26 0 0 1 52 0v54"/><path d="M46 112V64a14 14 0 0 1 28 0v48"/><circle cx="60" cy="40" r="3.5"/><path d="M20 112h80"/>'},
{slug:'floral-navy',nama:'Floral Navy',tag:'Floral Elegan',layout:'navy',
 desc:'Navy pekat, blush, dan emas lembut dengan bunga delphinium biru. Romantis, tegas, dan sangat elegan.',
 bg:'#f4f6fb',card:'#ffffff',ink:'#1d2735',muted:'#5a6a7d',utama:'#16283f',aksen:'#c98a9b',lembut:'#dfe7f2',
 cover:['#1d3552','#081426'],coverInk:'#f7e8ee',script:"'Lavishly Yours',cursive",judul:"'Vidaloka',Georgia,serif",gelap:1,
 svg:'<circle cx="60" cy="52" r="13"/><path d="M60 20c9 8 9 17 0 26-9-9-9-18 0-26ZM60 84c-9-8-9-17 0-26 9 9 9 18 0 26ZM28 52c8-9 17-9 26 0-9 9-18 9-26 0ZM92 52c-8 9-17 9-26 0 9-9 18-9 26 0Z"/><path d="M60 98v16M60 106c-12-1-20-8-24-19M60 110c12-1 20-8 24-19"/>'},
{slug:'banjar-sasirangan',nama:'Banjar Sasirangan',tag:'Adat Banjar',layout:'sasirangan',
 desc:'Kuning emas kain sasirangan, atap Bubungan Tinggi, dan kilau Sungai Martapura. Hangat dan megah khas tanah Banjar.',
 bg:'#fdf6e0',card:'#fffdf4',ink:'#33270e',muted:'#7a6535',utama:'#7a5410',aksen:'#c9971f',lembut:'#f3e2ae',
 cover:['#8a6414','#2e1f04'],coverInk:'#fff3cf',script:"'MonteCarlo',cursive",judul:"'Cormorant Unicase',Georgia,serif",
 svg:'<path d="M60 6 92 58H28Z"/><path d="M60 24 80 58H40Z"/><path d="M36 58v30M84 58v30M30 88h60"/><path d="M48 88V70h24v18"/><path d="M10 104c14-9 28-9 42 0s28 9 42 0 14-6 16-4"/>'},
{slug:'banten-baduy',nama:'Banten Baduy',tag:'Adat Baduy',layout:'baduy',
 desc:'Putih-hitam tenun Baduy, bambu, dan hijau hutan Banten. Sederhana, jujur, dan menenangkan seperti hidup selaras alam.',
 bg:'#f7f4ec',card:'#fffefa',ink:'#26241f',muted:'#6b665a',utama:'#33302a',aksen:'#8a7a5a',lembut:'#e6dfd0',
 cover:['#4a463c','#17150f'],coverInk:'#f5efe0',script:"'Water Brush',cursive",judul:"'Comfortaa',sans-serif",
 svg:'<path d="M30 44 60 22l30 22"/><path d="M38 44v26M82 44v26M38 70h44"/><path d="M50 70V54h20v16"/><path d="M12 96c16-14 32-20 48-20s32 6 48 20"/><path d="M24 96V84M44 84v-8M76 84v-8M96 96V84"/>'},
{slug:'cirebon-mega-mendung',nama:'Cirebon Mega Mendung',tag:'Adat Cirebon',layout:'mega-mendung',
 desc:'Biru berlapis awan mega mendung, lambang kesabaran dan ketenangan hati. Sejuk, anggun, penuh makna keraton Cirebon.',
 bg:'#eef4fb',card:'#ffffff',ink:'#1c2c40',muted:'#546a82',utama:'#1d4a7a',aksen:'#5b8fc4',lembut:'#d4e4f4',
 cover:['#245a8f','#0a2138'],coverInk:'#e8f2fc',script:"'Niconne',cursive",judul:"'Almendra SC',Georgia,serif",
 svg:'<path d="M22 84c-10-14 2-30 16-28-2-14 12-24 24-18 10-9 27-4 30 8 13 1 20 15 12 25-7 9-20 8-27 2-9 7-24 6-31-2-8 6-19 4-24-7Z"/><path d="M40 84c6-8 16-10 24-5 7-6 18-5 24 2"/><path d="M18 106h84"/>'},
{slug:'manado-bunaken',nama:'Manado Bunaken',tag:'Adat Manado',layout:'bunaken',
 desc:'Biru laut Bunaken, koral, dan siluet gunung Minahasa. Segar, ceria, dan terbuka seperti sambutan orang Manado.',
 bg:'#f0f7f7',card:'#ffffff',ink:'#17303a',muted:'#4a6b74',utama:'#0f4a6b',aksen:'#d96a4a',lembut:'#d9ecec',
 cover:['#14708c','#062a38'],coverInk:'#e6f7f2',script:"'Praise',cursive",judul:"'Raleway',sans-serif",
 svg:'<path d="M60 14l34 46H26Z"/><path d="M60 14l12 20H48Z"/><path d="M10 82c14-10 28-10 42 0s28 10 42 0 14-7 16-5"/><path d="M10 100c14-10 28-10 42 0s28 10 42 0 14-7 16-5"/><circle cx="92" cy="26" r="7"/>'},
{slug:'ambon-pala',nama:'Ambon Pala',tag:'Adat Ambon',layout:'pala',
 desc:'Hijau daun pala, merah biji pala, dan biru Teluk Ambon. Harum rempah Kepulauan Banda dalam balutan yang anggun.',
 bg:'#f6f4e8',card:'#fffdf6',ink:'#2e2c18',muted:'#6b6a4a',utama:'#4a5a2e',aksen:'#b03a2e',lembut:'#e8e4c8',
 cover:['#5c6e38','#1d2410'],coverInk:'#f7ecd2',script:"'Quintessential',cursive",judul:"'Cardo',Georgia,serif",
 svg:'<path d="M60 108V64"/><path d="M60 78C44 74 34 62 31 46c16 3 26 14 29 32ZM60 66c16-4 26-16 29-32-16 3-26 14-29 32Z"/><circle cx="60" cy="40" r="17"/><path d="M60 23c8 9 8 25 0 34-8-9-8-25 0-34Z"/><circle cx="60" cy="40" r="5"/>'},
{slug:'ntt-tenun',nama:'NTT Tenun Ikat',tag:'Adat NTT',layout:'tenun-ikat',
 desc:'Merah bata dan cokelat tanah tenun ikat Nusa Tenggara, savana, dan laut biru kepulauan. Kuat, hangat, berkarakter.',
 bg:'#faf0e2',card:'#fffdf8',ink:'#33190f',muted:'#7a5138',utama:'#4a2010',aksen:'#a83a26',lembut:'#f0d9ac',
 cover:['#5c2a14','#1d0d04'],coverInk:'#ffe9d2',script:"'Send Flowers',cursive",judul:"'Alegreya Sans SC',sans-serif",
 svg:'<path d="M16 30h88M16 52h88M16 74h88"/><path d="M32 30l14 22-14 22M60 30l14 22-14 22M88 30l14 22-14 22"/><path d="M60 6l10 16H50Z"/><path d="M22 96c26 10 50 10 76 0"/>'},
{slug:'kalimantan-melayu',nama:'Kalimantan Melayu',tag:'Melayu Kalimantan',layout:'kapuas',
 desc:'Hijau Melayu dan emas, Sungai Kapuas yang panjang, dan Tugu Khatulistiwa Pontianak. Anggun dengan pantun dan adat Melayu.',
 bg:'#f4f7e8',card:'#fffdf4',ink:'#24301a',muted:'#5f6b4a',utama:'#0f5a3a',aksen:'#c9971f',lembut:'#e8ecc8',
 cover:['#146b48','#062a1a'],coverInk:'#f7e7bd',script:"'Imperial Script',cursive",judul:"'Forum',Georgia,serif",
 svg:'<path d="M52 108V44M68 108V44"/><path d="M44 44h32M48 32h24"/><circle cx="60" cy="20" r="11"/><path d="M60 9v22M49 20h22"/><path d="M10 112c14-8 28-8 42 0s28 8 42 0"/>'},
{slug:'sunda-klasik',nama:'Sunda Klasik',tag:'Adat Sunda Klasik',layout:'angklung',
 desc:'Krem, cokelat bambu, dan bunyi angklung yang lembut. Klasik dan bersahaja, berbeda dari hijau teh Priangan.',
 bg:'#f8f1e4',card:'#fffaf0',ink:'#33261a',muted:'#75604a',utama:'#5c422a',aksen:'#a87c4f',lembut:'#e8dcc4',
 cover:['#6b4a2e','#241708'],coverInk:'#f7ecd7',script:"'WindSong',cursive",judul:"'IM Fell English',Georgia,serif",
 svg:'<path d="M22 34h76"/><path d="M36 34v52M52 34v64M68 34v52M84 34v64"/><path d="M28 86h16M44 98h16M60 86h16M76 98h16"/><path d="M36 34l-6-14M84 34l6-14"/>'},
{slug:'maroon-gold-luxury',nama:'Maroon Gold Luxury',tag:'Elegan Mewah',layout:'maroon',
 desc:'Marun pekat dan emas berkilau, mahkota laurel, dan suasana ballroom malam. Mewah, dramatis, tak terlupakan.',
 bg:'#160a0d',card:'#241116',ink:'#f3e2d3',muted:'#c9a995',utama:'#e8b64c',aksen:'#c9973f',lembut:'#3a1c22',
 cover:['#4a1420','#14050a'],coverInk:'#f7ddae',script:"'Meow Script',cursive",judul:"'Playfair Display SC',Georgia,serif",gelap:1,
 svg:'<path d="M32 62l-8-30 20 14L60 18l16 28 20-14-8 30Z"/><path d="M32 76h56"/><circle cx="60" cy="52" r="6"/><path d="M28 96c20 10 44 10 64 0"/><path d="M24 84c4 14 12 24 24 30M96 84c-4 14-12 24-24 30"/>'},
{slug:'sage-botanical',nama:'Sage Botanical',tag:'Botanical',layout:'botanical',
 desc:'Sage segar, putih bersih, dan ranting eucalyptus. Ringan, modern, dan menenangkan seperti taman pagi hari.',
 bg:'#f4f8f2',card:'#ffffff',ink:'#2e3a2c',muted:'#66745f',utama:'#4a6b4f',aksen:'#8aab8f',lembut:'#dde8da',
 cover:['#5c8263','#1d2e20'],coverInk:'#eef7ea',script:"'Charmonman',cursive",judul:"'Cormorant',Georgia,serif",
 svg:'<path d="M60 110V30"/><circle cx="44" cy="44" r="13"/><circle cx="76" cy="44" r="13"/><circle cx="40" cy="72" r="11"/><circle cx="80" cy="72" r="11"/><circle cx="60" cy="22" r="12"/><path d="M44 44l16 10M76 44L60 54M40 72l20 6M80 72l-20 6"/>'},
{slug:'lampung-tapis',nama:'Lampung Tapis',tag:'Adat Lampung',layout:'siger',
 desc:'Merah tapis bersulam emas dan mahkota siger yang menjulang. Megah, berani, penuh wibawa tanah Lampung.',
 bg:'#fdf3e3',card:'#fffdf6',ink:'#33150d',muted:'#7a4a35',utama:'#7a1a12',aksen:'#c9971f',lembut:'#f3ddae',
 cover:['#8a2013','#2a0803'],coverInk:'#ffe9bd',script:"'Norican',cursive",judul:"'Yeseva One',Georgia,serif",
 svg:'<path d="M18 78 26 34l14 26L52 22l8 30 8-30 12 38 14-26 8 44Z"/><path d="M18 92h84M26 104h68"/><circle cx="60" cy="66" r="7"/>'},
{slug:'jambi-songket',nama:'Jambi Songket',tag:'Adat Jambi',layout:'candi',
 desc:'Hijau zamrud songket Jambi, bata merah Candi Muaro Jambi, dan arus Batanghari. Tenang, sakral, bersahaja.',
 bg:'#f2f6ec',card:'#fffefa',ink:'#1e2e1c',muted:'#5a6b52',utama:'#1f4d33',aksen:'#a85a2e',lembut:'#dfe8c8',
 cover:['#265c3d','#0a2013'],coverInk:'#f3e7bd',script:"'Satisfy',cursive",judul:"'Lusitana',Georgia,serif",
 svg:'<path d="M44 106V58l16-34 16 34v48"/><path d="M36 106h48M52 106V78h16v28"/><path d="M10 112c14-8 28-8 42 0s28 8 42 0 12-6 16-4"/>'},
{slug:'riau-melayu',nama:'Riau Melayu',tag:'Melayu Riau',layout:'istana',
 desc:'Kuning diraja dan hijau Melayu, songket berkilau, dan kemegahan Istana Siak. Anggun beradat, santun berpantun.',
 bg:'#fdf8e2',card:'#fffdf2',ink:'#2e2a10',muted:'#6f6535',utama:'#14532d',aksen:'#c9971f',lembut:'#f0e3ac',
 cover:['#1a6b3d','#07260f'],coverInk:'#ffeeb8',script:"'Cookie',cursive",judul:"'Montaga',Georgia,serif",
 svg:'<path d="M60 10c4 14 22 18 22 38v14H38V48c0-20 18-24 22-38Z"/><path d="M28 62h64M34 62v32M86 62v32M28 94h64M48 94V76h24v18"/>'},
{slug:'bengkulu-raflesia',nama:'Bengkulu Raflesia',tag:'Adat Bengkulu',layout:'raflesia',
 desc:'Merah raflesia yang langka, hijau hutan tropis, dan pasir putih Pantai Panjang. Berani, segar, tak terlupakan.',
 bg:'#fdf2ec',card:'#fffaf6',ink:'#33180f',muted:'#7a5240',utama:'#8a2418',aksen:'#2e6b3d',lembut:'#f3d9c4',
 cover:['#9c2b1a','#2e0a04'],coverInk:'#ffe6d2',script:"'Lobster Two',cursive",judul:"'Arapey',Georgia,serif",
 svg:'<circle cx="60" cy="58" r="17"/><path d="M60 14c10 12 10 26 0 38-10-12-10-26 0-38ZM60 102c-10-12-10-26 0-38 10 12 10 26 0 38ZM16 58c12-10 26-10 38 0-12 10-26 10-38 0ZM104 58c-12 10-26 10-38 0 12-10 26-10 38 0Z"/><circle cx="60" cy="58" r="7"/>'},
{slug:'gorontalo-karawo',nama:'Gorontalo Karawo',tag:'Adat Gorontalo',layout:'karawo',
 desc:'Ungu karawo bersulam benang emas, Danau Limboto, dan Benteng Otanaha. Halus, rapi, penuh ketekunan tangan.',
 bg:'#f8f2fb',card:'#fffafe',ink:'#2c1833',muted:'#6a5474',utama:'#4a1f5c',aksen:'#c9971f',lembut:'#e8d9f2',
 cover:['#5c2a73','#1d0829'],coverInk:'#f7e3ff',script:"'Merienda',cursive",judul:"'Caudex',Georgia,serif",
 svg:'<path d="M60 8l34 34-34 34L26 42Z"/><path d="M60 26l16 16-16 16-16-16Z"/><path d="M26 88c12 10 24 14 34 14s22-4 34-14M60 76v26"/>'},
{slug:'sulteng-kaili',nama:'Sulawesi Tengah Kaili',tag:'Adat Kaili',layout:'megalit',
 desc:'Batu megalit Bada yang purba, cokelat tanah, dan biru Teluk Palu. Kokoh, mistis, dan berkarakter kuat.',
 bg:'#f6f1e8',card:'#fffdf8',ink:'#2e2418',muted:'#6f5f4a',utama:'#4a3822',aksen:'#2e6b7a',lembut:'#e6dbc4',
 cover:['#5c4630','#1d1408'],coverInk:'#f7ecd7',script:"'Courgette',cursive",judul:"'Sorts Mill Goudy',Georgia,serif",
 svg:'<path d="M42 108V44c0-16 8-26 18-26s18 10 18 26v64"/><circle cx="52" cy="48" r="4"/><circle cx="68" cy="48" r="4"/><path d="M50 72h20M28 108h64"/>'},
{slug:'maluku-utara',nama:'Maluku Utara',tag:'Adat Maluku Utara',layout:'gamalama',
 desc:'Biru laut Ternate, hijau cengkih, dan Gunung Gamalama yang gagah. Harum rempah dari kepulauan sultan.',
 bg:'#eef6f4',card:'#ffffff',ink:'#16302c',muted:'#4a6b66',utama:'#0f4a52',aksen:'#a86a2e',lembut:'#d2e8e2',
 cover:['#14606b','#04222a'],coverInk:'#e6f7f2',script:"'Marck Script',cursive",judul:"'DM Serif Display',Georgia,serif",
 svg:'<path d="M60 18l40 58H20Z"/><path d="M60 18l12 20H48Z"/><path d="M10 92c14-9 28-9 42 0s28 9 42 0 12-6 16-4"/><circle cx="94" cy="24" r="6"/>'},
{slug:'papua-barat',nama:'Papua Barat Raja Ampat',tag:'Adat Papua Barat',layout:'raja-ampat',
 desc:'Hijau karst Raja Ampat, biru laguna jernih, dan pasir putih. Surga terakhir di bumi untuk hari terindah.',
 bg:'#eef7f2',card:'#ffffff',ink:'#14302a',muted:'#4a6f63',utama:'#0f5a4a',aksen:'#2e9db8',lembut:'#cfece2',
 cover:['#14705c','#04261e'],coverInk:'#e2f7ee',script:"'Bad Script',cursive",judul:"'Manrope',sans-serif",
 svg:'<path d="M22 96c0-30 10-52 26-64 8 18 8 40 0 64Z"/><path d="M66 96c0-24 8-42 20-52 7 14 7 32 0 52Z"/><path d="M8 104c14-8 28-8 42 0s28 8 42 0 12-6 16-4"/>'},
{slug:'terracotta-boho',nama:'Terracotta Boho',tag:'Boho Elegan',layout:'terracotta',
 desc:'Terracotta hangat, krem linen, pampas kering, dan lengkung boho. Santai, artistik, sangat fotogenik.',
 bg:'#faf0e6',card:'#fffaf3',ink:'#38220f',muted:'#7d5a40',utama:'#9c4a26',aksen:'#c47a4a',lembut:'#f0dcc4',
 cover:['#a8552e','#331708'],coverInk:'#ffeedd',script:"'Sriracha',cursive",judul:"'Rozha One',Georgia,serif",
 svg:'<path d="M34 110V58a26 26 0 0 1 52 0v52"/><path d="M46 110V64a14 14 0 0 1 28 0v46"/><circle cx="60" cy="40" r="9"/><path d="M18 110h84"/>'},
{slug:'dusty-blue',nama:'Dusty Blue Elegan',tag:'Elegan Lembut',layout:'dusty',
 desc:'Biru dusty yang teduh, perak lembut, dan bunga biru pucat. Tenang, mewah, dan sangat anggun.',
 bg:'#f0f3f8',card:'#ffffff',ink:'#22303f',muted:'#5c6d80',utama:'#3d5a7a',aksen:'#93a9c4',lembut:'#d9e2ee',
 cover:['#4a6b8f','#12202f'],coverInk:'#e8f0fa',script:"'Kalam',cursive",judul:"'Spectral',Georgia,serif",
 svg:'<circle cx="60" cy="50" r="15"/><path d="M60 18c9 8 9 17 0 26-9-9-9-18 0-26ZM60 82c-9-8-9-17 0-26 9 9 9 18 0 26ZM28 50c8-9 17-9 26 0-9 9-18 9-26 0ZM92 50c-8 9-17 9-26 0 9-9 18-9 26 0Z"/><path d="M60 96v14"/>'}

,
{slug:'nias-omo-sebua',nama:'Nias Omo Sebua',tag:'Adat Nias',layout:'omo-sebua',
 desc:'Rumah adat Omo Sebua beratap menjulang, batu megalit kuno, dan ukiran kayu gelap beraksen merah-emas. Gagah, purba, penuh wibawa Pulau Nias.',
 bg:'#f6efe6',card:'#fffdf8',ink:'#2b1a12',muted:'#6f5747',utama:'#4a2417',aksen:'#b03a22',lembut:'#e8d5bd',
 cover:['#5c2e1c','#180b05'],coverInk:'#f7e3c2',script:"'Aguafina Script',cursive",judul:"'Grenze Gotisch',Georgia,serif",
 svg:'<path d="M60 8 104 62H16Z"/><path d="M60 26 88 62H32Z"/><path d="M34 62v30M86 62v30M28 92h64M48 92V74h24v18"/><path d="M18 104h84"/>'},
{slug:'sumba-pasola',nama:'Sumba Pasola',tag:'Adat Sumba',layout:'pasola',
 desc:'Savana emas sejauh mata memandang, kuda-kuda Pasola yang gagah, dan tenun Sumba merah membara. Liar, megah, dan tak terlupakan.',
 bg:'#fdf4e0',card:'#fffdf4',ink:'#38220d',muted:'#7d5c38',utama:'#7a2e14',aksen:'#c47a1f',lembut:'#f0dcb4',
 cover:['#9c4a1a','#2e1404'],coverInk:'#ffedd0',script:"'Playball',cursive",judul:"'Calistoga',Georgia,serif",
 svg:'<path d="M14 84c16-24 38-36 64-36 12 0 22 4 30 12"/><path d="M20 100c15-18 34-27 56-27 10 0 19 3 26 9"/><circle cx="88" cy="30" r="12"/><path d="M88 8v10M68 16l7 7M108 16l-7 7M12 108h96"/>'},
{slug:'flores-manggarai',nama:'Flores Manggarai',tag:'Adat Manggarai',layout:'mbaru-niang',
 desc:'Rumah kerucut Mbaru Niang Wae Rebo di atas awan, hijau pegunungan Flores, dan anyaman ijuk yang hangat. Teduh, sakral, seperti negeri di atas awan.',
 bg:'#f2f6ec',card:'#fffefa',ink:'#24301c',muted:'#5f7050',utama:'#33502a',aksen:'#8a6a3a',lembut:'#dde8c8',
 cover:['#3d6032','#101f0c'],coverInk:'#f2f7e2',script:"'Euphoria Script',cursive",judul:"'Caprasimo',Georgia,serif",
 svg:'<path d="M60 6 96 88H24Z"/><path d="M60 30 80 88H40Z"/><path d="M60 6v-2M48 88h24M14 100c16-8 32-8 46 0s30 8 46 0"/>'},
{slug:'mandar-sulawesi-barat',nama:'Mandar Sulawesi Barat',tag:'Adat Mandar',layout:'sandeq',
 desc:'Perahu Sandeq membelah laut biru kehijauan, layar putih berkibar, dan songket Mandar berkilau emas. Berani berlayar menuju bahagia.',
 bg:'#eef7f5',card:'#ffffff',ink:'#14302e',muted:'#4a6f6a',utama:'#0f5a52',aksen:'#c9971f',lembut:'#cfe8e2',
 cover:['#14705f','#04241f'],coverInk:'#e6f7f0',script:"'Grand Hotel',cursive",judul:"'Amiri',Georgia,serif",
 svg:'<path d="M16 88c24 12 64 12 88 0l-10 16H26Z"/><path d="M60 88V14"/><path d="M60 18c20 6 34 22 38 44-15-4-28-13-38-26Z"/><path d="M60 30c-15 6-25 18-28 34 10-4 20-11 28-20Z"/><path d="M8 112c14-8 28-8 42 0s28 8 42 0"/>'},
{slug:'tolaki-sulawesi-tenggara',nama:'Tolaki Sulawesi Tenggara',tag:'Adat Tolaki',layout:'kalosara',
 desc:'Lingkaran rotan Kalosara simbol persatuan, busana marun-emas Kendari yang megah, dan hijau tanah Tolaki. Sakral, bersatu, penuh hormat.',
 bg:'#fdf3ec',card:'#fffaf5',ink:'#331a10',muted:'#7a5540',utama:'#6e1f1a',aksen:'#c9971f',lembut:'#f3dcc0',
 cover:['#7d261e','#260806'],coverInk:'#ffe9c9',script:"'Leckerli One',cursive",judul:"'Cantata One',Georgia,serif",
 svg:'<circle cx="60" cy="54" r="34"/><circle cx="60" cy="54" r="24"/><circle cx="60" cy="54" r="13"/><path d="M60 20v68M26 54h68M36 30l48 48M84 30 36 78"/><path d="M24 106h72"/>'},
{slug:'kei-maluku-tenggara',nama:'Kei Maluku Tenggara',tag:'Adat Kei',layout:'ngurbloat',
 desc:'Pasir putih sehalus tepung Pantai Ngurbloat, laut turquoise jernih, dan senja koral Kepulauan Kei. Lembut, jernih, seperti surga tropis.',
 bg:'#f2faf8',card:'#ffffff',ink:'#173633',muted:'#527a74',utama:'#0f6b63',aksen:'#e07a5f',lembut:'#d2efe9',
 cover:['#17857a','#04302c'],coverInk:'#eafff8',script:"'Qwigley',cursive",judul:"'Oranienbaum',Georgia,serif",
 svg:'<circle cx="84" cy="30" r="13"/><path d="M10 66c16-10 32-10 48 0s32 10 52 0"/><path d="M10 86c16-10 32-10 48 0s32 10 52 0"/><path d="M24 108h72"/>'},
{slug:'bangka-belitung',nama:'Bangka Belitung',tag:'Adat Bangka Belitung',layout:'granit',
 desc:'Batu granit raksasa di laut biru Tanjung Tinggi, kilau timah perak, dan hijau pesisir Bangka Belitung. Kokoh, jernih, dan berkarakter.',
 bg:'#f0f5f8',card:'#ffffff',ink:'#1f3038',muted:'#5a707c',utama:'#2e5566',aksen:'#9db4bd',lembut:'#d9e6ec',
 cover:['#3a6b7d','#0c222b'],coverInk:'#eaf6fa',script:"'Oleo Script',cursive",judul:"'Bree Serif',Georgia,serif",
 svg:'<path d="M22 92c-6-26 8-48 30-52 20-4 38 10 42 30 3 14-4 24-14 30Z"/><path d="M70 92c2-16 14-26 28-24 10 2 14 12 10 24Z"/><path d="M8 106c16-8 32-8 48 0s32 8 54 0"/>'},
{slug:'lavender-dream',nama:'Lavender Dream',tag:'Floral Lembut',layout:'lavender',
 desc:'Ladang lavender ungu sejauh mata memandang, putih bersih, dan wangi yang menenangkan. Mimpi lembut untuk hari paling romantis.',
 bg:'#f7f3fb',card:'#fffafe',ink:'#33254a',muted:'#71628c',utama:'#5c4780',aksen:'#a58bc4',lembut:'#e6dcf2',
 cover:['#6f5796','#211536'],coverInk:'#f4edff',script:"'The Nautigal',cursive",judul:"'Alice',Georgia,serif",
 svg:'<path d="M60 110V52"/><circle cx="60" cy="34" r="10"/><circle cx="46" cy="46" r="8"/><circle cx="74" cy="46" r="8"/><circle cx="50" cy="24" r="7"/><circle cx="70" cy="24" r="7"/><path d="M60 84c-14-2-24-10-28-22 12 1 22 8 28 18M60 92c14-2 24-10 28-22-12 1-22 8-28 18"/>'},
{slug:'emerald-garden',nama:'Emerald Garden',tag:'Taman Elegan',layout:'taman-zamrud',
 desc:'Hijau zamrud pekat, daun tropis rimbun, dan sentuhan emas taman rahasia. Mewah, segar, dan sangat berkelas.',
 bg:'#eef6ef',card:'#ffffff',ink:'#16301f',muted:'#4a6b52',utama:'#0c4a30',aksen:'#b9975b',lembut:'#d3e8d8',
 cover:['#10573a','#041f14'],coverInk:'#e9f7ec',script:"'Ballet',cursive",judul:"'Noto Serif Display',Georgia,serif",gelap:1,
 svg:'<path d="M60 108V44"/><path d="M60 72C42 66 30 52 26 32c18 4 30 16 34 36ZM60 58c18-6 30-20 34-40-18 4-30 16-34 36Z"/><circle cx="60" cy="30" r="9"/><path d="M30 108h60"/>'},
{slug:'peach-sunset',nama:'Peach Sunset',tag:'Senja Romantis',layout:'peach',
 desc:'Langit peach keemasan saat matahari terbenam, koral hangat, dan krem lembut. Hangat, ceria, dan penuh harapan baru.',
 bg:'#fdf3ea',card:'#fffaf4',ink:'#3d2415',muted:'#8a6248',utama:'#a8542e',aksen:'#e89a6b',lembut:'#f7ddc8',
 cover:['#c46a3d','#331708'],coverInk:'#fff0e0',script:"'Caveat',cursive",judul:"'Abril Fatface',Georgia,serif",
 svg:'<circle cx="60" cy="58" r="22"/><path d="M60 18v12M28 30l8 9M92 30l-8 9M16 58h12M92 58h12"/><path d="M10 92c16-9 32-9 50 0s34 9 50 0"/><path d="M22 106h76"/>'},
{slug:'tengger-bromo',nama:'Tengger Bromo',tag:'Adat Tengger',layout:'kaldera',
 desc:'Lautan pasir vulkanik, kawah Bromo berasap, dan fajar oranye di atas kaldera Tengger. Gagah, mistis, dan sangat fotogenik.',
 bg:'#f4efe8',card:'#fffdf8',ink:'#2b2118',muted:'#776452',utama:'#3a2a1c',aksen:'#d96f2e',lembut:'#e8d9c4',
 cover:['#6b4a2e','#160d06'],coverInk:'#ffe9d2',script:"'Luxurious Script,cursive'",judul:"'Vesper Libre,Georgia,serif'",
 svg:'<path d="M6 92 38 44l16 22 14-30 46 56Z"/><path d="M54 58c-4-10 4-14 0-24M68 52c-4-10 4-14 0-24"/><circle cx="94" cy="24" r="9"/><path d="M8 104c18-7 36-7 52 0s34 7 52 0"/>'},
{slug:'osing-banyuwangi',nama:'Osing Banyuwangi',tag:'Adat Osing',layout:'omprok',
 desc:'Merah gandrung, emas omprok, dan hijau pesisir Banyuwangi. Meriah seperti tari Gandrung menyambut tamu kehormatan.',
 bg:'#fdf3ec',card:'#fffdf8',ink:'#381a12',muted:'#7d5548',utama:'#8a1f1f',aksen:'#c9971f',lembut:'#f6ddc0',
 cover:['#9c2a20','#2e0a06'],coverInk:'#ffe9c4',script:"'Engagement,cursive'",judul:"'Felipa,Georgia,serif'",
 svg:'<path d="M60 10c14 16 14 34 0 50-14-16-14-34 0-50Z"/><path d="M34 26c18 6 28 20 30 40-18-4-29-18-30-40ZM86 26c-18 6-28 20-30 40 18-4 29-18 30-40Z"/><path d="M28 78h64M36 92h48M60 78v26"/><circle cx="60" cy="70" r="5"/>'},
{slug:'melayu-deli',nama:'Melayu Deli',tag:'Adat Melayu Deli',layout:'maimun',
 desc:'Kuning istana Maimun, hijau zamrud Melayu, dan ukiran emas Deli. Anggun, berwibawa, khas kesultanan Medan.',
 bg:'#fdf8ea',card:'#fffef8',ink:'#2e2a12',muted:'#6f6a45',utama:'#7a5a10',aksen:'#0f6b4f',lembut:'#f0e2b8',
 cover:['#8a6a16','#241a04'],coverInk:'#fff3cf',script:"'Kristi,cursive'",judul:"'Cormorant Upright,Georgia,serif'",
 svg:'<path d="M22 104V58l38-34 38 34v46"/><path d="M34 104V62l26-22 26 22v42"/><path d="M48 104V78a12 12 0 0 1 24 0v26"/><circle cx="60" cy="16" r="5"/><path d="M14 104h92"/>'},
{slug:'alor-moko',nama:'Alor Moko',tag:'Adat Alor',layout:'moko',
 desc:'Perunggu moko kuno, tenun ikat indigo, dan biru laut Kepulauan Alor. Purba, eksotis, dan penuh misteri NTT.',
 bg:'#f2f4f6',card:'#ffffff',ink:'#1d2733',muted:'#55677a',utama:'#2e3a5c',aksen:'#a86a2e',lembut:'#dbe2ee',
 cover:['#3a4a78','#0c1226'],coverInk:'#f3e5cf',script:"'Over the Rainbow,cursive'",judul:"'Alegreya,Georgia,serif'",
 svg:'<path d="M36 22h48l6 58H30Z"/><ellipse cx="60" cy="22" rx="24" ry="8"/><path d="M38 44h44M40 62h40"/><circle cx="60" cy="53" r="7"/><path d="M24 100h72M32 108h56"/>'},
{slug:'sangir-talaud',nama:'Sangir Talaud',tag:'Adat Sangir',layout:'sangir',
 desc:'Pulau vulkanik di ujung utara Sulawesi, laut biru dalam, dan koral Sangir Talaud. Jernih, berani, seindah gerbang Pasifik.',
 bg:'#eef6fa',card:'#ffffff',ink:'#16303f',muted:'#4d6d80',utama:'#0f4a6b',aksen:'#e07a5f',lembut:'#d2e6f2',
 cover:['#17618c','#062335'],coverInk:'#eaf6ff',script:"'Seaweed Script,cursive'",judul:"'Sofia Sans Condensed,sans-serif'",
 svg:'<path d="M14 88 46 34l14 20 10-14 36 48Z"/><path d="M60 54c-3-9 4-12 0-22"/><path d="M8 100c15-8 30-8 45 0s30 8 45 0 14-5 22-2"/><circle cx="92" cy="24" r="8"/>'},
{slug:'asmat-ukiran',nama:'Asmat Ukiran',tag:'Adat Asmat',layout:'ukiran-asmat',
 desc:'Ukiran kayu Asmat yang legendaris, oker tanah, dan sungai hutan Papua selatan. Sakral, artistik, tak ada duanya.',
 bg:'#f8f1e6',card:'#fffaf2',ink:'#33200f',muted:'#7a5c40',utama:'#5c3418',aksen:'#b85c28',lembut:'#ecd9bc',
 cover:['#6e4020','#1d0f04'],coverInk:'#ffe9cf',script:"'Gochi Hand,cursive'",judul:"'Ribeye,Georgia,serif'",
 svg:'<path d="M60 8v100M60 28c-18-12-34-10-44 4 14 8 30 6 44-4ZM60 28c18-12 34-10 44 4-14 8-30 6-44-4Z"/><path d="M60 62c-14-8-28-6-36 6 12 6 24 4 36-6ZM60 62c14-8 28-6 36 6-12 6-24 4-36-6Z"/><circle cx="60" cy="44" r="6"/>'},
{slug:'rote-tiilangga',nama:'Rote Ti\'i Langga',tag:'Adat Rote',layout:'tiilangga',
 desc:'Topi Ti’i Langga menjulang, pohon lontar, dan pantai biru Pulau Rote di ujung selatan Indonesia. Cerah, unik, penuh karakter.',
 bg:'#fbf6ea',card:'#fffdf6',ink:'#33301c',muted:'#76704e',utama:'#6b5a26',aksen:'#1a7d8c',lembut:'#eee3c2',
 cover:['#7d6a2e','#241d08'],coverInk:'#fff6da',script:"'Neucha,cursive'",judul:"'Gaegu,sans-serif'",
 svg:'<path d="M60 6c4 26 4 44 0 62"/><path d="M16 78c22-14 66-14 88 0-22 10-66 10-88 0Z"/><path d="M30 88c16-6 44-6 60 0"/><path d="M10 106c15-7 30-7 45 0s30 7 45 0"/>'},
{slug:'bunga-matahari',nama:'Bunga Matahari',tag:'Floral Ceria',layout:'matahari',
 desc:'Ladang bunga matahari kuning keemasan, cokelat hangat, dan langit biru cerah. Ceria, optimistis, sehangat musim panas.',
 bg:'#fdf8e8',card:'#fffef6',ink:'#3a2e10',muted:'#7d6f42',utama:'#8a6a10',aksen:'#e8a812',lembut:'#f6e8b8',
 cover:['#a87e14','#2e2104'],coverInk:'#fff6d8',script:"'Shadows Into Light,cursive'",judul:"'Amatic SC,sans-serif'",
 svg:'<circle cx="60" cy="52" r="17"/><path d="M60 16v14M60 74v14M24 52h14M82 52h14M35 27l10 10M75 67l10 10M85 27 75 37M45 67 35 77"/><path d="M60 88v22M60 100c-12 0-20-6-24-16 10 1 18 6 24 14M60 104c12 0 20-6 24-16-10 1-18 6-24 14"/>'},
{slug:'galaksi-malam',nama:'Galaksi Malam',tag:'Elegan Malam',layout:'galaksi',
 desc:'Langit navy pekat, nebula ungu, dan ribuan bintang perak. Romantis seperti janji di bawah Bima Sakti.',
 bg:'#0d1026',card:'#181c3a',ink:'#eef0ff',muted:'#a8aed6',utama:'#c9cfff',aksen:'#8a7ae8',lembut:'#2a2f5c',
 cover:['#2a2f6b','#05071a'],coverInk:'#eef0ff',script:"'Dawning of a New Day,cursive'",judul:"'Michroma,sans-serif'",gelap:1,
 svg:'<path d="M84 18a38 38 0 1 0 18 52A44 44 0 0 1 84 18Z"/><path d="M30 30l3 9 9 3-9 3-3 9-3-9-9-3 9-3Z"/><circle cx="52" cy="78" r="3"/><circle cx="92" cy="88" r="2.5"/><circle cx="24" cy="86" r="2"/>'},
{slug:'retro-groovy',nama:'Retro Groovy',tag:'Retro 70-an',layout:'groovy',
 desc:'Oranye bakar, mustard, dan lengkung pelangi ala 70-an. Funky, hangat, dan berani beda dari undangan kebanyakan.',
 bg:'#fbf2e2',card:'#fffaf0',ink:'#3d2410',muted:'#85603e',utama:'#a84e18',aksen:'#d98a1f',lembut:'#f2ddba',
 cover:['#b85c1e','#331708'],coverInk:'#fff1dc',script:"'Berkshire Swash,cursive'",judul:"'Righteous,sans-serif'",
 svg:'<path d="M22 104V66a38 38 0 0 1 76 0v38"/><path d="M36 104V68a24 24 0 0 1 48 0v36"/><path d="M50 104V70a10 10 0 0 1 20 0v34"/><circle cx="60" cy="34" r="9"/><path d="M12 104h96"/>'},
{slug:'dieng-kawah',nama:'Dieng Kawah Sikidang',tag:'Dataran Tinggi Dieng',layout:'kawah-sikidang',
 desc:'Kabut sulfur tosca dan krem susu di atas Kawah Sikidang, candi kuno Dieng di kejauhan. Sejuk, mistis, dan menenangkan seperti pagi di dataran tinggi.',
 bg:'#f4f6ee',card:'#fffefa',ink:'#24332c',muted:'#5f7268',utama:'#2e5a4e',aksen:'#a8892e',lembut:'#dde8d8',
 cover:['#3d6b5c','#12261f'],coverInk:'#f2ecd8',script:"'Ephesis',cursive",judul:"'Quattrocento',Georgia,serif",
 svg:'<ellipse cx="60" cy="84" rx="46" ry="17"/><ellipse cx="60" cy="84" rx="28" ry="10"/><path d="M42 66c-7-10 5-15-2-26M62 62c-7-10 5-15-2-26M82 66c-7-10 5-15-2-26"/><path d="M18 108h84"/>'},
{slug:'ijen-api-biru',nama:'Kawah Ijen Api Biru',tag:'Kawah Ijen',layout:'api-biru',
 desc:'Api biru menyala di kegelapan Kawah Ijen, danau kawah tosca, dan kilau belerang kuning. Dramatis, langka, dan tak terlupakan.',
 bg:'#0a1420',card:'#101e2e',ink:'#e8f4f8',muted:'#9db8c6',utama:'#7fd4e8',aksen:'#e8d44d',lembut:'#1c3448',
 cover:['#123a52','#040c16'],coverInk:'#d8f4ff',script:"'Hurricane',cursive",judul:"'Space Grotesk',sans-serif",gelap:1,
 svg:'<path d="M60 8c12 20 24 32 24 52a24 24 0 1 1-48 0c0-20 12-32 24-52Z"/><path d="M60 44c6 10 12 16 12 26a12 12 0 1 1-24 0c0-10 6-16 12-26Z"/><path d="M16 108c15-8 29-8 44 0s29 8 44 0"/>'},
{slug:'komodo-labuan-bajo',nama:'Komodo Labuan Bajo',tag:'Labuan Bajo',layout:'padar',
 desc:'Savana emas Pulau Padar, laut tosca Labuan Bajo, dan komodo purba yang gagah. Liar, megah, seindah gerbang Flores.',
 bg:'#faf3e2',card:'#fffdf6',ink:'#33270f',muted:'#7d6538',utama:'#6b4a14',aksen:'#17857a',lembut:'#f0dcb0',
 cover:['#a87c1e','#1d2e1a'],coverInk:'#fff3d0',script:"'Carattere',cursive",judul:"'Rufina',Georgia,serif",
 svg:'<path d="M8 88c18-26 40-40 66-40 14 0 26 5 38 14"/><path d="M14 102c16-18 36-27 58-27 12 0 22 4 30 10"/><circle cx="88" cy="26" r="11"/><path d="M88 6v8M68 13l6 6M108 13l-6 6"/><path d="M28 62c10-7 24-8 34-2l14-6-4 10c8 3 12 8 13 14"/>'},
{slug:'wakatobi-karang',nama:'Wakatobi Karang',tag:'Laut Wakatobi',layout:'karang',
 desc:'Taman karang koral di biru jernih Wakatobi, ikan-ikan warna-warni, dan cahaya menembus permukaan laut. Jernih, segar, penuh kehidupan.',
 bg:'#eef8f8',card:'#ffffff',ink:'#14333a',muted:'#4d7078',utama:'#0f5a6b',aksen:'#e07a5f',lembut:'#d2ecec',
 cover:['#14708c','#042a38'],coverInk:'#e6fbff',script:"'Bonheur Royale',cursive",judul:"'Gilda Display',Georgia,serif",
 svg:'<path d="M60 108V58M60 78c-16-3-26-14-29-30M60 68c16-3 26-14 29-30M42 58c-8-9-10-20-7-32M78 58c8-9 10-20 7-32"/><circle cx="35" cy="20" r="5"/><circle cx="85" cy="20" r="5"/><circle cx="60" cy="44" r="6"/><path d="M24 108h72"/>'},
{slug:'derawan-penyu',nama:'Derawan Penyu',tag:'Kepulauan Derawan',layout:'penyu',
 desc:'Penyu hijau berenang di laguna Derawan, pasir putih, dan hijau laut yang jernih. Lembut, tenang, seindah surga Kalimantan Timur.',
 bg:'#f2faf4',card:'#ffffff',ink:'#17332a',muted:'#527a68',utama:'#0f6b4f',aksen:'#c9a84c',lembut:'#d8efe0',
 cover:['#17855f','#04302a'],coverInk:'#eafff2',script:"'Sevillana',cursive",judul:"'Outfit',sans-serif",
 svg:'<ellipse cx="60" cy="62" rx="30" ry="38"/><path d="M60 34l16 14v28L60 90 44 76V48Z"/><circle cx="60" cy="16" r="8"/><path d="M34 42C20 34 10 34 4 42c8 8 18 10 28 6M86 42c14-8 24-8 30 0-8 8-18 10-28 6M38 92c-10 8-20 10-28 6 4-10 12-16 24-16M82 92c10 8 20 10 28 6-4-10-12-16-24-16"/>'},
{slug:'danau-toba',nama:'Danau Toba Samosir',tag:'Danau Toba',layout:'samosir',
 desc:'Biru Danau Toba, hijau bukit Samosir, dan ukiran gorga merah-hitam-putih rumah Batak. Megah, tenang, penuh berkat tanah Batak.',
 bg:'#eef4f8',card:'#ffffff',ink:'#1c2c38',muted:'#546a7a',utama:'#14506e',aksen:'#a83226',lembut:'#d4e4ee',
 cover:['#1a648c','#082638'],coverInk:'#eaf6ff',script:"'Ruthie',cursive",judul:"'Mate SC',Georgia,serif",
 svg:'<path d="M14 62 60 22l46 40"/><path d="M26 62v30h68V62"/><path d="M48 92V72h24v20"/><circle cx="60" cy="52" r="8"/><path d="M8 104c15-8 29-8 44 0s29 8 44 0"/>'},
{slug:'pekalongan-batik',nama:'Pekalongan Batik Pesisir',tag:'Batik Pesisir',layout:'buketan',
 desc:'Batik pesisir Pekalongan yang cerah, buketan bunga warna-warni di atas kain krem. Ceria, anggun, seindah karya canting pesisir Jawa.',
 bg:'#fdf6ec',card:'#fffdf8',ink:'#38241a',muted:'#7d5c48',utama:'#7a2e4f',aksen:'#1a7d8c',lembut:'#f6dcc8',
 cover:['#a83a5c','#2e0f1e'],coverInk:'#ffeaf2',script:"'Srisakdi',cursive",judul:"'Podkova',Georgia,serif",
 svg:'<circle cx="60" cy="52" r="12"/><path d="M60 22c10 9 10 21 0 30-10-9-10-21 0-30ZM60 82c-10-9-10-21 0-30 10 9 10 21 0 30ZM30 52c9-10 21-10 30 0-9 10-21 10-30 0ZM90 52c-9 10-21 10-30 0 9-10 21-10 30 0Z"/><path d="M38 96c-12 2-20-4-24-14 10-1 18 4 22 12M82 96c12 2 20-4 24-14-10-1-18 4-22 12"/><circle cx="24" cy="24" r="3"/><circle cx="96" cy="24" r="3"/>'},
{slug:'kudus-menara',nama:'Kudus Menara Bata',tag:'Islami Jawa',layout:'menara-kudus',
 desc:'Menara bata merah Kudus yang ikonik, perpaduan Islam dan Jawa yang anggun. Sakral, bersejarah, penuh wibawa.',
 bg:'#faf1e6',card:'#fffdf8',ink:'#38220f',muted:'#7d5a40',utama:'#7a2e1a',aksen:'#2e6b4f',lembut:'#f0dcc4',
 cover:['#8a3a22','#2a0f06'],coverInk:'#ffe9d2',script:"'Gwendolyn',cursive",judul:"'Inria Serif',Georgia,serif",
 svg:'<path d="M60 6l14 20H46Z"/><path d="M48 26h24v16H48ZM44 42h32v18H44ZM40 60h40v20H40ZM36 80h48v28H36Z"/><path d="M52 108V92a8 8 0 0 1 16 0v16"/><path d="M48 34h24M44 51h32M40 70h40"/>'},
{slug:'timor-tenun',nama:'Timor Tenun Lopo',tag:'Adat Timor',layout:'lopo',
 desc:'Tenun ikat Timor, naungan rumah lopo beratap alang, dan savana kering keemasan. Hangat, kokoh, berkarakter Nusa Tenggara Timur.',
 bg:'#faf0e0',card:'#fffdf6',ink:'#38220d',muted:'#7d5c38',utama:'#6b3410',aksen:'#b03a22',lembut:'#f0dcb4',
 cover:['#7d4218','#241004'],coverInk:'#ffedd0',script:"'Stalemate',cursive",judul:"'Rokkitt',Georgia,serif",
 svg:'<path d="M60 8 108 58H12Z"/><path d="M60 28 88 58H32Z"/><path d="M34 58v34M60 58v34M86 58v34"/><path d="M22 92h76M22 104l13-9 13 9 13-9 13 9 13-9 13 9"/>'},
{slug:'art-deco-emas',nama:'Art Deco Emas Zamrud',tag:'Art Deco',layout:'deco-zamrud',
 desc:'Geometris art deco hitam-emas dengan aksen zamrud pekat, kipas sinar dan tangga deco. Glamor, tegas, sekelas ballroom era keemasan.',
 bg:'#0c1210',card:'#14201c',ink:'#f0e7d3',muted:'#b8c4ae',utama:'#e8cf8f',aksen:'#1a7d5c',lembut:'#1e332a',
 cover:['#173a2e','#050807'],coverInk:'#f3d98b',script:"'Babylonica',cursive",judul:"'Limelight',sans-serif",gelap:1,
 svg:'<path d="M60 96V44M60 96 36 52M60 96l24-44M60 96 20 70M60 96l40-26"/><path d="M60 18l14 18-14 18-14-18Z"/><path d="M28 104h64M40 112h40"/>'},
{slug:'kawah-putih-ciwidey',nama:'Kawah Putih Ciwidey',tag:'Kawah Putih',layout:'danau-susu',
 desc:'Danau kawah tosca susu Kawah Putih Ciwidey, kabut tipis, dan pohon mati putih yang puitis. Sejuk, lembut, seperti mimpi di ketinggian Bandung Selatan.',
 bg:'#eef6f1',card:'#ffffff',ink:'#1e332b',muted:'#55705f',utama:'#2e6b5e',aksen:'#a8b86a',lembut:'#d8ead9',
 cover:['#4a9a8a','#102e28'],coverInk:'#eafff4',script:"'Grey Qo',cursive",judul:"'Poiret One',sans-serif",
 svg:'<ellipse cx="60" cy="86" rx="48" ry="16"/><ellipse cx="60" cy="86" rx="30" ry="9"/><path d="M34 72V30M34 44 22 32M34 38l12-12M86 72V24M86 40 74 28M86 34l12-12M60 74V44M60 56 50 46M60 52l10-10"/>'},
{slug:'pantai-pink-lombok',nama:'Pantai Pink Lombok',tag:'Pantai Pink',layout:'pasir-pink',
 desc:'Pasir merah muda Pantai Pink Lombok bertemu laut tosca jernih dan bukit hijau. Manis, langka, seindah senja di Lombok Timur.',
 bg:'#fdf0f2',card:'#ffffff',ink:'#3a2230',muted:'#7d5a68',utama:'#9c3a5c',aksen:'#1a8a9c',lembut:'#f6dbe2',
 cover:['#c95a7d','#33101f'],coverInk:'#fff0f4',script:"'Pacifico',cursive",judul:"'Julius Sans One',sans-serif",
 svg:'<path d="M8 92c16-10 30-10 46 0s30 10 46 0 14-7 16-5"/><path d="M8 106c16-10 30-10 46 0s30 10 46 0 14-7 16-5"/><circle cx="60" cy="44" r="20"/><path d="M60 12v10M28 24l7 8M92 24l-7 8M16 48h12M92 48h12"/><path d="M34 78c8-6 18-8 26-8s18 2 26 8"/>'},
{slug:'hutan-pinus-mangunan',nama:'Hutan Pinus Mangunan',tag:'Hutan Pinus',layout:'pinus-tinggi',
 desc:'Pinus-pinus tinggi Mangunan Bantul, cahaya matahari menembus sela batang, dan udara hutan yang sejuk. Tenang, teduh, membumi.',
 bg:'#f2f4ec',card:'#fffef8',ink:'#24301f',muted:'#5a6b4d',utama:'#2e4a26',aksen:'#b07a3a',lembut:'#dde6cc',
 cover:['#3d6030','#0f1f0c'],coverInk:'#f0f7dc',script:"'Qwitcher Grypen',cursive",judul:"'Marcellus SC',Georgia,serif",
 svg:'<path d="M30 104V44M30 44 16 66M30 44l14 22M30 30 18 48M30 30l12 18M30 14l-9 16h18Z"/><path d="M62 104V34M62 34 46 60M62 34l16 26M62 20 49 40h26Z"/><path d="M92 104V48M92 48 80 68M92 48l12 20M92 34l-8 14h16Z"/><path d="M10 108h100"/>'},
{slug:'sawah-terasering-tegalalang',nama:'Sawah Terasering Tegalalang',tag:'Terasering Bali',layout:'terasering',
 desc:'Undak-undak sawah hijau Tegalalang Bali, air memantulkan langit, dan kelapa melambai. Subur, damai, seindah lukisan alam Ubud.',
 bg:'#f4f7e8',card:'#ffffff',ink:'#2a3316',muted:'#5f6b3d',utama:'#4a6b1e',aksen:'#c9a227',lembut:'#e2ecc4',
 cover:['#6b9a2e','#1e3308'],coverInk:'#f7fbd8',script:"'Molle',cursive",judul:"'Gentium Book Plus',Georgia,serif",
 svg:'<path d="M8 104h104M16 88h88M24 72h72M32 56h56M40 40h40"/><path d="M16 88v16M104 88v16M24 72v16M96 72v16M32 56v16M88 56v16M40 40v16M80 40v16"/><circle cx="92" cy="22" r="9"/><path d="M60 40c0-12 3-22 9-30M69 10c-10-6-22-6-32 0M69 10c8-8 18-10 28-6"/>'},
{slug:'danau-kelimutu',nama:'Danau Kelimutu Tiga Warna',tag:'Danau Kelimutu',layout:'tiga-danau',
 desc:'Tiga danau kawah Kelimutu di Flores yang berubah warna: tosca, merah bata, dan cokelat gelap. Ajaib, sakral, tak ada duanya.',
 bg:'#f6f1e8',card:'#fffdf8',ink:'#33241a',muted:'#7a5f4a',utama:'#14565e',aksen:'#b03a2a',lembut:'#e8dcc4',
 cover:['#1a6b74','#2a0f08'],coverInk:'#ffeedd',script:"'Lobster',cursive",judul:"'Syncopate',sans-serif",
 svg:'<ellipse cx="36" cy="76" rx="26" ry="13"/><ellipse cx="84" cy="76" rx="26" ry="13"/><ellipse cx="60" cy="48" rx="24" ry="12"/><path d="M14 104h92M36 63c-4-7 3-10-1-18M84 63c-4-7 3-10-1-18M60 36c-4-7 3-10-1-18"/>'},
{slug:'pantai-klayar',nama:'Pantai Klayar Karang Sphinx',tag:'Pantai Klayar',layout:'karang-sphinx',
 desc:'Karang Sphinx Pantai Klayar Pacitan, seruling samudra yang menyemburkan air, dan pasir putih. Gagah, liar, seindah pantai selatan Jawa.',
 bg:'#eef4f6',card:'#ffffff',ink:'#1c2e38',muted:'#54707e',utama:'#14506e',aksen:'#d98a3a',lembut:'#d4e6ee',
 cover:['#1a6b8c','#06222e'],coverInk:'#e6f6ff',script:"'Fasthand',cursive",judul:"'Alfa Slab One',sans-serif",
 svg:'<path d="M18 104 30 52l18-22 14 16 12-10 16 20 12 48Z"/><path d="M30 52h62M44 78h34"/><path d="M6 112c14-8 28-8 42 0s28 8 42 0 18-6 24-4"/><path d="M88 30c6-8 14-12 22-12M94 42c7-5 14-6 20-4"/>'},
{slug:'candi-prambanan',nama:'Candi Prambanan Senja',tag:'Candi Prambanan',layout:'candi-runcing',
 desc:'Menara-menara runcing Candi Prambanan berlatar senja oranye, batu andesit abu, dan relief Ramayana. Agung, romantis, sekelas warisan dunia.',
 bg:'#f7f0e6',card:'#fffdf8',ink:'#33261a',muted:'#7a6350',utama:'#5a4030',aksen:'#d97a2e',lembut:'#ecdcc2',
 cover:['#8a5a34','#241208'],coverInk:'#ffeedd',script:"'Charm',cursive",judul:"'Unica One',sans-serif",
 svg:'<path d="M60 4l10 22h-20Z"/><path d="M52 26h16v14H52ZM48 40h24v16H48ZM44 56h32v18H44ZM40 74h40v34H40Z"/><path d="M22 108V66l8-18 8 18v42M82 108V66l8-18 8 18v42"/><path d="M10 108h100"/><circle cx="96" cy="22" r="9"/>'},
{slug:'air-terjun-tumpak-sewu',nama:'Air Terjun Tumpak Sewu',tag:'Tumpak Sewu',layout:'tirai-air',
 desc:'Tirai air raksasa Tumpak Sewu di Lumajang, embun sejuk, dan hijau hutan Semeru. Megah, segar, seperti seribu air terjun dalam satu tebing.',
 bg:'#eef7f2',card:'#ffffff',ink:'#17332a',muted:'#4d7060',utama:'#0f6b4f',aksen:'#2e9db8',lembut:'#d2ecdc',
 cover:['#17855f','#04281e'],coverInk:'#eafff2',script:"'Handlee',cursive",judul:"'Fascinate Inline',sans-serif",
 svg:'<path d="M14 22h92"/><path d="M22 22v66M34 22v78M46 22v64M58 22v80M70 22v66M82 22v78M94 22v64"/><path d="M10 104c14-9 28-9 42 0s28 9 42 0 16-6 20-4"/><path d="M14 22c10-10 24-14 38-10M106 22c-10-10-24-14-38-10"/>'},
{slug:'pasar-terapung-lok-baintan',nama:'Pasar Terapung Lok Baintan',tag:'Pasar Terapung',layout:'jukung-sungai',
 desc:'Perahu jukung warna-warni Pasar Terapung Lok Baintan di Sungai Martapura, fajar keemasan, dan hasil bumi Kalimantan Selatan. Meriah, hangat, penuh kehidupan.',
 bg:'#fdf6e8',card:'#fffdf6',ink:'#382a14',muted:'#7d6538',utama:'#7a4a14',aksen:'#1a7d6b',lembut:'#f2e2bc',
 cover:['#a87c1e','#2e1a04'],coverInk:'#fff3d0',script:"'Itim',cursive",judul:"'Frijole',sans-serif",
 svg:'<path d="M14 78c24 14 68 14 92 0l-12 20H26Z"/><path d="M34 78l14-26h24l14 26"/><path d="M60 52V30"/><circle cx="60" cy="24" r="7"/><path d="M8 108c14-8 28-8 42 0s28 8 42 0 16-6 20-4"/><path d="M40 66h40"/>'},
{slug:'aurora-borealis',nama:'Aurora Borealis Malam',tag:'Aurora',layout:'tirai-aurora',
 desc:'Tirai cahaya hijau-ungu aurora borealis menari di langit malam bersalju. Magis, langka, romantis seperti janji di bawah cahaya utara.',
 bg:'#0a1420',card:'#12202e',ink:'#eaf6f0',muted:'#9db8ae',utama:'#7fe8b8',aksen:'#b88ae8',lembut:'#1c3442',
 cover:['#123a34','#040c14'],coverInk:'#eafff4',script:"'Nanum Pen Script',cursive",judul:"'Orbitron',sans-serif",gelap:1,
 svg:'<path d="M8 30c22-16 44-20 66-12s36 22 38 22c-22 8-44 6-64-4S18 22 8 30Z"/><path d="M14 54c20-14 40-18 60-11s32 19 34 19c-20 7-40 5-58-3S24 47 14 54Z"/><path d="M10 104 34 72l18 18 16-24 20 22 14-12 10 28Z"/><circle cx="92" cy="16" r="3"/><circle cx="24" cy="14" r="2.5"/>'}
];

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
 'klasik-nala':{pola:'klasik',partikel:'tanpa',gerak:'diam',bentuk:'lengkung'},
 'betawi-ondel':{pola:'gigi-balang',partikel:'konfeti',gerak:'lompat',bentuk:'gigi'},
 'bugis-makassar':{pola:'songket-laut',partikel:'ombak-kecil',gerak:'ayun-laut',bentuk:'pinisi'},
 'dayak-enggang':{pola:'ukiran-dayak',partikel:'bulu',gerak:'melayang',bentuk:'perisai'},
 'papua-cenderawasih':{pola:'anyaman-noken',partikel:'biji',gerak:'denyut',bentuk:'tifa'},
 'tionghoa-peranakan':{pola:'porselen',partikel:'lampion-kecil',gerak:'ayun',bentuk:'lampion'},
 'arab-melayu':{pola:'songket-melayu',partikel:'bintang-kecil',gerak:'denyut',bentuk:'menara'},
 'korea-pastel':{pola:'pastel-titik',partikel:'hati-pastel',gerak:'melayang',bentuk:'pastel'},
 'jepang-sakura':{pola:'seigaiha',partikel:'sakura',gerak:'jatuh-putar',bentuk:'torii'},
 'eropa-klasik':{pola:'damask',partikel:'debu-emas',gerak:'kilau',bentuk:'kolom'},
 'tropis-pantai':{pola:'ombak',partikel:'gelembung',gerak:'naik',bentuk:'ombak'},
 'minimalis-cokelat':{pola:'garis-cokelat',partikel:'debu-cokelat',gerak:'melayang',bentuk:'lengkung-lembut'},
 'wayang-kulit':{pola:'kelir',partikel:'bayang-emas',gerak:'melayang',bentuk:'kelir'},
 'batak-ulos':{pola:'ulos-zigzag',partikel:'benang-ulos',gerak:'denyut',bentuk:'ulos'},
 'aceh-rencong':{pola:'pucuk-rebung',partikel:'bintang-aceh',gerak:'denyut',bentuk:'rencong'},
 'sasak-lombok':{pola:'tenun-sasak',partikel:'daun-rinjani',gerak:'ayun',bentuk:'rinjani'},
 'toraja-tongkonan':{pola:'ukiran-toraja',partikel:'debu-toraja',gerak:'melayang',bentuk:'tongkonan'},
 'madura-kerapan':{pola:'garis-kerapan',partikel:'debu-kerapan',gerak:'geser',bentuk:'kerapan'},
 'palembang-songket':{pola:'songket-palembang',partikel:'benang-emas',gerak:'kilau',bentuk:'songket'},
 'vintage-sage':{pola:'botanical-vintage',partikel:'daun-sage',gerak:'jatuh-putar',bentuk:'vintage'},
 'minimalist-luxury':{pola:'garis-luxury',partikel:'debu-luxury',gerak:'melayang',bentuk:'luxury'},
 'floral-navy':{pola:'delphinium',partikel:'kelopak-navy',gerak:'jatuh-putar',bentuk:'navy'},
 'banjar-sasirangan':{pola:'sasirangan',partikel:'kilau-sungai',gerak:'ayun-laut',bentuk:'bubungan'},
 'banten-baduy':{pola:'tenun-baduy',partikel:'daun-bambu',gerak:'ayun',bentuk:'leuit'},
 'cirebon-mega-mendung':{pola:'mega-mendung',partikel:'awan-biru',gerak:'geser',bentuk:'awan'},
 'manado-bunaken':{pola:'terumbu',partikel:'buih-laut',gerak:'naik',bentuk:'terumbu'},
 'ambon-pala':{pola:'daun-pala',partikel:'biji-pala',gerak:'denyut',bentuk:'pala'},
 'ntt-tenun':{pola:'ikat-ntt',partikel:'benang-ikat',gerak:'denyut',bentuk:'ikat'},
 'kalimantan-melayu':{pola:'songket-kapuas',partikel:'percik-kapuas',gerak:'kilau',bentuk:'khatulistiwa'},
 'sunda-klasik':{pola:'anyaman-bambu',partikel:'serbuk-bambu',gerak:'ayun',bentuk:'angklung'},
 'maroon-gold-luxury':{pola:'damask-maroon',partikel:'debu-maroon',gerak:'kilau',bentuk:'maroon'},
 'sage-botanical':{pola:'daun-eucalyptus',partikel:'daun-sage-segar',gerak:'jatuh-putar',bentuk:'botanical'},
 'lampung-tapis':{pola:'tapis-emas',partikel:'benang-tapis',gerak:'denyut',bentuk:'siger'},
 'jambi-songket':{pola:'bata-candi',partikel:'daun-batanghari',gerak:'ayun',bentuk:'candi'},
 'riau-melayu':{pola:'songket-riau',partikel:'kilau-songket-riau',gerak:'kilau',bentuk:'istana'},
 'bengkulu-raflesia':{pola:'kelopak-raflesia',partikel:'kelopak-raflesia',gerak:'jatuh-putar',bentuk:'raflesia'},
 'gorontalo-karawo':{pola:'sulam-karawo',partikel:'benang-karawo',gerak:'denyut',bentuk:'karawo'},
 'sulteng-kaili':{pola:'ukiran-megalit',partikel:'debu-megalit',gerak:'melayang',bentuk:'megalit'},
 'maluku-utara':{pola:'ombak-ternate',partikel:'buih-ternate',gerak:'naik',bentuk:'gamalama'},
 'papua-barat':{pola:'laguna',partikel:'buih-laguna',gerak:'naik',bentuk:'karst'},
 'terracotta-boho':{pola:'lengkung-boho',partikel:'serbuk-terracotta',gerak:'ayun',bentuk:'boho-lengkung'},
 'dusty-blue':{pola:'bunga-dusty',partikel:'kelopak-dusty',gerak:'jatuh-putar',bentuk:'dusty'},
 'nias-omo-sebua':{pola:'ukiran-nias',partikel:'debu-batu-nias',gerak:'denyut',bentuk:'omo'},
 'sumba-pasola':{pola:'tenun-sumba',partikel:'debu-savana',gerak:'geser',bentuk:'pasola'},
 'flores-manggarai':{pola:'anyam-ijuk',partikel:'kabut-flores',gerak:'naik',bentuk:'kerucut'},
 'mandar-sulawesi-barat':{pola:'layar-sandeq',partikel:'buih-sandeq',gerak:'naik',bentuk:'sandeq'},
 'tolaki-sulawesi-tenggara':{pola:'anyam-kalosara',partikel:'benang-tolaki',gerak:'denyut',bentuk:'kalosara'},
 'kei-maluku-tenggara':{pola:'ombak-kei',partikel:'pasir-kei',gerak:'geser',bentuk:'ngurbloat'},
 'bangka-belitung':{pola:'granit-bangka',partikel:'kilau-timah',gerak:'kilau',bentuk:'granit'},
 'lavender-dream':{pola:'tangkai-lavender',partikel:'kelopak-lavender',gerak:'jatuh-putar',bentuk:'lavender'},
 'emerald-garden':{pola:'daun-zamrud',partikel:'daun-zamrud-jatuh',gerak:'jatuh-putar',bentuk:'zamrud-taman'},
 'peach-sunset':{pola:'matahari-peach',partikel:'serbuk-peach',gerak:'melayang',bentuk:'peach'},
 'tengger-bromo':{pola:'pasir-vulkanik',partikel:'abu-bromo',gerak:'geser',bentuk:'kaldera'},
 'osing-banyuwangi':{pola:'kembang-osing',partikel:'kelopak-gandrung',gerak:'jatuh-putar',bentuk:'omprok'},
 'melayu-deli':{pola:'songket-deli',partikel:'kilau-maimun',gerak:'kilau',bentuk:'maimun'},
 'alor-moko':{pola:'ikat-alor',partikel:'serbuk-moko',gerak:'melayang',bentuk:'moko'},
 'sangir-talaud':{pola:'ombak-sangir',partikel:'buih-sangir',gerak:'naik',bentuk:'sangir'},
 'asmat-ukiran':{pola:'ukir-asmat',partikel:'serbuk-kayu-asmat',gerak:'denyut',bentuk:'bisj'},
 'rote-tiilangga':{pola:'anyam-lontar',partikel:'serat-lontar',gerak:'ayun',bentuk:'tiilangga'},
 'bunga-matahari':{pola:'ladang-matahari',partikel:'kelopak-matahari',gerak:'jatuh-putar',bentuk:'matahari'},
 'galaksi-malam':{pola:'nebula-galaksi',partikel:'bintang-galaksi',gerak:'kilau',bentuk:'galaksi'},
 'retro-groovy':{pola:'lengkung-groovy',partikel:'konfeti-groovy',gerak:'lompat',bentuk:'groovy'},
 'dieng-kawah':{pola:'kabut-sulfur',partikel:'kabut-dieng',gerak:'geser',bentuk:'kawah'},
 'ijen-api-biru':{pola:'api-biru-pola',partikel:'api-biru-kecil',gerak:'naik',bentuk:'lidah-api'},
 'komodo-labuan-bajo':{pola:'savana-emas',partikel:'debu-savana-komodo',gerak:'geser',bentuk:'bukit-padar'},
 'wakatobi-karang':{pola:'karang-koral',partikel:'buih-karang',gerak:'naik',bentuk:'karang'},
 'derawan-penyu':{pola:'pasir-penyu',partikel:'pasir-derawan',gerak:'geser',bentuk:'tempurung'},
 'danau-toba':{pola:'gorga-toba',partikel:'percik-toba',gerak:'naik',bentuk:'atap-batak-toba'},
 'pekalongan-batik':{pola:'buketan-batik',partikel:'kelopak-buketan',gerak:'jatuh-putar',bentuk:'buketan'},
 'kudus-menara':{pola:'bata-kudus',partikel:'debu-bata-kudus',gerak:'melayang',bentuk:'menara-bata'},
 'timor-tenun':{pola:'tenun-timor',partikel:'serat-lopo',gerak:'ayun',bentuk:'lopo'},
 'art-deco-emas':{pola:'deco-zamrud-pola',partikel:'kilau-deco-zamrud',gerak:'kilau',bentuk:'kipas-deco'},
 'kawah-putih-ciwidey':{pola:'kabut-susu',partikel:'kabut-ciwidey',gerak:'geser',bentuk:'kawah-susu'},
 'pantai-pink-lombok':{pola:'pasir-pink',partikel:'butir-pink',gerak:'geser',bentuk:'teluk-pink'},
 'hutan-pinus-mangunan':{pola:'jarum-pinus',partikel:'jarum-pinus',gerak:'jatuh-putar',bentuk:'pinus'},
 'sawah-terasering-tegalalang':{pola:'undak-padi',partikel:'daun-padi',gerak:'jatuh-putar',bentuk:'teras'},
 'danau-kelimutu':{pola:'tiga-warna',partikel:'uap-kelimutu',gerak:'naik',bentuk:'tiga-kawah'},
 'pantai-klayar':{pola:'ombak-klayar',partikel:'percik-klayar',gerak:'naik',bentuk:'sphinx'},
 'candi-prambanan':{pola:'batu-andesit',partikel:'debu-andesit',gerak:'melayang',bentuk:'menara-candi'},
 'air-terjun-tumpak-sewu':{pola:'tirai-jatuh',partikel:'embun-sewu',gerak:'jatuh',bentuk:'tirai'},
 'pasar-terapung-lok-baintan':{pola:'anyam-jukung',partikel:'kilau-martapura',gerak:'kilau',bentuk:'jukung'},
 'aurora-borealis':{pola:'pita-aurora',partikel:'cahaya-aurora',gerak:'geser',bentuk:'pita-langit'}};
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
 'klasik-nala':{gaya:'kartu-klasik',urutan:['ayat','profil','acara','hitung','galeri','cerita','rsvp','amplop','protokol']},
 'betawi-ondel':{gaya:'panggung-betawi',urutan:['profil','galeri','ayat','cerita','acara','hitung','rsvp','amplop','protokol']},
 'bugis-makassar':{gaya:'layar-pinisi',urutan:['hitung','galeri','profil','ayat','acara','cerita','amplop','rsvp','protokol']},
 'dayak-enggang':{gaya:'perisai-rimba',urutan:['ayat','cerita','profil','galeri','hitung','acara','rsvp','amplop','protokol']},
 'papua-cenderawasih':{gaya:'senja-tifa',urutan:['galeri','cerita','ayat','profil','acara','hitung','amplop','rsvp','protokol']},
 'tionghoa-peranakan':{gaya:'gerbang-lampion',urutan:['hitung','ayat','profil','galeri','cerita','acara','rsvp','amplop','protokol']},
 'arab-melayu':{gaya:'kubah-menara',urutan:['ayat','acara','profil','hitung','galeri','cerita','amplop','rsvp','protokol']},
 'korea-pastel':{gaya:'pastel-lembut',urutan:['profil','cerita','galeri','ayat','hitung','acara','rsvp','amplop','protokol']},
 'jepang-sakura':{gaya:'washi-sakura',urutan:['galeri','ayat','cerita','profil','hitung','acara','amplop','rsvp','protokol']},
 'eropa-klasik':{gaya:'istana-kolom',urutan:['profil','hitung','acara','galeri','ayat','cerita','rsvp','amplop','protokol']},
 'tropis-pantai':{gaya:'senja-pantai',urutan:['cerita','galeri','profil','ayat','acara','hitung','rsvp','amplop','protokol']},
 'minimalis-cokelat':{gaya:'minimal-cokelat',urutan:['profil','hitung','ayat','acara','galeri','cerita','amplop','rsvp','protokol']},
 'wayang-kulit':{gaya:'kelir-wayang',urutan:['ayat','cerita','profil','hitung','acara','galeri','rsvp','amplop','protokol']},
 'batak-ulos':{gaya:'tenun-ulos',urutan:['profil','ayat','hitung','galeri','acara','cerita','amplop','rsvp','protokol']},
 'aceh-rencong':{gaya:'kubah-aceh',urutan:['ayat','profil','acara','galeri','hitung','cerita','rsvp','amplop','protokol']},
 'sasak-lombok':{gaya:'puncak-rinjani',urutan:['galeri','profil','cerita','ayat','hitung','acara','amplop','rsvp','protokol']},
 'toraja-tongkonan':{gaya:'atap-tongkonan',urutan:['cerita','ayat','profil','galeri','acara','hitung','rsvp','amplop','protokol']},
 'madura-kerapan':{gaya:'lintasan-kerapan',urutan:['hitung','profil','galeri','cerita','ayat','acara','rsvp','amplop','protokol']},
 'palembang-songket':{gaya:'songket-emas',urutan:['hitung','profil','galeri','cerita','ayat','acara','amplop','rsvp','protokol']},
 'vintage-sage':{gaya:'kertas-vintage',urutan:['galeri','cerita','profil','ayat','acara','hitung','rsvp','amplop','protokol']},
 'minimalist-luxury':{gaya:'luxury-putih',urutan:['profil','galeri','hitung','ayat','acara','cerita','amplop','rsvp','protokol']},
 'floral-navy':{gaya:'taman-navy',urutan:['ayat','galeri','cerita','profil','hitung','acara','rsvp','amplop','protokol']},
 'banjar-sasirangan':{gaya:'bubungan-tinggi',urutan:['profil','hitung','galeri','ayat','cerita','acara','amplop','rsvp','protokol']},
 'banten-baduy':{gaya:'leuit-baduy',urutan:['galeri','profil','cerita','ayat','acara','hitung','rsvp','amplop','protokol']},
 'cirebon-mega-mendung':{gaya:'awan-mega',urutan:['ayat','galeri','hitung','profil','acara','cerita','amplop','rsvp','protokol']},
 'manado-bunaken':{gaya:'laut-bunaken',urutan:['cerita','profil','galeri','hitung','ayat','acara','rsvp','amplop','protokol']},
 'ambon-pala':{gaya:'kebun-pala',urutan:['profil','cerita','ayat','galeri','hitung','acara','amplop','rsvp','protokol']},
 'ntt-tenun':{gaya:'tenun-ikat-ntt',urutan:['hitung','cerita','profil','galeri','acara','ayat','rsvp','amplop','protokol']},
 'kalimantan-melayu':{gaya:'sungai-kapuas',urutan:['ayat','hitung','profil','cerita','galeri','acara','rsvp','amplop','protokol']},
 'sunda-klasik':{gaya:'angklung-klasik',urutan:['galeri','cerita','profil','hitung','ayat','acara','amplop','rsvp','protokol']},
 'maroon-gold-luxury':{gaya:'ballroom-maroon',urutan:['profil','galeri','hitung','cerita','acara','ayat','amplop','rsvp','protokol']},
 'sage-botanical':{gaya:'taman-sage',urutan:['ayat','cerita','galeri','profil','acara','hitung','rsvp','amplop','protokol']},
 'lampung-tapis':{gaya:'mahkota-siger',urutan:['ayat','profil','hitung','cerita','galeri','acara','rsvp','amplop','protokol']},
 'jambi-songket':{gaya:'gerbang-candi',urutan:['profil','ayat','acara','cerita','hitung','galeri','amplop','rsvp','protokol']},
 'riau-melayu':{gaya:'istana-siak',urutan:['hitung','profil','ayat','cerita','galeri','acara','amplop','rsvp','protokol']},
 'bengkulu-raflesia':{gaya:'mekar-raflesia',urutan:['galeri','ayat','profil','hitung','cerita','acara','amplop','rsvp','protokol']},
 'gorontalo-karawo':{gaya:'sulam-karawo',urutan:['profil','cerita','ayat','galeri','acara','hitung','rsvp','amplop','protokol']},
 'sulteng-kaili':{gaya:'batu-megalit',urutan:['cerita','profil','ayat','acara','galeri','hitung','amplop','rsvp','protokol']},
 'maluku-utara':{gaya:'kaki-gamalama',urutan:['galeri','ayat','hitung','cerita','profil','acara','rsvp','amplop','protokol']},
 'papua-barat':{gaya:'laguna-ampat',urutan:['galeri','cerita','profil','ayat','acara','hitung','amplop','rsvp','protokol']},
 'terracotta-boho':{gaya:'lengkung-terracotta',urutan:['profil','galeri','cerita','hitung','ayat','acara','rsvp','amplop','protokol']},
 'dusty-blue':{gaya:'taman-dusty',urutan:['ayat','hitung','galeri','profil','cerita','acara','amplop','rsvp','protokol']},
 'nias-omo-sebua':{gaya:'rumah-omo',urutan:['ayat', 'cerita', 'profil', 'hitung', 'galeri', 'acara', 'rsvp', 'amplop', 'protokol']},
 'sumba-pasola':{gaya:'savana-pasola',urutan:['hitung', 'cerita', 'profil', 'galeri', 'ayat', 'acara', 'amplop', 'rsvp', 'protokol']},
 'flores-manggarai':{gaya:'kerucut-mbaru',urutan:['galeri', 'ayat', 'cerita', 'profil', 'hitung', 'acara', 'rsvp', 'amplop', 'protokol']},
 'mandar-sulawesi-barat':{gaya:'perahu-sandeq',urutan:['profil', 'hitung', 'cerita', 'galeri', 'ayat', 'acara', 'amplop', 'rsvp', 'protokol']},
 'tolaki-sulawesi-tenggara':{gaya:'lingkaran-kalosara',urutan:['ayat', 'profil', 'galeri', 'hitung', 'cerita', 'acara', 'rsvp', 'amplop', 'protokol']},
 'kei-maluku-tenggara':{gaya:'pantai-ngurbloat',urutan:['cerita', 'galeri', 'ayat', 'profil', 'hitung', 'acara', 'amplop', 'rsvp', 'protokol']},
 'bangka-belitung':{gaya:'batu-granit',urutan:['profil', 'galeri', 'hitung', 'cerita', 'ayat', 'acara', 'rsvp', 'amplop', 'protokol']},
 'lavender-dream':{gaya:'ladang-lavender',urutan:['ayat', 'hitung', 'cerita', 'profil', 'galeri', 'acara', 'amplop', 'rsvp', 'protokol']},
 'emerald-garden':{gaya:'taman-zamrud',urutan:['galeri', 'profil', 'hitung', 'ayat', 'cerita', 'acara', 'rsvp', 'amplop', 'protokol']},
 'peach-sunset':{gaya:'senja-peach',urutan:['profil', 'cerita', 'hitung', 'galeri', 'ayat', 'acara', 'amplop', 'rsvp', 'protokol']},
 'tengger-bromo':{gaya:'kaldera-bromo',urutan:['profil', 'galeri', 'ayat', 'hitung', 'cerita', 'acara', 'rsvp', 'amplop', 'protokol']},
 'osing-banyuwangi':{gaya:'omprok-gandrung',urutan:['ayat', 'profil', 'hitung', 'galeri', 'cerita', 'acara', 'amplop', 'rsvp', 'protokol']},
 'melayu-deli':{gaya:'istana-maimun',urutan:['profil', 'ayat', 'galeri', 'hitung', 'cerita', 'acara', 'rsvp', 'amplop', 'protokol']},
 'alor-moko':{gaya:'gendang-moko',urutan:['galeri', 'profil', 'ayat', 'hitung', 'cerita', 'acara', 'amplop', 'rsvp', 'protokol']},
 'sangir-talaud':{gaya:'pulau-sangir',urutan:['cerita', 'profil', 'galeri', 'hitung', 'ayat', 'acara', 'rsvp', 'amplop', 'protokol']},
 'asmat-ukiran':{gaya:'tiang-bisj',urutan:['ayat', 'cerita', 'galeri', 'profil', 'hitung', 'acara', 'amplop', 'rsvp', 'protokol']},
 'rote-tiilangga':{gaya:'topi-tiilangga',urutan:['hitung', 'profil', 'cerita', 'galeri', 'ayat', 'acara', 'rsvp', 'amplop', 'protokol']},
 'bunga-matahari':{gaya:'ladang-matahari',urutan:['profil', 'hitung', 'galeri', 'cerita', 'ayat', 'acara', 'amplop', 'rsvp', 'protokol']},
 'galaksi-malam':{gaya:'langit-galaksi',urutan:['ayat', 'galeri', 'profil', 'cerita', 'hitung', 'acara', 'rsvp', 'amplop', 'protokol']},
 'retro-groovy':{gaya:'pelangi-groovy',urutan:['galeri', 'hitung', 'profil', 'ayat', 'cerita', 'acara', 'amplop', 'rsvp', 'protokol']},
 'dieng-kawah':{gaya:'kabut-sikidang',urutan:['ayat', 'galeri', 'profil', 'hitung', 'cerita', 'acara', 'rsvp', 'amplop', 'protokol']},
 'ijen-api-biru':{gaya:'malam-ijen',urutan:['hitung', 'ayat', 'profil', 'galeri', 'cerita', 'acara', 'amplop', 'rsvp', 'protokol']},
 'komodo-labuan-bajo':{gaya:'bukit-padar',urutan:['galeri', 'cerita', 'profil', 'ayat', 'hitung', 'acara', 'rsvp', 'amplop', 'protokol']},
 'wakatobi-karang':{gaya:'taman-karang',urutan:['profil', 'galeri', 'hitung', 'ayat', 'cerita', 'acara', 'amplop', 'rsvp', 'protokol']},
 'derawan-penyu':{gaya:'laguna-penyu',urutan:['cerita', 'galeri', 'profil', 'hitung', 'ayat', 'acara', 'rsvp', 'amplop', 'protokol']},
 'danau-toba':{gaya:'tepian-toba',urutan:['ayat', 'profil', 'galeri', 'cerita', 'hitung', 'acara', 'amplop', 'rsvp', 'protokol']},
 'pekalongan-batik':{gaya:'kain-buketan',urutan:['profil', 'ayat', 'cerita', 'galeri', 'hitung', 'acara', 'rsvp', 'amplop', 'protokol']},
 'kudus-menara':{gaya:'menara-bata',urutan:['ayat', 'hitung', 'profil', 'acara', 'cerita', 'galeri', 'rsvp', 'amplop', 'protokol']},
 'timor-tenun':{gaya:'naungan-lopo',urutan:['galeri', 'ayat', 'cerita', 'profil', 'hitung', 'acara', 'amplop', 'rsvp', 'protokol']},
 'art-deco-emas':{gaya:'kipas-deco',urutan:['profil', 'hitung', 'ayat', 'galeri', 'cerita', 'acara', 'amplop', 'rsvp', 'protokol']},
 'kawah-putih-ciwidey':{gaya:'kabut-ciwidey',urutan:['ayat', 'galeri', 'profil', 'cerita', 'hitung', 'acara', 'rsvp', 'amplop', 'protokol']},
 'pantai-pink-lombok':{gaya:'tepian-pink',urutan:['galeri', 'profil', 'ayat', 'cerita', 'hitung', 'acara', 'amplop', 'rsvp', 'protokol']},
 'hutan-pinus-mangunan':{gaya:'lorong-pinus',urutan:['profil', 'ayat', 'galeri', 'cerita', 'acara', 'hitung', 'rsvp', 'amplop', 'protokol']},
 'sawah-terasering-tegalalang':{gaya:'undak-sawah',urutan:['galeri', 'ayat', 'profil', 'hitung', 'cerita', 'acara', 'amplop', 'rsvp', 'protokol']},
 'danau-kelimutu':{gaya:'kawah-tiga-warna',urutan:['ayat', 'profil', 'galeri', 'hitung', 'acara', 'cerita', 'rsvp', 'amplop', 'protokol']},
 'pantai-klayar':{gaya:'tebing-klayar',urutan:['profil', 'galeri', 'ayat', 'hitung', 'cerita', 'acara', 'amplop', 'rsvp', 'protokol']},
 'candi-prambanan':{gaya:'gerbang-prambanan',urutan:['ayat', 'profil', 'hitung', 'galeri', 'cerita', 'acara', 'rsvp', 'amplop', 'protokol']},
 'air-terjun-tumpak-sewu':{gaya:'tirai-sewu',urutan:['galeri', 'cerita', 'profil', 'ayat', 'hitung', 'acara', 'amplop', 'rsvp', 'protokol']},
 'pasar-terapung-lok-baintan':{gaya:'sungai-lok-baintan',urutan:['profil', 'hitung', 'galeri', 'ayat', 'cerita', 'acara', 'rsvp', 'amplop', 'protokol']},
 'aurora-borealis':{gaya:'langit-aurora',urutan:['ayat', 'galeri', 'profil', 'hitung', 'cerita', 'acara', 'rsvp', 'amplop', 'protokol']}};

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
 'klasik-nala':{partikel:'tanpa',mode:'diam',jumlah:0,percik:0,sudut:'❖'},
 'betawi-ondel':{partikel:'konfeti',mode:'jatuh',jumlah:18,percik:0,sudut:'▲'},
 'bugis-makassar':{partikel:'ombak-kecil',mode:'geser',jumlah:9,percik:8,sudut:'≋'},
 'dayak-enggang':{partikel:'bulu',mode:'jatuh',jumlah:10,percik:0,sudut:'✜'},
 'papua-cenderawasih':{partikel:'biji',mode:'tempat',jumlah:16,percik:0,sudut:'●'},
 'tionghoa-peranakan':{partikel:'lampion-kecil',mode:'naik',jumlah:9,percik:10,sudut:'囍'},
 'arab-melayu':{partikel:'bintang-kecil',mode:'tempat',jumlah:15,percik:0,sudut:'☪'},
 'korea-pastel':{partikel:'hati-pastel',mode:'naik',jumlah:12,percik:0,sudut:'♡'},
 'jepang-sakura':{partikel:'sakura',mode:'jatuh',jumlah:16,percik:0,sudut:'✿'},
 'eropa-klasik':{partikel:'debu-emas',mode:'tempat',jumlah:18,percik:0,sudut:'⚜'},
 'tropis-pantai':{partikel:'gelembung',mode:'naik',jumlah:14,percik:0,sudut:'≋'},
 'minimalis-cokelat':{partikel:'debu-cokelat',mode:'tempat',jumlah:12,percik:6,sudut:'✧'},
 'wayang-kulit':{partikel:'bayang-emas',mode:'tempat',jumlah:14,percik:8,sudut:'❋'},
 'batak-ulos':{partikel:'benang-ulos',mode:'jatuh',jumlah:14,percik:0,sudut:'▲'},
 'aceh-rencong':{partikel:'bintang-aceh',mode:'tempat',jumlah:13,percik:0,sudut:'✴'},
 'sasak-lombok':{partikel:'daun-rinjani',mode:'jatuh',jumlah:12,percik:0,sudut:'❧'},
 'toraja-tongkonan':{partikel:'debu-toraja',mode:'tempat',jumlah:15,percik:0,sudut:'◆'},
 'madura-kerapan':{partikel:'debu-kerapan',mode:'geser',jumlah:12,percik:0,sudut:'»'},
 'palembang-songket':{partikel:'benang-emas',mode:'tempat',jumlah:17,percik:6,sudut:'◆'},
 'vintage-sage':{partikel:'daun-sage',mode:'jatuh',jumlah:11,percik:0,sudut:'❦'},
 'minimalist-luxury':{partikel:'debu-luxury',mode:'tempat',jumlah:9,percik:4,sudut:'✧'},
 'floral-navy':{partikel:'kelopak-navy',mode:'jatuh',jumlah:14,percik:0,sudut:'✿'},
 'banjar-sasirangan':{partikel:'kilau-sungai',mode:'tempat',jumlah:16,percik:6,sudut:'✺'},
 'banten-baduy':{partikel:'daun-bambu',mode:'jatuh',jumlah:11,percik:0,sudut:'☘'},
 'cirebon-mega-mendung':{partikel:'awan-biru',mode:'geser',jumlah:9,percik:0,sudut:'☁'},
 'manado-bunaken':{partikel:'buih-laut',mode:'naik',jumlah:14,percik:0,sudut:'≈'},
 'ambon-pala':{partikel:'biji-pala',mode:'tempat',jumlah:13,percik:0,sudut:'✤'},
 'ntt-tenun':{partikel:'benang-ikat',mode:'jatuh',jumlah:14,percik:0,sudut:'◇'},
 'kalimantan-melayu':{partikel:'percik-kapuas',mode:'tempat',jumlah:15,percik:6,sudut:'☀'},
 'sunda-klasik':{partikel:'serbuk-bambu',mode:'jatuh',jumlah:12,percik:0,sudut:'♪'},
 'maroon-gold-luxury':{partikel:'debu-maroon',mode:'tempat',jumlah:18,percik:8,sudut:'♛'},
 'sage-botanical':{partikel:'daun-sage-segar',mode:'jatuh',jumlah:12,percik:0,sudut:'✽'},
 'lampung-tapis':{partikel:'benang-tapis',mode:'tempat',jumlah:17,percik:6,sudut:'♜'},
 'jambi-songket':{partikel:'daun-batanghari',mode:'jatuh',jumlah:12,percik:0,sudut:'❈'},
 'riau-melayu':{partikel:'kilau-songket-riau',mode:'tempat',jumlah:16,percik:6,sudut:'❂'},
 'bengkulu-raflesia':{partikel:'kelopak-raflesia',mode:'jatuh',jumlah:13,percik:0,sudut:'⚘'},
 'gorontalo-karawo':{partikel:'benang-karawo',mode:'tempat',jumlah:15,percik:0,sudut:'✚'},
 'sulteng-kaili':{partikel:'debu-megalit',mode:'tempat',jumlah:14,percik:0,sudut:'⬢'},
 'maluku-utara':{partikel:'buih-ternate',mode:'naik',jumlah:14,percik:0,sudut:'✹'},
 'papua-barat':{partikel:'buih-laguna',mode:'naik',jumlah:15,percik:0,sudut:'∿'},
 'terracotta-boho':{partikel:'serbuk-terracotta',mode:'jatuh',jumlah:13,percik:0,sudut:'☼'},
 'dusty-blue':{partikel:'kelopak-dusty',mode:'jatuh',jumlah:12,percik:0,sudut:'⋆'},
 'nias-omo-sebua':{partikel:'debu-batu-nias',mode:'tempat',jumlah:15,percik:6,sudut:'⌂'},
 'sumba-pasola':{partikel:'debu-savana',mode:'geser',jumlah:13,percik:0,sudut:'◉'},
 'flores-manggarai':{partikel:'kabut-flores',mode:'naik',jumlah:12,percik:0,sudut:'△'},
 'mandar-sulawesi-barat':{partikel:'buih-sandeq',mode:'naik',jumlah:14,percik:6,sudut:'⌒'},
 'tolaki-sulawesi-tenggara':{partikel:'benang-tolaki',mode:'tempat',jumlah:16,percik:6,sudut:'◎'},
 'kei-maluku-tenggara':{partikel:'pasir-kei',mode:'geser',jumlah:14,percik:0,sudut:'〜'},
 'bangka-belitung':{partikel:'kilau-timah',mode:'tempat',jumlah:15,percik:8,sudut:'⬟'},
 'lavender-dream':{partikel:'kelopak-lavender',mode:'jatuh',jumlah:13,percik:0,sudut:'❉'},
 'emerald-garden':{partikel:'daun-zamrud-jatuh',mode:'jatuh',jumlah:12,percik:6,sudut:'♧'},
 'peach-sunset':{partikel:'serbuk-peach',mode:'jatuh',jumlah:13,percik:0,sudut:'◍'},
 'tengger-bromo':{partikel:'abu-bromo',mode:'geser',jumlah:14,percik:0,sudut:'⋀'},
 'osing-banyuwangi':{partikel:'kelopak-gandrung',mode:'jatuh',jumlah:13,percik:6,sudut:'✪'},
 'melayu-deli':{partikel:'kilau-maimun',mode:'tempat',jumlah:15,percik:8,sudut:'♔'},
 'alor-moko':{partikel:'serbuk-moko',mode:'jatuh',jumlah:12,percik:6,sudut:'⬣'},
 'sangir-talaud':{partikel:'buih-sangir',mode:'naik',jumlah:14,percik:6,sudut:'〰'},
 'asmat-ukiran':{partikel:'serbuk-kayu-asmat',mode:'tempat',jumlah:15,percik:6,sudut:'⌘'},
 'rote-tiilangga':{partikel:'serat-lontar',mode:'jatuh',jumlah:12,percik:0,sudut:'◐'},
 'bunga-matahari':{partikel:'kelopak-matahari',mode:'jatuh',jumlah:14,percik:6,sudut:'✱'},
 'galaksi-malam':{partikel:'bintang-galaksi',mode:'tempat',jumlah:18,percik:10,sudut:'☾'},
 'retro-groovy':{partikel:'konfeti-groovy',mode:'jatuh',jumlah:14,percik:8,sudut:'☮'},
 'dieng-kawah':{partikel:'kabut-dieng',mode:'geser',jumlah:12,percik:0,sudut:'≋'},
 'ijen-api-biru':{partikel:'api-biru-kecil',mode:'naik',jumlah:16,percik:8,sudut:'♨'},
 'komodo-labuan-bajo':{partikel:'debu-savana-komodo',mode:'geser',jumlah:12,percik:4,sudut:'☀'},
 'wakatobi-karang':{partikel:'buih-karang',mode:'naik',jumlah:15,percik:6,sudut:'❋'},
 'derawan-penyu':{partikel:'pasir-derawan',mode:'geser',jumlah:12,percik:0,sudut:'⬢'},
 'danau-toba':{partikel:'percik-toba',mode:'naik',jumlah:13,percik:6,sudut:'◎'},
 'pekalongan-batik':{partikel:'kelopak-buketan',mode:'jatuh',jumlah:14,percik:6,sudut:'✾'},
 'kudus-menara':{partikel:'debu-bata-kudus',mode:'jatuh',jumlah:12,percik:4,sudut:'☪'},
 'timor-tenun':{partikel:'serat-lopo',mode:'jatuh',jumlah:12,percik:0,sudut:'◆'},
 'art-deco-emas':{partikel:'kilau-deco-zamrud',mode:'tempat',jumlah:16,percik:10,sudut:'✧'},
 'kawah-putih-ciwidey':{partikel:'kabut-ciwidey',mode:'geser',jumlah:12,percik:0,sudut:'≋'},
 'pantai-pink-lombok':{partikel:'butir-pink',mode:'geser',jumlah:13,percik:0,sudut:'~'},
 'hutan-pinus-mangunan':{partikel:'jarum-pinus',mode:'jatuh',jumlah:13,percik:0,sudut:'♧'},
 'sawah-terasering-tegalalang':{partikel:'daun-padi',mode:'jatuh',jumlah:12,percik:0,sudut:'❧'},
 'danau-kelimutu':{partikel:'uap-kelimutu',mode:'naik',jumlah:13,percik:0,sudut:'◎'},
 'pantai-klayar':{partikel:'percik-klayar',mode:'naik',jumlah:14,percik:6,sudut:'≈'},
 'candi-prambanan':{partikel:'debu-andesit',mode:'tempat',jumlah:14,percik:6,sudut:'✦'},
 'air-terjun-tumpak-sewu':{partikel:'embun-sewu',mode:'jatuh',jumlah:15,percik:0,sudut:'♒'},
 'pasar-terapung-lok-baintan':{partikel:'kilau-martapura',mode:'tempat',jumlah:15,percik:6,sudut:'☀'},
 'aurora-borealis':{partikel:'cahaya-aurora',mode:'geser',jumlah:14,percik:8,sudut:'✧'}};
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
 'klasik-nala':'<path d="M50 12 84 50 50 88 16 50Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M50 30 68 50 50 70 32 50Z"/><circle cx="50" cy="50" r="4" fill="#f4f6fa"/>',
 'betawi-ondel':'<circle cx="50" cy="38" r="24" fill="#f3d9b0"/><path d="M26 38c6-18 14-26 24-26s18 8 24 26c-8-6-16-9-24-9s-16 3-24 9Z" fill="#1e6b4f"/><path d="M24 96V74c0-12 12-18 26-18s26 6 26 18v22Z" fill="#7a1f1f"/><circle cx="41" cy="36" r="3.4" fill="#2b1a10"/><circle cx="59" cy="36" r="3.4" fill="#2b1a10"/>',
 'bugis-makassar':'<path d="M8 74c22 12 62 12 84 0l-8 14H16Z"/><path d="M50 74V14" stroke="currentColor" stroke-width="4"/><path d="M50 18c17 4 29 17 33 36-13-3-24-10-33-21Z"/><path d="M50 28c-13 5-22 15-25 29 9-3 18-9 25-17Z" fill="#f3e2c2"/>',
 'dayak-enggang':'<path d="M50 6c20 18 28 40 25 67-2 13-11 21-25 23-14-2-23-10-25-23C22 46 30 24 50 6Z"/><circle cx="50" cy="50" r="14" fill="#f3e2c2"/><path d="M50 36c6 8 6 20 0 28-6-8-6-20 0-28Z" fill="#1e6b4f"/>',
 'papua-cenderawasih':'<path d="M50 94V52" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><ellipse cx="50" cy="42" rx="17" ry="21"/><path d="M36 34C24 20 12 14 4 15c4 11 14 20 27 25M64 34c12-14 24-20 32-19-4 11-14 20-27 25"/><path d="M40 60c-7 15-16 26-27 34M60 60c7 15 16 26 27 34" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round"/>',
 'tionghoa-peranakan':'<ellipse cx="50" cy="48" rx="34" ry="36"/><path d="M50 12v72M28 22c8 16 8 36 0 52M72 22c-8 16-8 36 0 52M18 34h64M18 62h64" stroke="#f7d98b" stroke-width="3" fill="none"/><text x="50" y="60" font-size="30" text-anchor="middle" fill="#f7d98b" font-family="serif" font-weight="bold">囍</text><path d="M38 84h24M44 84v14M56 84v14" stroke="currentColor" stroke-width="4"/>',
 'arab-melayu':'<path d="M50 16c4 14 24 19 24 42v18H26V58c0-23 20-28 24-42Z"/><path d="M50 4a8 8 0 1 0 5 13A10 10 0 1 1 50 4Z" fill="#e8cf8f"/><path d="M16 76h68M22 76v20M78 76v20M16 96h68" stroke="currentColor" stroke-width="4" fill="none"/>',
 'korea-pastel':'<circle cx="50" cy="40" r="28" fill="#fdf3f6"/><path d="M22 40a28 28 0 0 1 56 0 14 14 0 0 1-28 0 14 14 0 0 0-28 0Z" fill="#d96a7e"/><path d="M78 40a28 28 0 0 1-56 0 14 14 0 0 1 28 0 14 14 0 0 0 28 0Z" fill="#5b7fa6"/><path d="M50 68v8M40 76h20M36 84v14M46 84v18M56 84v18M64 84v14" stroke="#d96a7e" stroke-width="4" stroke-linecap="round"/>',
 'jepang-sakura':'<path d="M6 26c30-8 58-8 88 0M20 42h60M30 26v68M70 26v68" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round"/><g fill="#f2a9bc"><circle cx="24" cy="14" r="7"/><circle cx="80" cy="10" r="6"/><circle cx="50" cy="62" r="5"/></g>',
 'eropa-klasik':'<path d="M50 6c8 12 8 26 0 38-8-12-8-26 0-38Z"/><path d="M50 44c-14-3-24-13-27-27 13 1 23 10 27 23M50 44c14-3 24-13 27-27-13 1-23 10-27 23"/><rect x="32" y="50" width="36" height="8" rx="3"/><path d="M28 70h44M36 70v24M64 70v24M22 94h56" stroke="currentColor" stroke-width="4" fill="none"/>',
 'minimalis-cokelat':'<path d="M26 96V52a24 24 0 0 1 48 0v44" fill="none" stroke="currentColor" stroke-width="3"/><path d="M50 96V58" stroke="currentColor" stroke-width="3"/><ellipse cx="50" cy="44" rx="8" ry="18" fill="#d9c39a"/><circle cx="50" cy="16" r="4"/>',
 'wayang-kulit':'<path d="M50 4c17 15 24 34 22 56-1 14-8 24-22 29-14-5-21-15-22-29C26 38 33 19 50 4Z"/><circle cx="50" cy="48" r="9" fill="#f3d98b"/><path d="M18 96h64" stroke="currentColor" stroke-width="4"/>',
 'batak-ulos':'<path d="M10 28h80M10 46h80M10 64h80" stroke="currentColor" stroke-width="5"/><path d="M24 28l13 18-13 18M50 28l13 18-13 18M76 28l13 18-13 18" stroke="#e8b64c" stroke-width="4" fill="none"/><path d="M50 4l10 16H40Z"/><path d="M20 84c20 10 40 10 60 0" stroke="currentColor" stroke-width="4" fill="none"/>',
 'aceh-rencong':'<path d="M26 88C32 56 48 28 82 8c-4 36-23 66-48 86Z"/><path d="M26 88l-8 11" stroke="currentColor" stroke-width="5"/><path d="M12 56c12-4 22-3 31 2M10 74c13-5 24-4 34 2" stroke="#e8cf8f" stroke-width="4" fill="none"/>',
 'sasak-lombok':'<path d="M50 10l36 52H14Z"/><path d="M50 32l20 30H30Z" fill="#bfe6ee"/><path d="M8 78h84M8 92c14-8 28-8 42 0s28 8 42 0" stroke="currentColor" stroke-width="4" fill="none"/>',
 'toraja-tongkonan':'<path d="M50 4c14 24 23 43 28 66H22c5-23 14-42 28-66Z"/><path d="M50 28c8 14 13 26 16 40H34c3-14 8-26 16-40Z" fill="#f3e2c2"/><path d="M34 70v24M66 70v24M28 94h44" stroke="currentColor" stroke-width="4"/>',
 'madura-kerapan':'<path d="M8 70c17-19 36-27 56-27 12 0 22 4 29 13" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M14 88c15-15 31-21 48-21 10 0 19 3 25 10" stroke="#e8b64c" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="80" cy="34" r="10"/><path d="M80 24V8M71 29L59 19M89 29l12-10" stroke="currentColor" stroke-width="4"/>',
 'palembang-songket':'<path d="M50 6l23 28-23 28L27 34Z"/><path d="M50 22l10 12-10 12-10-12Z" fill="#f3d98b"/><path d="M12 76h76M12 90l13-10 13 10 13-10 13 10 13-10 13 10" stroke="currentColor" stroke-width="4" fill="none"/>',
 'vintage-sage':'<path d="M50 96V48" stroke="currentColor" stroke-width="4"/><path d="M50 70C36 66 27 55 23 40c15 3 24 13 27 30ZM50 58c14-4 23-15 27-30-15 3-24 13-27 30Z"/><circle cx="50" cy="30" r="13"/><circle cx="50" cy="30" r="6" fill="#fffdf6"/>',
 'minimalist-luxury':'<path d="M28 96V50a22 22 0 0 1 44 0v46" fill="none" stroke="currentColor" stroke-width="3"/><path d="M39 96V56a11 11 0 0 1 22 0v40" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="50" cy="34" r="3"/><path d="M16 96h68" stroke="currentColor" stroke-width="3"/>',
 'floral-navy':'<circle cx="50" cy="44" r="11"/><path d="M50 16c8 7 8 15 0 23-8-8-8-16 0-23ZM50 72c-8-7-8-15 0-23 8 8 8 16 0 23ZM22 44c7-8 15-8 23 0-8 8-16 8-23 0ZM78 44c-7 8-15 8-23 0 8-8 16-8 23 0Z"/><path d="M50 84v14M50 90c-10-1-17-7-20-16M50 94c10-1 17-7 20-16" stroke="currentColor" stroke-width="4" fill="none"/>',
 'tropis-pantai':'<path d="M52 92c-2-28 1-50 11-69" stroke="#8a5a2b" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M63 23C47 7 27 2 8 7M63 23c-4-21-18-33-35-38M63 23c11-17 28-25 45-24M63 23c17-9 33-9 46-2" stroke="currentColor" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M6 94c12-8 24-8 36 0s24 8 36 0" stroke="#2e9db8" stroke-width="6" fill="none" stroke-linecap="round"/>',
 'banjar-sasirangan':'<path d="M50 4 78 46H22Z"/><path d="M50 22 66 46H34Z" fill="#f3e2ae"/><path d="M30 46v28M70 46v28M26 74h48" stroke="currentColor" stroke-width="5"/><path d="M8 90c14-9 28-9 42 0s28 9 42 0" stroke="#c9971f" stroke-width="5" fill="none" stroke-linecap="round"/>',
 'banten-baduy':'<path d="M24 40 50 20l26 20"/><path d="M32 40v24M68 40v24M32 64h36" stroke="currentColor" stroke-width="5"/><path d="M8 86c14-12 28-17 42-17s28 5 42 17" stroke="#8a7a5a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M20 86V74M50 69v-6M80 86V74" stroke="#8a7a5a" stroke-width="4"/>',
 'cirebon-mega-mendung':'<path d="M18 72c-8-12 2-26 14-24-2-12 10-21 21-16 9-8 24-3 26 7 11 1 17 13 10 22-6 8-17 7-23 2-8 6-21 5-27-2-7 5-16 3-21-6Z"/><path d="M34 72c5-7 14-9 21-4 6-5 16-4 21 2" stroke="#e8f2fc" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M14 90h72" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
 'manado-bunaken':'<path d="M50 10l30 40H20Z"/><path d="M50 10l10 16H40Z" fill="#e6f7f2"/><path d="M6 70c13-9 26-9 39 0s26 9 39 0 12-6 14-4M6 88c13-9 26-9 39 0s26 9 39 0 12-6 14-4" stroke="#2e9db8" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="80" cy="20" r="6" fill="#d96a4a"/>',
 'ambon-pala':'<path d="M50 94V56" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M50 68C36 64 27 54 24 40c14 3 23 12 26 28ZM50 58c14-4 23-14 26-28-14 3-23 12-26 28Z"/><circle cx="50" cy="34" r="15"/><path d="M50 19c7 8 7 22 0 30-7-8-7-22 0-30Z" fill="#b03a2e"/><circle cx="50" cy="34" r="4" fill="#f7ecd2"/>',
 'ntt-tenun':'<path d="M10 24h80M10 44h80M10 64h80" stroke="currentColor" stroke-width="5"/><path d="M26 24l12 20-12 20M50 24l12 20-12 20M74 24l12 20-12 20" stroke="#e8a13c" stroke-width="4" fill="none"/><path d="M50 4l9 14H41Z"/><path d="M18 84c22 9 42 9 64 0" stroke="currentColor" stroke-width="4" fill="none"/>',
 'kalimantan-melayu':'<path d="M43 94V38M57 94V38" stroke="currentColor" stroke-width="5"/><path d="M36 38h28M40 27h20" stroke="currentColor" stroke-width="5"/><circle cx="50" cy="15" r="10" fill="none" stroke="#c9971f" stroke-width="4"/><path d="M50 5v20M40 15h20" stroke="#c9971f" stroke-width="3"/><path d="M6 96c13-8 26-8 39 0s26 8 39 0" stroke="#2e9db8" stroke-width="5" fill="none" stroke-linecap="round"/>',
 'sunda-klasik':'<path d="M16 28h68" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M28 28v46M42 28v56M56 28v46M70 28v56" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><path d="M21 74h14M35 84h14M49 74h14M63 84h14" stroke="#a87c4f" stroke-width="5" stroke-linecap="round"/>',
 'maroon-gold-luxury':'<path d="M26 54l-7-26 17 12L50 14l14 26 17-12-7 26Z"/><path d="M26 66h48" stroke="currentColor" stroke-width="5"/><circle cx="50" cy="44" r="5" fill="#7a1f2e"/><path d="M22 84c18 9 38 9 56 0M18 72c4 12 11 21 21 26M82 72c-4 12-11 21-21 26" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round"/>',
 'sage-botanical':'<path d="M50 96V26" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cx="36" cy="38" r="11"/><circle cx="64" cy="38" r="11"/><circle cx="33" cy="62" r="9"/><circle cx="67" cy="62" r="9"/><circle cx="50" cy="18" r="10"/><path d="M36 38l14 9M64 38L50 47M33 62l17 5M67 62l-17 5" stroke="currentColor" stroke-width="3"/>',
 'lampung-tapis':'<path d="M12 72 20 30l13 24L46 18l4 28 4-28 13 36 13-24 8 42Z"/><path d="M12 86h76M20 96h60" stroke="currentColor" stroke-width="5"/><circle cx="50" cy="62" r="6" fill="#ffe9bd"/>',
 'jambi-songket':'<path d="M36 94V50l14-30 14 30v44"/><path d="M28 94h44M43 94V70h14v24" stroke="currentColor" stroke-width="5" fill="none"/><path d="M6 98c13-7 26-7 39 0s26 7 39 0" stroke="#a85a2e" stroke-width="5" fill="none" stroke-linecap="round"/>',
 'riau-melayu':'<path d="M50 8c4 12 19 16 19 33v12H31V41c0-17 15-21 19-33Z"/><path d="M22 53h56M28 53v28M72 53v28M22 81h56M41 81V66h18v15" stroke="currentColor" stroke-width="5" fill="none"/><circle cx="50" cy="34" r="5" fill="#ffeeb8"/>',
 'bengkulu-raflesia':'<circle cx="50" cy="50" r="15"/><path d="M50 12c9 10 9 22 0 32-9-10-9-22 0-32ZM50 88c-9-10-9-22 0-32 9 10 9 22 0 32ZM12 50c10-9 22-9 32 0-10 9-22 9-32 0ZM88 50c-10 9-22 9-32 0 10-9 22-9 32 0Z"/><circle cx="50" cy="50" r="6" fill="#ffe6d2"/>',
 'gorontalo-karawo':'<path d="M50 6l30 30-30 30L20 36Z"/><path d="M50 22l14 14-14 14-14-14Z" fill="#f7e3ff"/><path d="M20 78c10 9 20 13 30 13s20-4 30-13M50 66v26" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round"/>',
 'sulteng-kaili':'<path d="M35 94V38c0-14 7-23 15-23s15 9 15 23v56"/><circle cx="43" cy="42" r="3.5" fill="#f7ecd7"/><circle cx="57" cy="42" r="3.5" fill="#f7ecd7"/><path d="M42 64h16M22 94h56" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>',
 'maluku-utara':'<path d="M50 14l34 50H16Z"/><path d="M50 14l10 17H40Z" fill="#e6f7f2"/><path d="M6 80c13-8 26-8 39 0s26 8 39 0" stroke="#2e9db8" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="82" cy="18" r="5" fill="#a86a2e"/>',
 'papua-barat':'<path d="M16 84c0-26 9-45 23-56 7 16 7 35 0 56Z"/><path d="M58 84c0-21 7-37 18-46 6 12 6 28 0 46Z"/><path d="M4 90c13-7 26-7 39 0s26 7 39 0" stroke="#2e9db8" stroke-width="5" fill="none" stroke-linecap="round"/>',
 'terracotta-boho':'<path d="M26 94V50a24 24 0 0 1 48 0v44" fill="none" stroke="currentColor" stroke-width="5"/><path d="M37 94V56a13 13 0 0 1 26 0v38" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="50" cy="34" r="8" fill="#c47a4a"/><path d="M12 94h76" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>',
 'dusty-blue':'<circle cx="50" cy="44" r="13"/><path d="M50 16c8 7 8 15 0 23-8-8-8-16 0-23ZM50 72c-8-7-8-15 0-23 8 8 8 16 0 23ZM22 44c7-8 15-8 23 0-8 8-16 8-23 0ZM78 44c-7 8-15 8-23 0 8-8 16-8 23 0Z"/><path d="M50 84v12" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
 'nias-omo-sebua':'<path d="M50 6 92 54H8Z"/><path d="M50 24 74 54H26Z" fill="#f7e3c2"/><path d="M28 54v28M72 54v28M22 82h56M42 82V66h16v16" stroke="currentColor" stroke-width="5" fill="none"/><path d="M14 94h72" stroke="#b03a22" stroke-width="5" stroke-linecap="round"/>',
 'sumba-pasola':'<circle cx="72" cy="28" r="14"/><path d="M72 4v8M50 12l6 6M94 12l-6 6" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M6 78c18-20 40-29 64-27M6 94c16-15 36-22 58-20" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M8 94h84" stroke="#7a2e14" stroke-width="4"/>',
 'flores-manggarai':'<path d="M50 4 86 86H14Z"/><path d="M50 28 68 86H32Z" fill="#eef5dc"/><path d="M42 86h16M8 94c14-7 28-7 42 0s28 7 42 0" stroke="currentColor" stroke-width="5" fill="none" stroke-linecap="round"/>',
 'mandar-sulawesi-barat':'<path d="M8 72c22 12 62 12 84 0l-8 14H16Z"/><path d="M50 72V10" stroke="currentColor" stroke-width="4"/><path d="M50 14c18 5 30 19 34 38-14-3-26-11-34-22Z"/><path d="M50 26c-14 5-23 16-26 30 9-3 18-9 26-18Z" fill="#e6f7f0"/><path d="M6 94c13-8 26-8 39 0s26 8 39 0" stroke="#0f5a52" stroke-width="5" fill="none" stroke-linecap="round"/>',
 'tolaki-sulawesi-tenggara':'<circle cx="50" cy="48" r="32" fill="none" stroke="currentColor" stroke-width="6"/><circle cx="50" cy="48" r="21" fill="none" stroke="#c9971f" stroke-width="5"/><circle cx="50" cy="48" r="10"/><path d="M50 16v64M18 48h64" stroke="currentColor" stroke-width="3" opacity=".55"/><path d="M22 94h56" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>',
 'kei-maluku-tenggara':'<circle cx="72" cy="26" r="14" fill="#e07a5f"/><path d="M6 58c15-9 29-9 44 0s29 9 44 0" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M6 78c15-9 29-9 44 0s29 9 44 0" stroke="#0f6b63" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M16 94h68" stroke="#e8d9b0" stroke-width="6" stroke-linecap="round"/>',
 'bangka-belitung':'<path d="M14 84c-5-24 8-44 28-48 19-4 36 9 40 28 3 13-4 22-13 28Z"/><path d="M62 84c2-15 13-24 26-22 9 2 13 11 9 22Z" fill="#9db4bd"/><path d="M4 94c15-7 30-7 45 0s30 7 47 0" stroke="#2e9db8" stroke-width="5" fill="none" stroke-linecap="round"/>',
 'lavender-dream':'<path d="M50 96V48" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="30" r="10"/><circle cx="37" cy="42" r="8"/><circle cx="63" cy="42" r="8"/><circle cx="41" cy="20" r="7"/><circle cx="59" cy="20" r="7"/><path d="M50 76c-13-2-22-9-26-20 11 1 20 7 26 16M50 84c13-2 22-9 26-20-11 1-20 7-26 16" fill="#a58bc4"/>',
 'emerald-garden':'<path d="M50 96V40" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M50 64C34 58 24 46 20 28c16 4 26 14 30 32ZM50 52c16-6 26-18 30-36-16 4-26 14-30 32Z"/><circle cx="50" cy="26" r="8" fill="#b9975b"/>',
 'peach-sunset':'<circle cx="50" cy="48" r="20" fill="#e89a6b"/><path d="M50 12v10M18 24l7 8M82 24l-7 8M10 48h10M80 48h10" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M6 80c15-8 29-8 44 0s29 8 44 0" stroke="#a8542e" stroke-width="6" fill="none" stroke-linecap="round"/>',
 'dieng-kawah':'<ellipse cx="50" cy="72" rx="40" ry="15"/><ellipse cx="50" cy="72" rx="23" ry="8" fill="#c9b458"/><path d="M34 56c-6-9 4-13-2-23M52 52c-6-9 4-13-2-23M70 56c-6-9 4-13-2-23" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round"/>',
 'ijen-api-biru':'<path d="M50 6c11 18 22 29 22 47a22 22 0 1 1-44 0c0-18 11-29 22-47Z"/><path d="M50 40c5 9 11 14 11 23a11 11 0 1 1-22 0c0-9 6-14 11-23Z" fill="#bfefff"/><path d="M8 92c14-7 28-7 42 0s28 7 42 0" stroke="#e8d44d" stroke-width="5" fill="none" stroke-linecap="round"/>',
 'komodo-labuan-bajo':'<circle cx="72" cy="24" r="13"/><path d="M72 2v8M50 9l6 6M94 9l-6 6" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M4 82c16-24 38-37 62-37 12 0 22 4 30 12M4 96c15-16 34-24 54-24 10 0 19 3 26 9" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round"/>',
 'wakatobi-karang':'<path d="M50 96V50M50 68c-14-3-23-12-26-27M50 60c14-3 23-12 26-27M34 50c-7-8-9-18-6-29M66 50c7-8 9-18 6-29" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="28" cy="16" r="5"/><circle cx="72" cy="16" r="5"/><circle cx="50" cy="38" r="6" fill="#e07a5f"/>',
 'derawan-penyu':'<ellipse cx="50" cy="54" rx="26" ry="33"/><path d="M50 30l14 12v24L50 78 36 66V42Z" fill="#d8efe0"/><circle cx="50" cy="14" r="7"/><path d="M28 36C16 29 7 29 2 36c7 7 16 9 24 5M72 36c12-7 21-7 26 0-7 7-16 9-24 5" stroke="currentColor" stroke-width="5" fill="none" stroke-linecap="round"/>',
 'danau-toba':'<path d="M8 54 50 18l42 36"/><path d="M19 54v28h62V54" stroke="currentColor" stroke-width="5" fill="none"/><circle cx="50" cy="45" r="8" fill="#a83226"/><path d="M38 82V66h24v16" stroke="currentColor" stroke-width="5" fill="none"/><path d="M4 92c13-7 26-7 39 0s26 7 39 0" stroke="#14506e" stroke-width="5" fill="none" stroke-linecap="round"/>',
 'pekalongan-batik':'<circle cx="50" cy="44" r="11"/><path d="M50 16c9 8 9 19 0 28-9-9-9-20 0-28ZM50 72c-9-8-9-19 0-28 9 9 9 20 0 28ZM22 44c8-9 19-9 28 0-9 9-20 9-28 0ZM78 44c-8 9-19 9-28 0 9-9 20-9 28 0Z"/><path d="M32 84c-11 2-18-3-22-13 9-1 16 3 20 11M68 84c11 2 18-3 22-13-9-1-16 3-20 11" fill="#1a7d8c"/>',
 'kudus-menara':'<path d="M50 4l12 17H38Z"/><path d="M40 21h20v14H40ZM36 35h28v16H36ZM32 51h36v18H32ZM28 69h44v27H28Z"/><path d="M43 96V82a7 7 0 0 1 14 0v14" fill="#faf1e6"/>',
 'timor-tenun':'<path d="M50 6 92 50H8Z"/><path d="M50 24 74 50H26Z" fill="#f0dcb4"/><path d="M28 50v30M50 50v30M72 50v30" stroke="currentColor" stroke-width="5"/><path d="M16 80h68M16 92l12-8 12 8 12-8 12 8 12-8 12 8" stroke="#b03a22" stroke-width="4" fill="none"/>',
 'art-deco-emas':'<g stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M50 84V40M50 84 30 48M50 84l20-36M50 84 16 62M50 84l34-22"/></g><path d="M50 12l13 16-13 16-13-16Z" fill="#1a7d5c"/><path d="M24 92h52" stroke="currentColor" stroke-width="4"/>',
 'kawah-putih-ciwidey':'<ellipse cx="50" cy="74" rx="42" ry="14"/><ellipse cx="50" cy="74" rx="25" ry="8" fill="#bfe8d8"/><path d="M28 62V24M28 38 17 27M28 33l11-11M72 62V18M72 34 61 23M72 29l11-11M50 64V38M50 49l-9-9M50 45l9-9" stroke="currentColor" stroke-width="4" fill="none" stroke-linecap="round"/>',
 'pantai-pink-lombok':'<circle cx="50" cy="38" r="18" fill="#f6c9d4"/><path d="M50 8v9M22 18l6 7M78 18l-6 7M12 42h11M77 42h11" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M4 76c14-9 27-9 41 0s27 9 41 0 10-5 12-4M4 90c14-9 27-9 41 0s27 9 41 0 10-5 12-4" stroke="#1a8a9c" stroke-width="5" fill="none" stroke-linecap="round"/>',
 'hutan-pinus-mangunan':'<path d="M26 96V40M26 40 13 60M26 40l13 20M26 26l-8 14h16Z" stroke="currentColor" stroke-width="5" fill="none" stroke-linejoin="round"/><path d="M54 96V30M54 30 39 54M54 30l15 24M54 16l-9 14h18Z" fill="#3d6030"/><path d="M80 96V44M80 44 69 62M80 44l11 18M80 32l-7 12h14Z" stroke="#b07a3a" stroke-width="5" fill="none" stroke-linejoin="round"/><path d="M6 96h88" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>',
 'sawah-terasering-tegalalang':'<path d="M4 92h92M12 76h76M20 60h60M28 44h44" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><path d="M12 76v16M88 76v16M20 60v16M80 60v16M28 44v16M72 44v16" stroke="#c9a227" stroke-width="4"/><circle cx="80" cy="18" r="8" fill="#e8c84a"/>',
 'danau-kelimutu':'<ellipse cx="30" cy="68" rx="23" ry="12" fill="#2e9db8"/><ellipse cx="70" cy="68" rx="23" ry="12" fill="#b03a2a"/><ellipse cx="50" cy="42" rx="21" ry="11" fill="#5a3a26"/><path d="M10 92h80" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>',
 'pantai-klayar':'<path d="M14 90 25 44l16-19 12 14 11-9 14 17 11 43Z" fill="#7a8a92"/><path d="M25 44h54" stroke="#14506e" stroke-width="4"/><path d="M2 96c13-7 25-7 38 0s25 7 38 0 16-5 20-3" stroke="#1a8ab8" stroke-width="5" fill="none" stroke-linecap="round"/>',
 'candi-prambanan':'<path d="M50 2l9 19H41Z"/><path d="M43 21h14v12H43ZM39 33h22v14H39ZM35 47h30v16H35ZM31 63h38v33H31Z" fill="#8a6a4e"/><path d="M44 96V80a6 6 0 0 1 12 0v16" fill="#f7f0e6"/><circle cx="82" cy="18" r="8" fill="#e89a4a"/>',
 'air-terjun-tumpak-sewu':'<path d="M10 16h80" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><path d="M18 16v58M30 16v70M42 16v56M54 16v72M66 16v58M78 16v68" stroke="#2e9db8" stroke-width="5" stroke-linecap="round"/><path d="M6 92c13-8 26-8 39 0s26 8 39 0 12-5 14-3" stroke="#0f6b4f" stroke-width="5" fill="none" stroke-linecap="round"/>',
 'pasar-terapung-lok-baintan':'<path d="M10 70c22 12 58 12 80 0l-10 17H20Z" fill="#8a5a26"/><path d="M28 70l12-22h20l12 22" stroke="currentColor" stroke-width="5" fill="none" stroke-linejoin="round"/><circle cx="50" cy="34" r="7" fill="#e8a812"/><path d="M4 94c13-7 26-7 39 0s26 7 39 0 12-5 14-3" stroke="#1a7d6b" stroke-width="5" fill="none" stroke-linecap="round"/>',
 'aurora-borealis':'<path d="M4 26c20-15 40-18 60-11s33 20 34 20c-20 7-40 5-58-3S14 19 4 26Z" fill="#3ddc97" opacity=".85"/><path d="M10 48c18-12 36-15 54-9s29 17 30 17c-18 6-36 4-52-3S19 42 10 48Z" fill="#b88ae8" opacity=".8"/><path d="M6 94 28 66l16 15 14-21 18 19 12-10 8 25Z" fill="#d8ecf4"/>'
};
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

/* ===== ISI KHAS TIAP TEMA =====
   Bukan cuma kulit: sapaan pembuka, judul tiap bagian, cerita,
   keterangan galeri, dresscode, dan penutup ditulis beda per tema
   mengikuti karakter adat/suasana tema itu. */
const ISI_TEMA={
'jawa-keraton':{buka:'Sugeng rawuh. Dengan tata krama dan doa para sesepuh, kami mengundang Panjenengan menyaksikan janji suci kami.',ayat:'Pituduh Suci',profil:'Sugeng Rawuh',hitung:'Ngetang Dinten',acara:'Tata Cara Adicara',rsvp:'Atur Pambagya',protokol:'Tata Krama Tamu',ceritaJ:'Laku Katresnan',galeriJ:'Potret ing Pendapa',galeriK:'Kenangan ingkang kebak katresnan, kados ukiran ing pendapa keraton.',dress:'Dresscode tamu: batik / kebaya & beskap, nuansa sogan-emas',amplop:'Tanda katresnan saking Panjenengan sanget kami ajeni, nanging rawuh lan donga tetep ingkang utami:',tutup:'Terima kasih atas kehadiran dan doanya dari laguna Raja Ampat. Semoga berkah untuk kita semua.',cerita:[['Pepanggihan Sepisan','Bertemu di acara bakti sosial, sopan santun dan tutur katanya yang halus membuat hati ini luluh.'],['Saling Nglenggahi','Dua tahun saling menjaga rasa, dikenalkan pada keluarga dengan cara yang baik dan penuh hormat.'],['Nglamar','Dengan ubarampe dan doa sesepuh, niat baik disampaikan. Air mata haru jadi saksi diterimanya lamaran.'],['Nuju Palakrama','Kini kami melangkah ke pelaminan. Nyuwun pangestu, mugi dados kulawarga ingkang ayem tentrem.']]},
'sunda-priangan':{buka:'Wilujeng sumping. Sejuknya Priangan mengiringi undangan kami untuk Bapak/Ibu/Saudara/i tercinta.',ayat:'Ayat Suci',profil:'Wilujeng Sumping',hitung:'Ngitung Poe Bahagia',acara:'Runtuyan Acara',rsvp:'Kintun Ucapan',protokol:'Tata Titi Tamu',ceritaJ:'Carita Asih',galeriJ:'Potret di Kebon Teh',galeriK:'Momen manis di antara hijaunya daun teh dan sejuknya udara Priangan.',dress:'Dresscode tamu: busana sopan nuansa hijau daun & krem',amplop:'Kanyaah ti Bapak/Ibu mangrupi kado pangsaena. Upami kersa masihan tanda asih:',tutup:'Hatur nuhun kana kasumpingan sareng doana. Mugia urang sadaya dipaparin kabagjaan.',cerita:[['Patepang Kahiji','Bertemu pertama kali, senyumnya sehangat teh manis di pagi Priangan.'],['Mimiti Deukeut','Saling berkabar, saling menjaga, sampai keluarga pun ikut mendoakan.'],['Ngalamar','Lamaran disampaikan dengan lembut di hadapan keluarga besar, diterima dengan haru.'],['Nuju Ka Halal','Ayeuna urang ngalengkah ka jenjang pernikahan. Nyuhunkeun piduana.']]},
'minang-gonjong':{buka:'Selamat datang di ranah Minang. Dengan adat basandi syarak, kami undang Bapak/Ibu menyaksikan hari bahagia kami.',ayat:'Ayat Suci',profil:'Salam dari Ranah Minang',hitung:'Mananti Hari Baralek',acara:'Rangkaian Baralek',rsvp:'Kirim Ucapan',protokol:'Adat & Etika Tamu',ceritaJ:'Kisah di Bawah Gonjong',galeriJ:'Potret Songket Emas',galeriK:'Momen meriah semeriah bunyi talempong dan kilau songket emas.',dress:'Dresscode tamu: busana sopan nuansa marun, hitam & emas',amplop:'Doa restu Bapak/Ibu adalah pusaka terindah. Bila berkenan memberi tanda kasih:',tutup:'Tarimo kasih banyak ateh kahadiran jo doa restunyo. Semoga kito basuo di hari baralek.',cerita:[['Basuo Partamo','Pertama bertemu, tutur katanya santun, sikapnya teguh seperti gonjong yang menjulang.'],['Makin Dakek','Jarak dan waktu diuji, tapi niat baik selalu menemukan jalan pulang.'],['Maminang','Pinangan disampaikan menurut adat, diterima keluarga dengan penuh sukacita.'],['Manuju Baralek','Kini hari baralek semakin dekat. Mohon doa agar rumah tangga kami kokoh dan berkah.']]},
'bali-pura':{buka:'Om Swastiastu. Di bawah senja Bali yang hangat, kami mengundang Bapak/Ibu merayakan cinta kami.',ayat:'Ayat Suci',profil:'Om Swastiastu',hitung:'Menanti Senja Bahagia',acara:'Rangkaian Upacara',rsvp:'Kirim Doa & Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah di Pulau Dewata',galeriJ:'Potret Senja Bali',galeriK:'Kenangan seindah matahari terbenam di balik gerbang pura.',dress:'Dresscode tamu: busana sopan nuansa terakota, pasir & hijau tropis',amplop:'Kehadiran dan doa Bapak/Ibu adalah persembahan terindah. Bila berkenan:',tutup:'Matur suksma atas kehadiran dan doa restunya. Semoga kebahagiaan menyertai kita semua.',cerita:[['Pertemuan Pertama','Bertemu dalam kegiatan sosial, ketenangannya seperti pagi di Ubud.'],['Semakin Dekat','Saling mengenal keluarga, saling menjaga rasa dengan penuh hormat.'],['Lamaran','Niat baik disampaikan di hadapan keluarga, diterima dengan haru dan doa.'],['Menuju Hari Suci','Kini kami melangkah ke pernikahan. Mohon doa restu Bapak/Ibu/Saudara/i.']]},
'elegan-noir':{buka:'Selamat malam. Di bawah cahaya emas ballroom, kami mengundang Anda merayakan malam paling istimewa kami.',ayat:'Ayat Suci',profil:'Dengan Segala Hormat',hitung:'Menuju Malam Istimewa',acara:'Rangkaian Acara',rsvp:'Konfirmasi & Ucapan',protokol:'Etiket Tamu',ceritaJ:'Kisah di Bawah Lampu Emas',galeriJ:'Galeri Noir',galeriK:'Potret elegan dalam hitam dan emas, seperti adegan film klasik.',dress:'Dresscode tamu: formal hitam / emas champagne',amplop:'Kehadiran Anda adalah kehormatan bagi kami. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih telah menjadi bagian dari malam istimewa kami.',cerita:[['Pertemuan Pertama','Bertemu tanpa sengaja, percakapan singkat yang tak terlupakan.'],['Semakin Dekat','Dari sapaan menjadi perhatian, dari perhatian menjadi keyakinan.'],['Lamaran','Sebuah cincin, sebuah pertanyaan, dan jawaban yang mengubah segalanya.'],['Menuju Pelaminan','Kini kami siap melangkah. Mohon doa restu Anda.']]},
'floral-peony':{buka:'Selamat datang di taman kami. Seperti peony yang mekar, cinta kami pun tumbuh dan kini siap dirayakan.',ayat:'Ayat Suci',profil:'Dengan Penuh Cinta',hitung:'Menanti Mekarnya Hari',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan Manis',protokol:'Etika Tamu',ceritaJ:'Kisah Sekuntum Peony',galeriJ:'Galeri Peony',galeriK:'Momen-momen manis yang mekar satu demi satu, seperti bunga di musim semi.',dress:'Dresscode tamu: pastel pink, sage & ivory',amplop:'Doa Anda adalah bunga terindah untuk kami. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih sudah ikut merayakan mekarnya hari bahagia kami.',cerita:[['Benih Pertemuan','Bertemu di acara bakti sosial, senyumnya membuat hari terasa cerah.'],['Tumbuh Bersama','Saling menyiram dengan perhatian, saling menjaga dengan doa.'],['Mekar Lamaran','Lamaran diterima keluarga dengan haru, seperti bunga yang akhirnya mekar.'],['Panen Bahagia','Kini kami memanen janji suci. Mohon doa restunya.']]},
'islami-zamrud':{buka:'Assalamu’alaikum warahmatullahi wabarakatuh. Dengan mengharap ridha Allah SWT, kami mengundang Bapak/Ibu menghadiri pernikahan kami.',ayat:'Ayat Suci Al-Qur’an',profil:'Assalamu’alaikum Wr. Wb.',hitung:'Menuju Hari Akad',acara:'Rangkaian Acara',rsvp:'Ucapan & Doa',protokol:'Adab Tamu',ceritaJ:'Perjalanan Menuju Halal',galeriJ:'Galeri Zamrud',galeriK:'Dokumentasi perjalanan kami yang dijaga dalam batas syariat.',dress:'Dresscode tamu: busana muslim sopan nuansa hijau zamrud & emas',amplop:'Jazakumullah khairan atas doa dan kehadirannya. Bila berkenan memberi tanda kasih:',tutup:'Semoga Allah membalas kebaikan Bapak/Ibu dengan keberkahan. Wassalamu’alaikum Wr. Wb.',cerita:[['Ta’aruf','Diperkenalkan melalui keluarga dengan cara yang baik dan terjaga.'],['Khitbah','Setelah istikharah, niat baik disampaikan dan diterima dengan penuh syukur.'],['Persiapan','Menyiapkan hari akad sambil terus memohon kemudahan dari Allah SWT.'],['Menuju Akad','Kini kami melangkah ke gerbang halal. Mohon doa agar sakinah, mawaddah, warahmah.']]},
'rustic-bohemian':{buka:'Halo, selamat datang! Rayakan cinta kami di bawah langit terbuka, dengan suasana hangat dan apa adanya.',ayat:'Ayat Suci',profil:'Halo, Keluarga & Sahabat',hitung:'Hitung Mundur Petualangan',acara:'Rangkaian Acara',rsvp:'Kabar & Ucapan',protokol:'Info Buat Tamu',ceritaJ:'Kisah di Jalan Pulang',galeriJ:'Galeri Senja Ladang',galeriK:'Foto-foto santai kami di alam terbuka, tanpa banyak gaya.',dress:'Dresscode tamu: earth tone, terakota & krem pasir',amplop:'Kehadiranmu sudah lebih dari cukup. Kalau mau memberi tanda kasih:',tutup:'Makasih sudah datang dan ikut merayakan. Sampai jumpa di hari H!',cerita:[['Bertemu di Jalan','Kenalan di acara komunitas, obrolannya nyambung soal alam dan kopi.'],['Jalan Bareng','Mulai sering jalan bareng, saling dukung mimpi masing-masing.'],['Lamaran Sederhana','Dilamar dengan cara sederhana tapi penuh makna, di depan keluarga.'],['Pulang Bersama','Sekarang kami pulang ke rumah yang sama. Mohon doanya ya!']]},
'minimalis-editorial':{buka:'Selamat datang. Sebuah perayaan sederhana, dirancang dengan tenang, untuk orang-orang terdekat kami.',ayat:'Ayat',profil:'Mempelai',hitung:'Tanggal',acara:'Acara',rsvp:'Konfirmasi',protokol:'Catatan',ceritaJ:'Catatan Kami',galeriJ:'Galeri',galeriK:'Enam bingkai. Satu cerita.',dress:'Dresscode: hitam, putih, atau netral',amplop:'Tanpa mengurangi rasa hormat, tanda kasih dapat disampaikan melalui:',tutup:'Terima kasih.',cerita:[['2021 — Bertemu','Satu acara. Satu percakapan. Berlanjut.'],['2023 — Dekat','Saling mengenal. Keluarga ikut mendoakan.'],['2025 — Lamaran','Niat baik disampaikan. Diterima.'],['2027 — Menikah','Kami melangkah. Mohon doa restu.']]},
'romantis-blush':{buka:'Selamat datang, sayang. Hari yang kami impikan akhirnya tiba, dan kami ingin Anda ada di dalamnya.',ayat:'Ayat Suci',profil:'Dengan Sepenuh Hati',hitung:'Menanti Hari Impian',acara:'Rangkaian Acara',rsvp:'Tulis Ucapan Cinta',protokol:'Etika Tamu',ceritaJ:'Dongeng Kami Berdua',galeriJ:'Galeri Blush',galeriK:'Potret-potret manis dalam warna blush dan rose gold.',dress:'Dresscode tamu: blush, rose gold & ivory',amplop:'Doa Anda adalah hadiah terindah. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih sudah menjadi bagian dari dongeng kami.',cerita:[['Awal Dongeng','Bertemu tanpa diduga, seperti adegan pertama film romantis.'],['Bab Berikutnya','Saling mengenal, saling jatuh cinta, saling menjaga.'],['Lamaran','Sebuah pertanyaan sederhana dengan jawaban seumur hidup: iya.'],['Selamanya','Kini dongeng kami memasuki bab selamanya. Mohon doa restu.']]},
'klasik-nala':{buka:'Dengan hormat, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri pernikahan putra-putri kami.',ayat:'Ayat Suci',profil:'Assalamu’alaikum Wr. Wb.',hitung:'Save The Date',acara:'Rangkaian Acara',rsvp:'Ucapan & Konfirmasi',protokol:'Protokol & Etika Tamu',ceritaJ:'Love Story',galeriJ:'Galeri Bahagia',galeriK:'Momen-momen kecil yang membawa kami sampai di hari ini.',dress:'Dresscode tamu: batik / busana sopan bernuansa biru malam & emas',amplop:'Doa restu Anda adalah karunia terindah. Bila berkenan memberi tanda kasih, kami sediakan:',tutup:'Atas kehadiran dan doa restu yang diberikan, kami mengucapkan terima kasih yang sebesar-besarnya.',cerita:[['Pertama Bertemu','Dipertemukan dalam acara bakti sosial kampus di Bojonegoro.'],['Mulai Dekat','Dua tahun saling menyapa, lalu memberanikan diri saling mengenal lebih dalam.'],['Lamaran','Di hadapan keluarga besar, niat baik disampaikan dan diterima dengan haru.'],['Menuju Halal','Kini kami melangkah ke jenjang pernikahan. Mohon doa restu.']]},
'betawi-ondel':{buka:'Selamat datang, ncang ncing nyak babe! Rayain hari bahagia kami ala Betawi yang meriah dan penuh warna.',ayat:'Ayat Suci',profil:'Salam Betawi',hitung:'Nunggu Hari Hajat',acara:'Rangkaian Hajat',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Anak Jakarta',galeriJ:'Galeri Ondel-Ondel',galeriK:'Potret meriah sewarna-warni ondel-ondel di pesta rakyat.',dress:'Dresscode tamu: batik Betawi / busana sopan warna cerah',amplop:'Doa ncang ncing aje udah cukup. Kalo mau ngasih tanda kasih:',tutup:'Makasih banyak udah dateng. Semoga berkah buat kita semua!',cerita:[['Ketemu Pertama','Kenalan di acara kampung, ngobrolnya seru kayak nonton lenong.'],['Makin Akrab','Sering ketemu keluarga, makin yakin satu sama lain.'],['Ngelamar','Datang bawa seserahan dan niat baik, diterima keluarga dengan gembira.'],['Hari Hajat','Akhirnya hari yang ditunggu tiba. Mohon doa restunya ya!']]},
'bugis-makassar':{buka:'Selamat datang. Seperti pinisi yang berlayar jauh, perjalanan kami akhirnya berlabuh di hari bahagia ini.',ayat:'Ayat Suci',profil:'Salam dari Tanah Bugis',hitung:'Menanti Labuhan',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Pelayaran Cinta Kami',galeriJ:'Galeri Layar Pinisi',galeriK:'Kenangan seindah layar pinisi terkembang di laut Sulawesi.',dress:'Dresscode tamu: busana sopan nuansa marun & emas',amplop:'Doa restu Bapak/Ibu adalah bekal pelayaran kami. Bila berkenan:',tutup:'Terima kasih atas kehadiran dan doanya. Semoga pelayaran rumah tangga kami selamat sampai tujuan.',cerita:[['Bertemu di Dermaga','Pertama bertemu, keteguhannya seperti nahkoda yang tahu arah.'],['Berlayar Bersama','Melewati ombak jarak dan waktu dengan saling percaya.'],['Melamar','Pinangan disampaikan dengan adat dan hormat, diterima keluarga.'],['Berlabuh','Kini kami berlabuh di pelaminan. Mohon doa restu.']]},
'dayak-enggang':{buka:'Selamat datang di rimba yang ramah. Dengan restu leluhur dan keluarga, kami mengundang Bapak/Ibu merayakan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Rimba Kalimantan',hitung:'Menanti Hari Sakral',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Burung Enggang',galeriJ:'Galeri Rimba Enggang',galeriK:'Potret seagung enggang yang terbang di atas hutan Kalimantan.',dress:'Dresscode tamu: busana sopan nuansa hitam, merah & emas',amplop:'Doa Bapak/Ibu adalah kekuatan bagi kami. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa restunya.',cerita:[['Pertemuan Pertama','Bertemu dalam kegiatan sosial, ketenangannya seperti hutan pagi.'],['Saling Menjaga','Seperti enggang yang setia pada pasangannya, kami saling menjaga rasa.'],['Lamaran','Niat baik disampaikan di hadapan keluarga besar dengan penuh hormat.'],['Janji Sakral','Kini kami mengikat janji seumur hidup. Mohon doa restu.']]},
'papua-cenderawasih':{buka:'Selamat datang. Seindah cenderawasih menari di senja Papua, kami mengundang Bapak/Ibu merayakan cinta kami.',ayat:'Ayat Suci',profil:'Salam dari Tanah Papua',hitung:'Menanti Senja Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Cenderawasih',galeriJ:'Galeri Senja Papua',galeriK:'Kenangan sehangat senja dan seindah bulu cenderawasih.',dress:'Dresscode tamu: busana sopan nuansa cokelat tanah & oranye senja',amplop:'Kehadiran dan doa Bapak/Ibu sangat berarti. Bila berkenan:',tutup:'Terima kasih banyak atas kehadiran dan doa restunya.',cerita:[['Pertama Bertemu','Bertemu tanpa sengaja, senyumnya secerah pagi di timur.'],['Semakin Dekat','Saling mengenal keluarga dan budaya dengan penuh hormat.'],['Lamaran','Niat baik diterima keluarga dengan sukacita.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restu.']]},
'tionghoa-peranakan':{buka:'Selamat datang. Semoga kebahagiaan ganda menyertai kita, kami mengundang Bapak/Ibu merayakan hari istimewa kami.',ayat:'Ayat Suci',profil:'Salam Sejahtera',hitung:'Menanti Hari Beruntung',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Lampion Merah',galeriJ:'Galeri Peranakan',galeriK:'Potret semeriah lampion merah dan seanggun porselen Peranakan.',dress:'Dresscode tamu: busana sopan nuansa merah & emas (hindari putih polos)',amplop:'Doa dan kehadiran Bapak/Ibu membawa keberuntungan bagi kami. Bila berkenan:',tutup:'Terima kasih atas kehadiran dan doa restunya. Semoga sehat dan bahagia selalu.',cerita:[['Pertemuan Pertama','Bertemu dalam acara keluarga, obrolannya hangat dan menyenangkan.'],['Semakin Dekat','Saling mengenal tradisi dan keluarga masing-masing.'],['Lamaran','Pinangan disampaikan dengan hormat dan diterima penuh sukacita.'],['Hari Bahagia','Kini kami merayakan kebahagiaan ganda. Mohon doa restu.']]},
'arab-melayu':{buka:'Assalamu’alaikum warahmatullahi wabarakatuh. Dengan iringan gambus dan doa, kami mengundang Bapak/Ibu menghadiri pernikahan kami.',ayat:'Ayat Suci Al-Qur’an',profil:'Assalamu’alaikum Wr. Wb.',hitung:'Menuju Hari Akad',acara:'Rangkaian Acara',rsvp:'Ucapan & Doa',protokol:'Adab Tamu',ceritaJ:'Kisah Gambus Melayu',galeriJ:'Galeri Songket Melayu',galeriK:'Kenangan seanggun songket Melayu dan semerdu petikan gambus.',dress:'Dresscode tamu: busana muslim sopan nuansa zamrud & emas',amplop:'Jazakumullah khairan atas doanya. Bila berkenan memberi tanda kasih:',tutup:'Semoga Allah memberkahi kehadiran Bapak/Ibu. Wassalamu’alaikum Wr. Wb.',cerita:[['Ta’aruf','Diperkenalkan melalui keluarga dengan cara yang baik.'],['Khitbah','Niat baik disampaikan dan diterima dengan penuh syukur.'],['Persiapan','Menyiapkan akad sambil memohon kemudahan dari Allah SWT.'],['Menuju Akad','Kini kami melangkah ke gerbang halal. Mohon doa restu.']]},
'korea-pastel':{buka:'Annyeonghaseyo! Seperti adegan drama Korea favorit, hari bahagia kami akhirnya tiba. Kami mengundang Anda merayakannya.',ayat:'Ayat Suci',profil:'Annyeonghaseyo',hitung:'Menanti Episode Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Drama Cinta Kami',galeriJ:'Galeri Pastel',galeriK:'Potret manis selembut warna pastel musim semi di Seoul.',dress:'Dresscode tamu: pastel pink, biru lembut & putih',amplop:'Kehadiran Anda adalah hadiah terindah. Bila berkenan memberi tanda kasih:',tutup:'Gamsahamnida! Terima kasih sudah menjadi bagian dari episode bahagia kami.',cerita:[['Episode Pertama','Bertemu tanpa sengaja, seperti takdir di drama Korea.'],['Semakin Dekat','Saling memberi perhatian kecil yang berarti besar.'],['Lamaran','Pertanyaan sederhana, jawaban yang membuat dunia berhenti sejenak: iya.'],['Episode Selamanya','Kini drama kami berlanjut selamanya. Mohon doa restu.']]},
'jepang-sakura':{buka:'Selamat datang. Seperti sakura yang mekar sesaat namun abadi di hati, kami mengundang Bapak/Ibu menyaksikan janji kami.',ayat:'Ayat Suci',profil:'Selamat Datang',hitung:'Menanti Mekarnya Sakura',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah di Bawah Sakura',galeriJ:'Galeri Sakura',galeriK:'Kenangan selembut kelopak sakura yang jatuh di musim semi.',dress:'Dresscode tamu: busana sopan nuansa pink sakura & putih washi',amplop:'Doa Bapak/Ibu sangat berarti bagi kami. Bila berkenan memberi tanda kasih:',tutup:'Arigatou gozaimasu. Terima kasih atas kehadiran dan doa restunya.',cerita:[['Pertemuan Pertama','Bertemu dalam ketenangan, seperti pagi di Kyoto.'],['Semakin Dekat','Saling menjaga rasa dengan sabar dan hormat.'],['Lamaran','Niat baik diterima keluarga dengan haru.'],['Janji di Bawah Sakura','Kini kami mengikat janji. Mohon doa restu.']]},
'eropa-klasik':{buka:'Selamat datang di istana kami. Dengan segala hormat, kami mengundang Anda merayakan pernikahan kami yang megah.',ayat:'Ayat Suci',profil:'Dengan Segala Hormat',hitung:'Menuju Pesta Istana',acara:'Rangkaian Acara',rsvp:'Konfirmasi & Ucapan',protokol:'Etiket Tamu',ceritaJ:'Kisah di Kastel Eropa',galeriJ:'Galeri Istana',galeriK:'Potret megah seperti lukisan di dinding kastel Eropa.',dress:'Dresscode tamu: formal navy, emas antik & ivory',amplop:'Kehadiran Anda adalah kehormatan. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih telah menghadiri pesta istana kami.',cerita:[['Pertemuan Pertama','Bertemu dalam acara resmi, percakapan yang elegan dan berkesan.'],['Semakin Dekat','Dari kekaguman menjadi keyakinan untuk melangkah bersama.'],['Lamaran','Sebuah cincin dan pertanyaan yang dijawab dengan air mata bahagia.'],['Menuju Pelaminan','Kini kami siap melangkah. Mohon doa restu Anda.']]},
'tropis-pantai':{buka:'Aloha, selamat datang! Rayakan cinta kami di tepi laut, dengan angin sepoi dan senja yang hangat.',ayat:'Ayat Suci',profil:'Aloha, Keluarga & Sahabat',hitung:'Menanti Senja di Pantai',acara:'Rangkaian Acara',rsvp:'Kabar & Ucapan',protokol:'Info Buat Tamu',ceritaJ:'Kisah di Tepi Laut',galeriJ:'Galeri Senja Pantai',galeriK:'Foto-foto segar kami dengan latar laut dan langit senja.',dress:'Dresscode tamu: biru laut, pasir & hijau kelapa',amplop:'Kehadiranmu sudah lebih dari cukup. Kalau mau memberi tanda kasih:',tutup:'Makasih sudah datang! Sampai jumpa di tepi laut pada hari H.',cerita:[['Bertemu di Pantai','Kenalan saat acara komunitas, langsung nyambung soal laut dan senja.'],['Berlayar Berdua','Saling mendukung, saling menjaga, seperti ombak yang setia ke pantai.'],['Lamaran','Dilamar dengan sederhana namun penuh makna di depan keluarga.'],['Berlabuh Bersama','Sekarang kami berlabuh selamanya. Mohon doanya!']]},
'minimalis-cokelat':{buka:'Selamat datang. Dalam kehangatan cokelat dan krem, kami mengundang Bapak/Ibu menyaksikan janji sederhana kami yang paling berarti.',ayat:'Ayat Suci',profil:'Dengan Penuh Syukur',hitung:'Menuju Hari Kami',acara:'Waktu & Tempat',rsvp:'Konfirmasi Kehadiran',protokol:'Catatan untuk Tamu',ceritaJ:'Cerita Kami',galeriJ:'Galeri Kami',galeriK:'Bingkai-bingkai hangat perjalanan kami, tanpa banyak hiasan.',dress:'Dresscode tamu: cokelat, krem, beige & putih hangat',amplop:'Kehadiran dan doa Bapak/Ibu adalah hadiah terindah. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih sudah meluangkan waktu untuk kami. Sampai bertemu di hari bahagia.',cerita:[['Bertemu','Pertemuan sederhana yang terasa hangat sejak awal.'],['Semakin Dekat','Saling mengenal, saling menjaga, dengan restu keluarga.'],['Lamaran','Niat baik disampaikan dengan tenang dan diterima dengan haru.'],['Menikah','Kini kami melangkah bersama. Mohon doa restu Bapak/Ibu.']]},
'wayang-kulit':{buka:'Sugeng rawuh. Seperti bayangan wayang di kelir, kisah kami akhirnya sampai pada babak paling suci.',ayat:'Pituduh Suci',profil:'Sugeng Rawuh',hitung:'Ngetang Dinten',acara:'Tata Cara Adicara',rsvp:'Atur Pambagya',protokol:'Tata Krama Tamu',ceritaJ:'Lakon Katresnan',galeriJ:'Bayangan ing Kelir',galeriK:'Kenangan yang menari seperti bayangan wayang di layar kelir.',dress:'Dresscode tamu: batik / kebaya & beskap nuansa sogan-emas',amplop:'Rawuh lan donga Panjenengan ingkang utami. Menawi kersa paring tanda katresnan:',tutup:'Matur nuwun sanget. Mugi lakon urip kita tansah pinaringan berkah.',cerita:[['Lakon Dimulai','Bertemu pertama kali, tutur katanya halus seperti dalang membuka cerita.'],['Babak Kedua','Saling menjaga rasa dengan sabar, dikenalkan pada keluarga.'],['Nglamar','Niat baik disampaikan dengan tata krama, diterima penuh haru.'],['Babak Palakrama','Kini lakon kami sampai di pelaminan. Nyuwun pangestu.']]},
'batak-ulos':{buka:'Horas! Dengan berkat ulos dan restu keluarga besar, kami mengundang Bapak/Ibu merayakan hari bahagia kami.',ayat:'Ayat Suci',profil:'Horas, Selamat Datang',hitung:'Menanti Hari Berkat',acara:'Rangkaian Adat & Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Sehelai Ulos',galeriJ:'Galeri Ulos Emas',galeriK:'Kenangan sehangat ulos yang menyelimuti dua hati jadi satu.',dress:'Dresscode tamu: busana sopan nuansa merah ulos, hitam & emas',amplop:'Doa restu Bapak/Ibu adalah berkat terbesar. Bila berkenan memberi tanda kasih:',tutup:'Mauliate godang atas kehadiran dan doanya. Horas!',cerita:[['Pertemuan Pertama','Bertemu dalam acara keluarga, ketegasannya membuat hati yakin.'],['Semakin Dekat','Saling mengenal adat dan keluarga besar masing-masing.'],['Melamar','Pinangan disampaikan dengan hormat menurut adat, diterima sukacita.'],['Diselimuti Ulos','Kini kami disatukan dalam berkat. Mohon doa restu.']]},
'aceh-rencong':{buka:'Assalamu’alaikum warahmatullahi wabarakatuh. Dari tanah Serambi Mekkah, kami mengundang Bapak/Ibu menghadiri pernikahan kami.',ayat:'Ayat Suci Al-Qur’an',profil:'Assalamu’alaikum Wr. Wb.',hitung:'Menuju Hari Akad',acara:'Rangkaian Acara',rsvp:'Ucapan & Doa',protokol:'Adab Tamu',ceritaJ:'Kisah di Serambi Mekkah',galeriJ:'Galeri Baiturrahman',galeriK:'Kenangan seanggun kubah Baiturrahman di pagi hari.',dress:'Dresscode tamu: busana muslim sopan nuansa hijau zamrud & emas',amplop:'Jazakumullah khairan atas doanya. Bila berkenan memberi tanda kasih:',tutup:'Semoga Allah memberkahi kehadiran Bapak/Ibu. Wassalamu’alaikum Wr. Wb.',cerita:[['Ta’aruf','Diperkenalkan melalui keluarga dengan cara yang baik dan terjaga.'],['Khitbah','Setelah istikharah, niat baik diterima dengan penuh syukur.'],['Persiapan','Menyiapkan akad sambil memohon kemudahan dari Allah SWT.'],['Menuju Akad','Kini kami melangkah ke gerbang halal. Mohon doa restu.']]},
'sasak-lombok':{buka:'Selamat datang. Sejuknya Rinjani dan tenangnya Segara Anak mengiringi undangan kami untuk Bapak/Ibu tercinta.',ayat:'Ayat Suci',profil:'Selamat Datang di Lombok',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah di Kaki Rinjani',galeriJ:'Galeri Segara Anak',galeriK:'Momen segar seperti pagi di danau Segara Anak.',dress:'Dresscode tamu: busana sopan nuansa hijau Rinjani & biru danau',amplop:'Kehadiran dan doa Bapak/Ibu sangat berarti. Bila berkenan:',tutup:'Terima kasih banyak atas kehadiran dan doa restunya.',cerita:[['Pertemuan Pertama','Bertemu tanpa sengaja, senyumnya secerah pagi di Lombok.'],['Semakin Dekat','Saling mengenal keluarga dan menjaga rasa dengan hormat.'],['Lamaran','Niat baik diterima keluarga dengan haru dan doa.'],['Menuju Halal','Kini kami melangkah bersama. Mohon doa restu.']]},
'toraja-tongkonan':{buka:'Selamat datang. Di bawah atap tongkonan yang menjulang, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Tana Toraja',hitung:'Menanti Hari Sakral',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah di Bawah Tongkonan',galeriJ:'Galeri Tongkonan',galeriK:'Kenangan semegah tongkonan yang berdiri kokoh lintas generasi.',dress:'Dresscode tamu: busana sopan nuansa cokelat, merah ukiran & krem',amplop:'Doa Bapak/Ibu adalah kekuatan bagi kami. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa restunya.',cerita:[['Pertemuan Pertama','Bertemu dalam kegiatan sosial, ketenangannya berkesan.'],['Saling Menjaga','Saling mengenal keluarga besar dan adat masing-masing.'],['Lamaran','Niat baik disampaikan di hadapan keluarga dengan penuh hormat.'],['Janji Sakral','Kini kami mengikat janji seumur hidup. Mohon doa restu.']]},
'madura-kerapan':{buka:'Selamat datang, tretan! Semeriah kerapan sapi, kami mengundang Bapak/Ibu merayakan hari bahagia kami.',ayat:'Ayat Suci',profil:'Salam Madura',hitung:'Nunggu Hari Hajat',acara:'Rangkaian Hajat',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Secepat Kerapan',galeriJ:'Galeri Kerapan',galeriK:'Potret semeriah arena kerapan di hari pesta.',dress:'Dresscode tamu: busana sopan nuansa merah, hitam & emas',amplop:'Doa tretan semua sudah cukup. Kalau mau memberi tanda kasih:',tutup:'Mator sakalangkong atas kehadiran dan doanya!',cerita:[['Ketemu Pertama','Kenalan di acara kampung, obrolannya hangat dan seru.'],['Makin Akrab','Sering bertemu keluarga, makin yakin satu sama lain.'],['Ngelamar','Datang membawa niat baik, diterima keluarga dengan gembira.'],['Hari Hajat','Akhirnya hari yang ditunggu tiba. Mohon doa restu!']]},
'palembang-songket':{buka:'Selamat datang di Bumi Sriwijaya. Semewah songket emas, kami mengundang Bapak/Ibu merayakan hari istimewa kami.',ayat:'Ayat Suci',profil:'Salam dari Palembang',hitung:'Menanti Hari Istimewa',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Benang Emas',galeriJ:'Galeri Songket Emas',galeriK:'Kenangan seindah benang emas yang ditenun jadi songket.',dress:'Dresscode tamu: busana sopan nuansa merah songket & emas',amplop:'Doa restu Bapak/Ibu adalah pusaka terindah. Bila berkenan:',tutup:'Terima kasih banyak atas kehadiran dan doa restunya.',cerita:[['Pertemuan Pertama','Bertemu pertama kali, keanggunannya seperti songket emas.'],['Semakin Dekat','Saling mengenal keluarga dan menjaga rasa dengan hormat.'],['Melamar','Pinangan disampaikan menurut adat, diterima penuh sukacita.'],['Hari Istimewa','Kini kami melangkah ke pelaminan. Mohon doa restu.']]},
'vintage-sage':{buka:'Selamat datang. Dalam nuansa sage dan kertas tua, kami mengundang Bapak/Ibu merayakan cinta yang tumbuh perlahan.',ayat:'Ayat Suci',profil:'Dengan Penuh Syukur',hitung:'Menanti Hari Kami',acara:'Waktu & Tempat',rsvp:'Konfirmasi Kehadiran',protokol:'Catatan untuk Tamu',ceritaJ:'Cerita Lama yang Baru',galeriJ:'Galeri Sage',galeriK:'Bingkai-bingkai lembut seperti foto lama yang disimpan rapi.',dress:'Dresscode tamu: sage, krem & cokelat pudar',amplop:'Kehadiran dan doa Bapak/Ibu adalah hadiah terindah. Bila berkenan:',tutup:'Terima kasih sudah meluangkan waktu untuk kami.',cerita:[['Bertemu','Pertemuan sederhana yang terasa hangat sejak awal.'],['Tumbuh Perlahan','Saling mengenal, saling menjaga, dengan restu keluarga.'],['Lamaran','Niat baik disampaikan dengan tenang, diterima dengan haru.'],['Menikah','Kini kami melangkah bersama. Mohon doa restu.']]},
'minimalist-luxury':{buka:'Selamat datang. Sebuah perayaan tenang dan mewah, untuk orang-orang terdekat kami.',ayat:'Ayat Suci',profil:'Mempelai',hitung:'Save The Date',acara:'Waktu & Tempat',rsvp:'Konfirmasi Kehadiran',protokol:'Catatan untuk Tamu',ceritaJ:'Cerita Kami',galeriJ:'Galeri Kami',galeriK:'Bingkai-bingkai bersih perjalanan kami, tanpa banyak hiasan.',dress:'Dresscode tamu: putih ivory, emas & netral',amplop:'Tanpa mengurangi rasa hormat, tanda kasih dapat disampaikan melalui:',tutup:'Terima kasih atas kehadiran dan doa restunya.',cerita:[['Bertemu','Satu pertemuan. Satu percakapan. Berlanjut.'],['Semakin Dekat','Saling mengenal. Keluarga ikut mendoakan.'],['Lamaran','Niat baik disampaikan. Diterima dengan haru.'],['Menikah','Kami melangkah bersama. Mohon doa restu.']]},
'floral-navy':{buka:'Selamat datang. Di taman navy dan blush, kami mengundang Bapak/Ibu merayakan hari paling romantis kami.',ayat:'Ayat Suci',profil:'Dengan Sepenuh Hati',hitung:'Menanti Hari Impian',acara:'Rangkaian Acara',rsvp:'Tulis Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Delphinium Biru',galeriJ:'Galeri Navy Blush',galeriK:'Potret romantis dalam navy pekat dan blush lembut.',dress:'Dresscode tamu: navy, blush & emas lembut',amplop:'Doa Anda adalah hadiah terindah. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih sudah menjadi bagian dari hari impian kami.',cerita:[['Awal Kisah','Bertemu tanpa diduga, seperti bunga yang mekar tepat waktu.'],['Semakin Dekat','Saling mengenal, saling jatuh cinta, saling menjaga.'],['Lamaran','Sebuah pertanyaan sederhana dengan jawaban seumur hidup: iya.'],['Selamanya','Kini kisah kami memasuki bab selamanya. Mohon doa restu.']]},
'banjar-sasirangan':{buka:'Selamat datang, dangsanak sabarataan. Di tepian Sungai Martapura, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Tanah Banjar',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah di Tepi Martapura',galeriJ:'Galeri Sasirangan Emas',galeriK:'Kenangan sekuning kain sasirangan dan sehangat pasar terapung di pagi hari.',dress:'Dresscode tamu: busana sopan nuansa kuning emas & cokelat',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih banyak atas kehadiran dan doanya. Semoga berkah untuk kita semua.',cerita:[['Bertemu Pertama','Pertama bertemu, tutur katanya lembut seperti arus Martapura di pagi hari.'],['Semakin Dekat','Saling mengenal keluarga, saling menjaga rasa dengan penuh hormat.'],['Melamar','Pinangan disampaikan dengan adat dan doa, diterima keluarga dengan haru.'],['Hari Bahagia','Kini kami melangkah ke pelaminan. Mohon doa restu Bapak/Ibu.']]},
'banten-baduy':{buka:'Wilujeng sumping. Dalam kesederhanaan alam Baduy, kami mengundang Bapak/Ibu merayakan janji suci kami dengan apa adanya.',ayat:'Ayat Suci',profil:'Salam dari Tanah Baduy',hitung:'Menanti Hari Sederhana',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah di Jembatan Bambu',galeriJ:'Galeri Alam Baduy',galeriK:'Potret sesederhana tenun Baduy dan setenang hutan yang dijaga turun-temurun.',dress:'Dresscode tamu: busana sopan nuansa putih, hitam & krem alam',amplop:'Kehadiran dan doa Bapak/Ibu sudah lebih dari cukup. Bila berkenan memberi tanda kasih:',tutup:'Hatur nuhun atas kehadiran dan doa restunya.',cerita:[['Pertemuan Pertama','Bertemu dalam kegiatan sosial, kesederhanaannya membuat hati tenang.'],['Saling Menjaga','Belajar hidup selaras, saling menghormati, dan menjaga rasa.'],['Lamaran','Niat baik disampaikan di hadapan keluarga dengan penuh hormat.'],['Janji Suci','Kini kami mengikat janji seumur hidup. Mohon doa restu.']]},
'cirebon-mega-mendung':{buka:'Sugeng rawuh. Seperti mega mendung yang menaungi dengan sabar, kami mengundang Bapak/Ibu menyaksikan hari bahagia kami.',ayat:'Ayat Suci',profil:'Salam dari Kota Udang',hitung:'Menanti Hari Teduh',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah di Bawah Mega Mendung',galeriJ:'Galeri Mega Mendung',galeriK:'Kenangan sebiru mega mendung dan seteduh hati yang sabar menunggu.',dress:'Dresscode tamu: busana sopan nuansa biru mega mendung & putih',amplop:'Doa restu Bapak/Ibu adalah keteduhan bagi kami. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih banyak atas kehadiran dan doa restunya.',cerita:[['Pertemuan Pertama','Bertemu pertama kali, ketenangannya seperti langit Cirebon selepas hujan.'],['Semakin Dekat','Saling mengenal keluarga dan menjaga rasa dengan sabar.'],['Melamar','Pinangan disampaikan dengan hormat, diterima keluarga penuh sukacita.'],['Hari Teduh','Kini kami melangkah bersama. Mohon doa restu Bapak/Ibu.']]},
'manado-bunaken':{buka:'Selamat datang, torang samua. Sejernih laut Bunaken, kami mengundang Bapak/Ibu merayakan hari bahagia kami.',ayat:'Ayat Suci',profil:'Salam dari Tanah Minahasa',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah di Laut Bunaken',galeriJ:'Galeri Bunaken',galeriK:'Potret sejernih air Bunaken dan seceria sambutan orang Manado.',dress:'Dresscode tamu: busana sopan nuansa biru laut, putih & koral',amplop:'Kehadiran dan doa Bapak/Ibu sangat berarti bagi torang. Bila berkenan:',tutup:'Terima kasih banyak atas kehadiran dan doanya. Tuhan memberkati.',cerita:[['Pertemuang Pertama','Bertemu tanpa sengaja, senyumnya secerah pagi di Manado.'],['Semakin Dekat','Saling mengenal keluarga, saling mendukung dalam suka dan duka.'],['Melamar','Niat baik disampaikan di hadapan keluarga, diterima dengan sukacita.'],['Hari Bahagia','Kini torang melangkah bersama. Mohon doa restu.']]},
'ambon-pala':{buka:'Selamat datang, basudara samua. Seharum pala dan cengkeh, kami mengundang Bapak/Ibu merayakan cinta kami di tanah Maluku.',ayat:'Ayat Suci',profil:'Salam dari Tanah Ambon',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Pala dan Cengkeh',galeriJ:'Galeri Teluk Ambon',galeriK:'Kenangan seharum rempah Banda dan seindah senja di Teluk Ambon.',dress:'Dresscode tamu: busana sopan nuansa hijau pala, merah & krem',amplop:'Doa basudara samua adalah kekuatan bagi kami. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih banyak atas kehadiran dan doa restunya.',cerita:[['Pertemuan Pertama','Bertemu pertama kali, kehangatannya seperti sambutan basudara di Ambon.'],['Semakin Dekat','Saling mengenal keluarga dan budaya dengan penuh hormat.'],['Melamar','Pinangan diterima keluarga dengan sukacita dan doa.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restu.']]},
'ntt-tenun':{buka:'Selamat datang. Sekuat tenun ikat yang ditenun benang demi benang, cinta kami pun terjalin dan siap dirayakan.',ayat:'Ayat Suci',profil:'Salam dari Nusa Tenggara',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Sehelai Tenun Ikat',galeriJ:'Galeri Tenun Ikat',galeriK:'Potret sekuat motif tenun ikat dan seluas savana Nusa Tenggara.',dress:'Dresscode tamu: busana sopan nuansa merah bata, cokelat tanah & krem',amplop:'Doa restu Bapak/Ibu adalah benang penguat kami. Bila berkenan:',tutup:'Terima kasih banyak atas kehadiran dan doa restunya.',cerita:[['Pertemuan Pertama','Bertemu dalam kegiatan sosial, keteguhannya berkesan di hati.'],['Terjalin Perlahan','Benang demi benang, rasa itu terjalin menjadi kain yang kuat.'],['Melamar','Niat baik disampaikan di hadapan keluarga dengan penuh hormat.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restu.']]},
'kalimantan-melayu':{buka:'Assalamu’alaikum warahmatullahi wabarakatuh. Sepanjang Sungai Kapuas mengalir, sejauh itu pula doa kami untuk Bapak/Ibu yang berkenan hadir.',ayat:'Ayat Suci Al-Qur’an',profil:'Assalamu’alaikum Wr. Wb.',hitung:'Menuju Hari Akad',acara:'Rangkaian Acara',rsvp:'Ucapan & Doa',protokol:'Adab Tamu',ceritaJ:'Kisah di Sungai Kapuas',galeriJ:'Galeri Khatulistiwa',galeriK:'Kenangan seanggun adat Melayu dan setegak Tugu Khatulistiwa.',dress:'Dresscode tamu: busana muslim sopan nuansa hijau Melayu & emas',amplop:'Jazakumullah khairan atas doanya. Bila berkenan memberi tanda kasih:',tutup:'Semoga Allah memberkahi kehadiran Bapak/Ibu. Wassalamu’alaikum Wr. Wb.',cerita:[['Ta’aruf','Diperkenalkan melalui keluarga dengan cara yang baik dan terjaga.'],['Khitbah','Setelah istikharah, niat baik diterima dengan penuh syukur.'],['Persiapan','Menyiapkan akad sambil memohon kemudahan dari Allah SWT.'],['Menuju Akad','Kini kami melangkah ke gerbang halal. Mohon doa restu.']]},
'sunda-klasik':{buka:'Wilujeng sumping. Selembut bunyi angklung di sore hari, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Salam Sunda Klasik',hitung:'Ngitung Poe Bahagia',acara:'Runtuyan Acara',rsvp:'Kintun Ucapan',protokol:'Tata Titi Tamu',ceritaJ:'Kisah Bunyi Angklung',galeriJ:'Galeri Bambu Klasik',galeriK:'Momen seklasik kebaya Sunda dan sehangat bunyi angklung.',dress:'Dresscode tamu: busana sopan nuansa krem, cokelat bambu & putih',amplop:'Kanyaah ti Bapak/Ibu mangrupi kado pangsaena. Upami kersa masihan tanda asih:',tutup:'Hatur nuhun kana kasumpingan sareng doana.',cerita:[['Patepang Kahiji','Bertemu pertama kali, tutur katanya halus dan menenangkan.'],['Mimiti Deukeut','Saling berkabar, saling menjaga, sampai keluarga ikut mendoakan.'],['Ngalamar','Lamaran disampaikan dengan lembut, diterima dengan haru.'],['Nuju Ka Halal','Ayeuna urang ngalengkah ka jenjang pernikahan. Nyuhunkeun piduana.']]},
'maroon-gold-luxury':{buka:'Selamat malam. Di bawah cahaya emas dan balutan marun, kami mengundang Anda merayakan malam paling mewah kami.',ayat:'Ayat Suci',profil:'Dengan Segala Hormat',hitung:'Menuju Malam Istimewa',acara:'Rangkaian Acara',rsvp:'Konfirmasi & Ucapan',protokol:'Etiket Tamu',ceritaJ:'Kisah di Ballroom Marun',galeriJ:'Galeri Maroon Gold',galeriK:'Potret semewah marun dan emas di bawah lampu ballroom.',dress:'Dresscode tamu: formal marun, hitam & emas',amplop:'Kehadiran Anda adalah kehormatan bagi kami. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih telah menjadi bagian dari malam istimewa kami.',cerita:[['Pertemuan Pertama','Bertemu tanpa sengaja, percakapan singkat yang tak terlupakan.'],['Semakin Dekat','Dari kekaguman menjadi keyakinan untuk melangkah bersama.'],['Lamaran','Sebuah cincin, sebuah pertanyaan, dan jawaban seumur hidup.'],['Menuju Pelaminan','Kini kami siap melangkah. Mohon doa restu Anda.']]},
'sage-botanical':{buka:'Selamat datang di taman kami. Seperti daun sage yang tumbuh segar, cinta kami pun mekar dan siap dirayakan.',ayat:'Ayat Suci',profil:'Dengan Penuh Cinta',hitung:'Menanti Hari Mekar',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Daun Sage',galeriJ:'Galeri Sage Botanical',galeriK:'Momen-momen segar seperti pagi di taman penuh eucalyptus.',dress:'Dresscode tamu: sage, putih & hijau lembut',amplop:'Doa Anda adalah daun terindah untuk kami. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih sudah ikut merayakan mekarnya hari bahagia kami.',cerita:[['Benih Pertemuan','Bertemu di acara bakti sosial, senyumnya membuat hari terasa segar.'],['Tumbuh Bersama','Saling menyiram dengan perhatian, saling menjaga dengan doa.'],['Lamaran','Lamaran diterima keluarga dengan haru dan sukacita.'],['Mekar Bersama','Kini kami memanen janji suci. Mohon doa restunya.']]},
'lampung-tapis':{buka:'Tabik pun. Dengan siger menjulang dan tapis bersulam emas, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Tanah Lampung',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Siger Emas',galeriJ:'Galeri Tapis Lampung',galeriK:'Kenangan semegah sulaman tapis dan sehangat kopi Lampung.',dress:'Dresscode tamu: busana sopan nuansa merah & emas',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doanya. Tabik pun, sampai jumpa di hari bahagia.',cerita:[['Bertemu Pertama','Pertama bertemu di Bandar Lampung, senyumnya langsung menghangatkan hati.'],['Semakin Dekat','Saling mengenal keluarga, saling menjaga rasa dengan penuh hormat.'],['Melamar','Pinangan disampaikan dengan adat Lampung dan doa, diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah ke pelaminan. Mohon doa restu Bapak/Ibu.']]},
'jambi-songket':{buka:'Selamat datang. Di tepian Batanghari dan bayang Candi Muaro Jambi, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Tanah Jambi',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah di Tepi Batanghari',galeriJ:'Galeri Songket Jambi',galeriK:'Momen setenang arus Batanghari dan semegah bata candi kuno.',dress:'Dresscode tamu: busana sopan nuansa hijau & emas',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doanya. Semoga berkah untuk kita semua.',cerita:[['Bertemu Pertama','Bertemu di acara keluarga di Jambi, tutur katanya lembut menenangkan.'],['Semakin Dekat','Saling mengenal, saling menjaga, saling menguatkan dalam doa.'],['Melamar','Lamaran disampaikan dengan adat Melayu Jambi, diterima keluarga dengan sukacita.'],['Hari Bahagia','Kini kami siap melangkah bersama. Mohon doa restunya.']]},
'riau-melayu':{buka:'Assalamualaikum. Dengan pantun dan adat Melayu Riau, kami mengundang Bapak/Ibu menyaksikan pernikahan kami.',ayat:'Ayat Suci',profil:'Salam Melayu Riau',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Pantun Cinta dari Siak',galeriJ:'Galeri Songket Riau',galeriK:'Kenangan sekuning songket dan semegah Istana Siak.',dress:'Dresscode tamu: busana sopan nuansa kuning & hijau Melayu',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doanya. Wassalamualaikum warahmatullahi wabarakatuh.',cerita:[['Bertemu Pertama','Bertemu pertama kali, pantun pembuka membuat suasana cair dan hangat.'],['Semakin Dekat','Saling mengenal keluarga, menjaga adab dan rasa dengan santun.'],['Melamar','Pinangan disampaikan berbalas pantun, diterima dengan haru dan doa.'],['Hari Bahagia','Kini kami melangkah ke pelaminan. Mohon doa restu Bapak/Ibu.']]},
'bengkulu-raflesia':{buka:'Selamat datang. Seperti raflesia yang mekar langka, hari bahagia kami pun istimewa. Kami mengundang Bapak/Ibu menyaksikannya.',ayat:'Ayat Suci',profil:'Salam dari Bengkulu',hitung:'Menanti Hari Mekar',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Mekar Raflesia',galeriJ:'Galeri Raflesia',galeriK:'Momen selangka raflesia dan seindah senja Pantai Panjang.',dress:'Dresscode tamu: busana sopan nuansa merah & hijau',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih sudah ikut merayakan mekarnya hari bahagia kami.',cerita:[['Bertemu Pertama','Bertemu di Bengkulu, percakapan sederhana berlanjut jadi rasa.'],['Semakin Dekat','Saling menjaga dan menguatkan, seperti akar di hutan tropis.'],['Melamar','Lamaran diterima keluarga dengan haru dan sukacita.'],['Mekar Bersama','Kini janji suci kami mekar. Mohon doa restunya.']]},
'gorontalo-karawo':{buka:'Selamat datang. Sehalus sulaman karawo, kami merajut janji suci dan mengundang Bapak/Ibu menyaksikannya.',ayat:'Ayat Suci',profil:'Salam dari Gorontalo',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Rajutan Karawo Cinta',galeriJ:'Galeri Karawo',galeriK:'Kenangan sehalus benang karawo dan setenang Danau Limboto.',dress:'Dresscode tamu: busana sopan nuansa ungu & emas',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doanya. Semoga berkah untuk kita semua.',cerita:[['Bertemu Pertama','Bertemu pertama kali di Gorontalo, senyumnya terasa begitu tulus.'],['Semakin Dekat','Benang demi benang, rasa kami terajut makin kuat.'],['Melamar','Pinangan disampaikan dengan adat, diterima keluarga dengan haru.'],['Hari Bahagia','Kini rajutan janji kami sempurna. Mohon doa restunya.']]},
'sulteng-kaili':{buka:'Selamat datang. Sekokoh megalit Bada dan sejernih Teluk Palu, janji kami teguh. Kami mengundang Bapak/Ibu menyaksikannya.',ayat:'Ayat Suci',profil:'Salam dari Tanah Kaili',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Batu Megalit',galeriJ:'Galeri Tanah Kaili',galeriK:'Momen sekokoh batu purba dan seindah Teluk Palu.',dress:'Dresscode tamu: busana sopan nuansa cokelat & biru laut',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doanya. Semoga berkah untuk kita semua.',cerita:[['Bertemu Pertama','Bertemu di Palu, obrolan ringan berubah jadi kedekatan.'],['Semakin Dekat','Saling menguatkan di setiap musim kehidupan.'],['Melamar','Lamaran diterima keluarga dengan haru dan doa.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'maluku-utara':{buka:'Selamat datang. Di kaki Gunung Gamalama dan harum cengkih Ternate, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Ternate',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Rempah Gamalama',galeriJ:'Galeri Maluku Utara',galeriK:'Kenangan seharum cengkih dan sebiru laut Ternate.',dress:'Dresscode tamu: busana sopan nuansa biru laut & cokelat rempah',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doanya. Semoga berkah untuk kita semua.',cerita:[['Bertemu Pertama','Bertemu di Ternate, senyumnya sehangat mentari pagi.'],['Semakin Dekat','Saling mengenal keluarga, saling menjaga dengan hormat.'],['Melamar','Pinangan disampaikan dengan adat dan doa, diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah ke pelaminan. Mohon doa restunya.']]},
'papua-barat':{buka:'Selamat datang. Sejernih laguna Raja Ampat, cinta kami pun bening dan tulus. Kami mengundang Bapak/Ibu menyaksikannya.',ayat:'Ayat Suci',profil:'Salam dari Raja Ampat',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Laguna Ampat',galeriJ:'Galeri Raja Ampat',galeriK:'Momen seindah karst hijau dan laguna biru jernih.',dress:'Dresscode tamu: busana sopan nuansa hijau & biru laguna',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doanya. Semoga berkah untuk kita semua.',cerita:[['Bertemu Pertama','Bertemu pertama kali, tawa kami langsung menyatu.'],['Semakin Dekat','Saling menjaga seperti karang menjaga laguna.'],['Melamar','Lamaran diterima keluarga dengan sukacita dan doa.'],['Hari Bahagia','Kini kami berlayar ke babak baru. Mohon doa restunya.']]},
'terracotta-boho':{buka:'Selamat datang di perayaan kami yang hangat. Terracotta, linen, dan pampas menemani janji suci yang kami rayakan bersama Anda.',ayat:'Ayat Suci',profil:'Dengan Penuh Cinta',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Senja Terracotta',galeriJ:'Galeri Terracotta Boho',galeriK:'Momen sehangat tanah liat dan selembut pampas kering.',dress:'Dresscode tamu: terracotta, krem & cokelat hangat',amplop:'Doa Anda adalah hadiah terindah. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih sudah merayakan hari hangat kami bersama.',cerita:[['Bertemu Pertama','Bertemu di kafe kecil, obrolan mengalir sampai senja.'],['Semakin Dekat','Saling mendukung mimpi, saling menenangkan hati.'],['Lamaran','Lamaran sederhana yang penuh haru dan tawa.'],['Hari Bahagia','Kini kami merayakan janji suci. Mohon doa restunya.']]},
'dusty-blue':{buka:'Selamat datang. Seteduh biru dusty dan selembut bunga pucat, kami mengundang Anda menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Dengan Penuh Cinta',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Biru yang Teduh',galeriJ:'Galeri Dusty Blue',galeriK:'Momen setenang langit sore dan seanggun bunga biru.',dress:'Dresscode tamu: dusty blue, perak & putih lembut',amplop:'Doa Anda adalah hadiah terindah. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, ketenangannya membuat hati nyaman.'],['Semakin Dekat','Saling memahami tanpa banyak kata, saling menjaga dengan doa.'],['Lamaran','Lamaran diterima keluarga dengan haru yang lembut.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'nias-omo-sebua':{buka:'Ya’ahowu. Di bawah atap Omo Sebua yang menjulang dan batu megalit yang kokoh, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Pulau Nias',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah di Tanah Megalit',galeriJ:'Galeri Omo Sebua',galeriK:'Kenangan sekokoh batu megalit dan sehangat kayu rumah adat Nias.',dress:'Dresscode tamu: busana sopan nuansa cokelat, merah & emas',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doanya. Ya’ahowu, sampai jumpa di hari bahagia.',cerita:[['Bertemu Pertama','Pertama bertemu, keteguhannya langsung membuat hati yakin.'],['Semakin Dekat','Saling mengenal keluarga, saling menjaga adat dan rasa.'],['Melamar','Pinangan disampaikan dengan hormat dan doa, diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah ke pelaminan. Mohon doa restu Bapak/Ibu.']]},
'sumba-pasola':{buka:'Selamat datang. Segagah kuda Pasola di savana emas Sumba, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Tanah Sumba',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Savana Emas',galeriJ:'Galeri Pasola Sumba',galeriK:'Kenangan seluas savana dan sehangat tenun merah Sumba.',dress:'Dresscode tamu: busana sopan nuansa merah, emas & cokelat',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, semangatnya menular ke hati.'],['Semakin Dekat','Saling mengenal, saling berlari menuju tujuan yang sama.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan sukacita.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'flores-manggarai':{buka:'Selamat datang. Seteduh desa Wae Rebo di atas awan Flores, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Manggarai',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Negeri di Atas Awan',galeriJ:'Galeri Wae Rebo',galeriK:'Kenangan sehijau pegunungan Flores dan sehangat rumah kerucut.',dress:'Dresscode tamu: busana sopan nuansa hijau, krem & cokelat',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doanya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, ketenangannya menyejukkan hati.'],['Semakin Dekat','Saling mendaki perjalanan hidup, saling menguatkan.'],['Lamaran','Lamaran diterima keluarga dengan penuh syukur.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'mandar-sulawesi-barat':{buka:'Selamat datang. Sebening laut Mandar dan segagah layar Sandeq, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Tanah Mandar',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Layar Sandeq',galeriJ:'Galeri Mandar',galeriK:'Kenangan sejernih laut Sulawesi Barat dan sekilau songket Mandar.',dress:'Dresscode tamu: busana sopan nuansa hijau laut, putih & emas',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, hatinya langsung berlabuh.'],['Semakin Dekat','Saling mengenal, saling menjaga arah pelayaran hidup.'],['Lamaran','Lamaran disampaikan dengan adat dan doa, diterima dengan haru.'],['Hari Bahagia','Kini kami berlayar bersama. Mohon doa restunya.']]},
'tolaki-sulawesi-tenggara':{buka:'Selamat datang. Seerat lingkaran Kalosara yang menyatukan, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Tanah Tolaki',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Lingkaran Kalosara',galeriJ:'Galeri Tolaki Kendari',galeriK:'Kenangan semegah busana marun-emas dan seerat persatuan Kalosara.',dress:'Dresscode tamu: busana sopan nuansa marun & emas',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doanya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, rasa hormat tumbuh jadi cinta.'],['Semakin Dekat','Saling mengenal keluarga, saling menjaga persatuan.'],['Lamaran','Pinangan disampaikan dengan adat Tolaki dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'kei-maluku-tenggara':{buka:'Selamat datang. Selembut pasir putih Ngurbloat dan sejernih laut Kei, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Kepulauan Kei',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Pasir Sehalus Tepung',galeriJ:'Galeri Pantai Ngurbloat',galeriK:'Kenangan sejernih turquoise dan selembut pasir putih Kei.',dress:'Dresscode tamu: busana sopan nuansa putih, turquoise & koral',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, senyumnya secerah pantai pagi.'],['Semakin Dekat','Saling mengenal, saling menjaga seperti ombak dan pasir.'],['Lamaran','Lamaran diterima keluarga dengan penuh sukacita.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'bangka-belitung':{buka:'Selamat datang. Sekokoh granit Tanjung Tinggi di laut biru Belitung, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Bangka Belitung',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Granit dan Laut Biru',galeriJ:'Galeri Tanjung Tinggi',galeriK:'Kenangan sekokoh batu granit dan sejernih laut Belitung.',dress:'Dresscode tamu: busana sopan nuansa biru laut, abu & putih',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doanya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, keteguhannya membuat hati tenang.'],['Semakin Dekat','Saling mengenal, saling menguatkan seperti granit di tepi laut.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'lavender-dream':{buka:'Selamat datang. Selembut ladang lavender dan setenang wanginya, kami mengundang Anda menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Dengan Penuh Cinta',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Mimpi Lavender',galeriJ:'Galeri Lavender Dream',galeriK:'Momen seungu lavender dan selembut mimpi yang jadi nyata.',dress:'Dresscode tamu: lavender, ungu lembut & putih',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, ketenangannya membuat hati nyaman.'],['Semakin Dekat','Saling memahami, saling menjaga dengan lembut.'],['Lamaran','Lamaran diterima keluarga dengan haru yang manis.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'emerald-garden':{buka:'Selamat datang. Serimbun taman zamrud dan semewah sentuhan emasnya, kami mengundang Anda menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Dengan Penuh Cinta',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Taman Zamrud',galeriJ:'Galeri Emerald Garden',galeriK:'Momen sehijau zamrud dan semewah taman rahasia.',dress:'Dresscode tamu: hijau zamrud, emas & krem',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, kesegarannya menyegarkan hati.'],['Semakin Dekat','Saling merawat rasa seperti merawat taman.'],['Lamaran','Lamaran diterima keluarga dengan penuh syukur.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'peach-sunset':{buka:'Selamat datang. Sehangat langit peach saat senja, kami mengundang Anda menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Dengan Penuh Cinta',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Senja Peach',galeriJ:'Galeri Peach Sunset',galeriK:'Momen sehangat senja dan semanis warna peach.',dress:'Dresscode tamu: peach, koral & krem',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, kehangatannya langsung terasa.'],['Semakin Dekat','Saling mengenal, saling menerangi hari.'],['Lamaran','Lamaran diterima keluarga dengan sukacita.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'tengger-bromo':{buka:'Selamat datang. Sekokoh kaldera Tengger dan sehangat fajar di atas Bromo, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Tanah Tengger',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Fajar di Kaldera',galeriJ:'Galeri Lautan Pasir',galeriK:'Kenangan segagah Bromo dan sehangat fajar Tengger.',dress:'Dresscode tamu: busana sopan nuansa cokelat, oranye & krem',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, senyumnya langsung menetap di hati.'],['Semakin Dekat','Saling mengenal, saling menjaga, saling menguatkan setiap hari.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'osing-banyuwangi':{buka:'Selamat datang. Semeriah tari Gandrung menyambut tamu, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Banyuwangi',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Gandrung Banyuwangi',galeriJ:'Galeri Osing Banyuwangi',galeriK:'Kenangan semerah gandrung dan seemas omprok Osing.',dress:'Dresscode tamu: busana sopan nuansa merah, emas & hijau',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, senyumnya langsung menetap di hati.'],['Semakin Dekat','Saling mengenal, saling menjaga, saling menguatkan setiap hari.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'melayu-deli':{buka:'Selamat datang. Seanggun Istana Maimun dan selembut songket Deli, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Tanah Deli',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Istana Maimun',galeriJ:'Galeri Melayu Deli',galeriK:'Kenangan sekuning istana dan sehijau zamrud Deli.',dress:'Dresscode tamu: busana sopan nuansa kuning, hijau & emas',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, senyumnya langsung menetap di hati.'],['Semakin Dekat','Saling mengenal, saling menjaga, saling menguatkan setiap hari.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'alor-moko':{buka:'Selamat datang. Sepurba moko perunggu dan sejernih laut Alor, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Kepulauan Alor',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Moko Perunggu',galeriJ:'Galeri Alor Moko',galeriK:'Kenangan seindigo tenun ikat dan sekilau perunggu Alor.',dress:'Dresscode tamu: busana sopan nuansa indigo, perunggu & krem',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, senyumnya langsung menetap di hati.'],['Semakin Dekat','Saling mengenal, saling menjaga, saling menguatkan setiap hari.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'sangir-talaud':{buka:'Selamat datang. Sejernih laut Sangir Talaud di gerbang Pasifik, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Sangir Talaud',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Gerbang Pasifik',galeriJ:'Galeri Sangir Talaud',galeriK:'Kenangan sebiru laut dalam dan sehangat koral Sangir.',dress:'Dresscode tamu: busana sopan nuansa biru laut, putih & koral',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, senyumnya langsung menetap di hati.'],['Semakin Dekat','Saling mengenal, saling menjaga, saling menguatkan setiap hari.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'asmat-ukiran':{buka:'Selamat datang. Seindah ukiran kayu Asmat dan setenang sungai Papua selatan, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Tanah Asmat',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Ukiran Leluhur',galeriJ:'Galeri Asmat Ukiran',galeriK:'Kenangan sehangat kayu ukiran dan seoker tanah Asmat.',dress:'Dresscode tamu: busana sopan nuansa cokelat kayu, oker & krem',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, senyumnya langsung menetap di hati.'],['Semakin Dekat','Saling mengenal, saling menjaga, saling menguatkan setiap hari.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'rote-tiilangga':{buka:'Selamat datang. Secerah pantai Rote dan seunik Ti\'i Langga menjulang, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Pulau Rote',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Ujung Selatan',galeriJ:'Galeri Rote Ti\'i Langga',galeriK:'Kenangan sekrem lontar dan sebiru laut Rote.',dress:'Dresscode tamu: busana sopan nuansa krem, cokelat & biru laut',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, senyumnya langsung menetap di hati.'],['Semakin Dekat','Saling mengenal, saling menjaga, saling menguatkan setiap hari.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'bunga-matahari':{buka:'Selamat datang. Seceria ladang bunga matahari di bawah langit biru, kami mengundang Anda menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Dengan Penuh Cinta',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Ladang Matahari',galeriJ:'Galeri Bunga Matahari',galeriK:'Momen sekuning matahari dan sehangat musim panas.',dress:'Dresscode tamu: kuning, cokelat & krem cerah',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, senyumnya langsung menetap di hati.'],['Semakin Dekat','Saling mengenal, saling menjaga, saling menguatkan setiap hari.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'galaksi-malam':{buka:'Selamat datang. Seindah galaksi di langit malam, cinta kami pun tak berbatas. Kami mengundang Anda menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Dengan Penuh Cinta',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah di Bawah Bima Sakti',galeriJ:'Galeri Galaksi Malam',galeriK:'Momen sepekat navy dan seberkilau bintang perak.',dress:'Dresscode tamu: navy, ungu & perak',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, senyumnya langsung menetap di hati.'],['Semakin Dekat','Saling mengenal, saling menjaga, saling menguatkan setiap hari.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'retro-groovy':{buka:'Selamat datang. Sehangat lengkung pelangi ala 70-an, kami mengundang Anda merayakan janji suci kami dengan ceria.',ayat:'Ayat Suci',profil:'Dengan Penuh Cinta',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Retro Groovy',galeriJ:'Galeri Retro Groovy',galeriK:'Momen seoranye senja 70-an dan semanis mustard.',dress:'Dresscode tamu: oranye bakar, mustard & krem',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, senyumnya langsung menetap di hati.'],['Semakin Dekat','Saling mengenal, saling menjaga, saling menguatkan setiap hari.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'dieng-kawah':{buka:'Selamat datang. Sesejuk kabut pagi di atas Kawah Sikidang, kami mengundang Bapak/Ibu menyaksikan janji suci kami di dataran tinggi Dieng.',ayat:'Ayat Suci',profil:'Salam dari Dataran Tinggi',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah di Atas Awan',galeriJ:'Galeri Kabut Sikidang',galeriK:'Kenangan sesejuk kabut Dieng dan sehangat krem sulfur.',dress:'Dresscode tamu: busana sopan nuansa tosca, krem & cokelat lembut',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, senyumnya sesejuk udara Dieng di pagi hari.'],['Semakin Dekat','Saling mengenal, saling menjaga, seperti kabut yang setia menyelimuti kawah.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'ijen-api-biru':{buka:'Selamat datang. Seterang api biru yang menyala di kegelapan Kawah Ijen, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Kawah Ijen',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Api Biru',galeriJ:'Galeri Danau Kawah',galeriK:'Kenangan seterang api biru dan sejernih danau kawah Ijen.',dress:'Dresscode tamu: busana sopan nuansa navy, sian & hitam',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, cahayanya langsung menyala di hati.'],['Semakin Dekat','Saling mengenal, saling menjaga, seterang api biru di tengah malam.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'komodo-labuan-bajo':{buka:'Selamat datang. Semegah savana emas Pulau Padar dan sejernih laut Labuan Bajo, kami mengundang Bapak/Ibu merayakan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Labuan Bajo',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Bukit Padar',galeriJ:'Galeri Savana Emas',galeriK:'Kenangan seemas savana Padar dan setosca laut Bajo.',dress:'Dresscode tamu: busana sopan nuansa emas, tosca & krem',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, senyumnya seemas savana di musim kemarau.'],['Semakin Dekat','Saling mengenal, saling menjaga, sekokoh bukit-bukit Padar.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'wakatobi-karang':{buka:'Selamat datang. Sejernih biru Wakatobi dan sewarna-warni taman karangnya, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Laut Wakatobi',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Taman Karang',galeriJ:'Galeri Karang Koral',galeriK:'Kenangan sejernih laut Wakatobi dan seceria karang koral.',dress:'Dresscode tamu: busana sopan nuansa biru jernih, koral & putih',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, senyumnya sejernih air laut Wakatobi.'],['Semakin Dekat','Saling mengenal, saling menjaga, seperti karang yang tumbuh bersama.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'derawan-penyu':{buka:'Selamat datang. Setenang penyu berenang di laguna Derawan, kami mengundang Bapak/Ibu menyaksikan janji suci kami di tepi pasir putih.',ayat:'Ayat Suci',profil:'Salam dari Kepulauan Derawan',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Laguna Penyu',galeriJ:'Galeri Pasir Putih',galeriK:'Kenangan setenang laguna Derawan dan seputih pasirnya.',dress:'Dresscode tamu: busana sopan nuansa hijau laut, putih & pasir',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, senyumnya setenang laguna di pagi hari.'],['Semakin Dekat','Saling mengenal, saling menjaga, seperti penyu yang selalu pulang.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'danau-toba':{buka:'Selamat datang. Semegah Danau Toba dan sehijau bukit Samosir, kami mengundang Bapak/Ibu menyaksikan janji suci kami dengan berkat leluhur.',ayat:'Ayat Suci',profil:'Salam dari Tepian Toba',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Pulau Samosir',galeriJ:'Galeri Danau Toba',galeriK:'Kenangan sebiru Danau Toba dan semerah ukiran gorga.',dress:'Dresscode tamu: busana sopan nuansa biru danau, hijau bukit & merah gorga',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, senyumnya setenang permukaan Danau Toba.'],['Semakin Dekat','Saling mengenal, saling menjaga, sekokoh bukit-bukit Samosir.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'pekalongan-batik':{buka:'Selamat datang. Secerah buketan bunga batik pesisir Pekalongan, kami mengundang Bapak/Ibu merayakan janji suci kami dengan penuh warna.',ayat:'Ayat Suci',profil:'Salam dari Kota Batik',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Buketan Pesisir',galeriJ:'Galeri Batik Pesisir',galeriK:'Kenangan secerah batik Pekalongan dan seanggun buketan bunga.',dress:'Dresscode tamu: busana batik cerah nuansa magenta, tosca & krem',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, senyumnya secerah warna batik pesisir.'],['Semakin Dekat','Saling mengenal, saling menjaga, seperti motif yang dirangkai canting.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'kudus-menara':{buka:'Selamat datang. Sekokoh Menara Kudus yang berdiri berabad-abad, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Kota Kudus',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Menara Bata',galeriJ:'Galeri Menara Kudus',galeriK:'Kenangan semerah bata menara dan seanggun islami Jawa.',dress:'Dresscode tamu: busana sopan nuansa bata merah, krem & hijau',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, senyumnya langsung menetap di hati.'],['Semakin Dekat','Saling mengenal, saling menjaga, sekokoh bata menara Kudus.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'timor-tenun':{buka:'Selamat datang. Sehangat naungan lopo dan sekokoh tenun Timor, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Tanah Timor',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Naungan Lopo',galeriJ:'Galeri Tenun Timor',galeriK:'Kenangan seemas savana Timor dan sekuat benang tenun ikat.',dress:'Dresscode tamu: busana sopan nuansa cokelat savana, merah tenun & krem',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, senyumnya sehangat matahari savana.'],['Semakin Dekat','Saling mengenal, saling menjaga, seperti benang tenun yang menyatu.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'art-deco-emas':{buka:'Selamat datang. Seglamor kipas sinar art deco berlapis emas dan zamrud, kami mengundang Bapak/Ibu merayakan janji suci kami.',ayat:'Ayat Suci',profil:'Dengan Penuh Kemegahan',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Era Keemasan',galeriJ:'Galeri Art Deco',galeriK:'Momen seemas art deco dan semewah zamrud pekat.',dress:'Dresscode tamu: busana glamor nuansa hitam, emas & zamrud',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, senyumnya langsung berkilau di hati.'],['Semakin Dekat','Saling mengenal, saling menjaga, setegas garis-garis deco.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'kawah-putih-ciwidey':{buka:'Selamat datang. Sesejuk kabut di atas danau tosca susu Kawah Putih Ciwidey, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Ciwidey',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Danau Susu',galeriJ:'Galeri Kawah Putih',galeriK:'Kenangan setosca danau kawah dan selembut kabut Ciwidey.',dress:'Dresscode tamu: busana sopan nuansa tosca, putih susu & hijau lembut',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, senyumnya sesejuk udara Ciwidey di pagi hari.'],['Semakin Dekat','Saling mengenal, saling menjaga, seperti kabut yang setia di atas danau.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'pantai-pink-lombok':{buka:'Selamat datang. Semanis pasir merah muda Pantai Pink Lombok dan sejernih laut toscanya, kami mengundang Bapak/Ibu merayakan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Lombok Timur',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Pasir Pink',galeriJ:'Galeri Pantai Pink',galeriK:'Kenangan semerah muda pasir Pink dan setosca laut Lombok.',dress:'Dresscode tamu: busana sopan nuansa pink lembut, tosca & krem',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, senyumnya semanis senja di Pantai Pink.'],['Semakin Dekat','Saling mengenal, saling menjaga, seperti ombak yang setia menyapa pasir.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'hutan-pinus-mangunan':{buka:'Selamat datang. Seteduh pinus-pinus tinggi Mangunan dan sehangat cahaya di sela batangnya, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Mangunan',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Lorong Pinus',galeriJ:'Galeri Hutan Pinus',galeriK:'Kenangan seteduh hutan pinus dan sehangat cahaya Mangunan.',dress:'Dresscode tamu: busana sopan nuansa hijau pinus, cokelat & krem',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, senyumnya seteduh pinus Mangunan.'],['Semakin Dekat','Saling mengenal, saling menjaga, seperti akar pinus yang saling menguatkan.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'sawah-terasering-tegalalang':{buka:'Selamat datang. Sesubur undak-undak sawah Tegalalang dan sedamai pagi di Ubud, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Tegalalang',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Undak Sawah',galeriJ:'Galeri Terasering',galeriK:'Kenangan sehijau sawah Tegalalang dan seemas cahaya paginya.',dress:'Dresscode tamu: busana sopan nuansa hijau padi, emas & krem',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, senyumnya sehijau sawah Tegalalang.'],['Semakin Dekat','Saling mengenal, saling menjaga, seperti air yang setia mengairi tiap undak.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'danau-kelimutu':{buka:'Selamat datang. Seajaib tiga danau Kelimutu yang berubah warna, kami mengundang Bapak/Ibu menyaksikan janji suci kami di tanah Flores.',ayat:'Ayat Suci',profil:'Salam dari Kelimutu',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Tiga Warna',galeriJ:'Galeri Kelimutu',galeriK:'Kenangan setosca, semerah, dan secokelat danau Kelimutu.',dress:'Dresscode tamu: busana sopan nuansa tosca, merah bata & cokelat',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, senyumnya seajaib warna Kelimutu.'],['Semakin Dekat','Saling mengenal, saling menjaga, seperti tiga danau yang berdampingan selamanya.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'pantai-klayar':{buka:'Selamat datang. Segagah Karang Sphinx Pantai Klayar dan sejernih samudra Pacitan, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Pacitan',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Karang Sphinx',galeriJ:'Galeri Pantai Klayar',galeriK:'Kenangan segagah karang Klayar dan seputih pasirnya.',dress:'Dresscode tamu: busana sopan nuansa biru samudra, pasir & oranye lembut',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, senyumnya secerah pagi di Pantai Klayar.'],['Semakin Dekat','Saling mengenal, saling menjaga, sekokoh karang menghadapi ombak.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'candi-prambanan':{buka:'Selamat datang. Seagung menara Candi Prambanan di bawah senja, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Prambanan',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Seribu Candi',galeriJ:'Galeri Prambanan',galeriK:'Kenangan seagung Prambanan dan sehangat senjanya.',dress:'Dresscode tamu: busana sopan nuansa cokelat andesit, oranye senja & krem',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, senyumnya sehangat senja Prambanan.'],['Semakin Dekat','Saling mengenal, saling menjaga, sekokoh batu andesit seribu tahun.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'air-terjun-tumpak-sewu':{buka:'Selamat datang. Semegah tirai air Tumpak Sewu dan sesejuk embunnya, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Lumajang',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Seribu Tirai',galeriJ:'Galeri Tumpak Sewu',galeriK:'Kenangan semegah Tumpak Sewu dan sehijau hutan Semeru.',dress:'Dresscode tamu: busana sopan nuansa hijau zamrud, tosca & putih',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, senyumnya sesegar embun Tumpak Sewu.'],['Semakin Dekat','Saling mengenal, saling menjaga, seperti aliran yang tak pernah berhenti.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'pasar-terapung-lok-baintan':{buka:'Selamat datang. Semeriah fajar di Pasar Terapung Lok Baintan dan sehangat Sungai Martapura, kami mengundang Bapak/Ibu merayakan janji suci kami.',ayat:'Ayat Suci',profil:'Salam dari Lok Baintan',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Sungai Martapura',galeriJ:'Galeri Pasar Terapung',galeriK:'Kenangan seemas fajar Lok Baintan dan sewarna-warni jukungnya.',dress:'Dresscode tamu: busana sopan nuansa kuning emas, hijau sungai & cokelat',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, senyumnya secerah fajar di Lok Baintan.'],['Semakin Dekat','Saling mengenal, saling menjaga, seperti jukung yang setia menyusuri sungai.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]},
'aurora-borealis':{buka:'Selamat datang. Semagis tirai cahaya aurora yang menari di langit malam, kami mengundang Bapak/Ibu menyaksikan janji suci kami.',ayat:'Ayat Suci',profil:'Di Bawah Cahaya Utara',hitung:'Menanti Hari Bahagia',acara:'Rangkaian Acara',rsvp:'Kirim Ucapan',protokol:'Etika Tamu',ceritaJ:'Kisah Tirai Cahaya',galeriJ:'Galeri Aurora',galeriK:'Kenangan sehijau aurora dan seungu langit malamnya.',dress:'Dresscode tamu: busana glamor nuansa hijau aurora, ungu & hitam',amplop:'Doa restu Bapak/Ibu adalah berkah terbesar. Bila berkenan memberi tanda kasih:',tutup:'Terima kasih atas kehadiran dan doa indahnya untuk kami.',cerita:[['Bertemu Pertama','Bertemu pertama kali, senyumnya seterang aurora di langit malam.'],['Semakin Dekat','Saling mengenal, saling menjaga, seperti cahaya yang menari tanpa henti.'],['Lamaran','Lamaran disampaikan kepada keluarga dan diterima dengan haru.'],['Hari Bahagia','Kini kami melangkah bersama. Mohon doa restunya.']]}
};
function terapkanIsiTema(t){
  const isi=ISI_TEMA[t.slug];if(!isi)return;
  const q=s=>document.querySelector(s),qa=s=>document.querySelectorAll(s);
  const set=(sel,teks)=>{const el=q(sel);if(el&&teks)el.textContent=teks;};
  set('[data-bagian="ayat"] .label-bagian',isi.ayat);
  set('[data-bagian="profil"] h2',isi.profil);
  set('[data-bagian="hitung"] .script',isi.hitung);
  set('[data-bagian="acara"] h2',isi.acara);
  set('[data-bagian="rsvp"] h2',isi.rsvp);
  set('[data-bagian="protokol"] h2',isi.protokol);
  set('[data-bagian="cerita"] .script',isi.ceritaJ);
  set('[data-bagian="galeri"] .script',isi.galeriJ);
  const galKet=q('[data-bagian="galeri"] .keterangan-bagian');if(galKet)galKet.textContent=isi.galeriK;
  qa('[data-bagian="cerita"] .momen').forEach((m,i)=>{const c=isi.cerita[i];if(!c)return;
    const h=m.querySelector('h3'),p=m.querySelector('p');if(h)h.textContent=c[0];if(p)p.textContent=c[1];});
  const dc=q('.dresscode');if(dc){const pal=dc.querySelector('.palet-dresscode');
    dc.textContent='👔 '+isi.dress;if(pal)dc.appendChild(pal);}
  const amp=q('[data-bagian="amplop"] > p');if(amp)amp.textContent=isi.amplop;
  const tutup=q('#isi .penutup > p');if(tutup)tutup.textContent=isi.tutup;
  document.body.dataset.isiTema=t.slug;
}

/* ===== ATM referensi premium (desain original NALA) =====
   Pelajaran rasa: palet sempit konsisten, ruang napas lega,
   ornamen menembus tepi panel, panel selang terang-gelap,
   galeri 3D coverflow, kalender mini tanda hati, timeline jadwal,
   kotak kado tap-to-open. Diterapkan ke semua tema premium. */
function pasangFiturPremium(t){
  const isi=document.getElementById('isi');if(!isi||isi.dataset.fiturPremium)return;
  isi.dataset.fiturPremium='1';
  const blok=[...isi.querySelectorAll(':scope > .blok')];
  /* panel selang terang-gelap mengikuti urutan tampil tema */
  blok.forEach((el,i)=>{el.classList.add(i%2?'panel-gelap':'panel-terang');});
  /* kalender mini Februari 2027, hati di tanggal 14 */
  const hitung=isi.querySelector('[data-bagian="hitung"]');
  if(hitung&&!hitung.querySelector('.kalender-mini')){
    const namaHari=['Sen','Sel','Rab','Kam','Jum','Sab','Min'];
    let sel=namaHari.map(h=>`<span class="km-hari">${h}</span>`).join('');
    for(let d=1;d<=28;d++)sel+=d===14?`<span class="km-tgl km-hati" aria-label="14 Februari 2027, hari pernikahan">14<i>♥</i></span>`:`<span class="km-tgl">${d}</span>`;
    const kal=document.createElement('div');kal.className='kalender-mini';
    kal.innerHTML=`<div class="km-judul">Februari 2027</div><div class="km-grid">${sel}</div>`;
    const wadahHitung=hitung.querySelector('.hitung');
    if(wadahHitung)wadahHitung.after(kal);else hitung.appendChild(kal);
  }
  /* timeline jadwal di bagian acara */
  const acara=isi.querySelector('[data-bagian="acara"]');
  if(acara&&!acara.querySelector('.timeline-jadwal')){
    const tl=document.createElement('ol');tl.className='timeline-jadwal';
    tl.innerHTML=[['09.00','Akad Nikah','Ijab kabul & doa bersama'],
      ['11.00','Resepsi','Sambutan, foto bersama & ramah tamah'],
      ['13.00','Penutup','Doa penutup & terima kasih']]
      .map(([j,n,d])=>`<li><span class="tl-jam">${j}</span><span class="tl-titik" aria-hidden="true"></span><span class="tl-isi"><b>${n}</b><small>${d}</small></span></li>`).join('');
    const peta=acara.querySelector('.peta-embed');
    if(peta)peta.before(tl);else acara.appendChild(tl);
  }
  /* galeri 3D coverflow: geser, tengah tegak besar, samping miring */
  const galeri=document.getElementById('galeri');
  if(galeri&&!galeri.classList.contains('coverflow')){
    galeri.classList.add('coverflow');
    const btns=[...galeri.querySelectorAll('button')];
    const nav=document.createElement('div');nav.className='coverflow-nav';
    nav.innerHTML='<button type="button" class="cf-prev" aria-label="Foto sebelumnya">‹</button><span class="cf-titik">'+btns.map(()=>'<i></i>').join('')+'</span><button type="button" class="cf-next" aria-label="Foto berikutnya">›</button>';
    galeri.after(nav);
    const titik=[...nav.querySelectorAll('.cf-titik i')];
    let tick=false;
    const atur=()=>{
      const tengah=galeri.scrollLeft+galeri.clientWidth/2;let terdekat=0,jarakMin=1e9;
      btns.forEach((b,i)=>{
        const pusat=b.offsetLeft+b.offsetWidth/2,jarak=(pusat-tengah)/b.offsetWidth;
        const miring=Math.max(-52,Math.min(52,jarak*-38));
        const skala=Math.max(.78,1-Math.abs(jarak)*.16);
        b.style.transform=`rotateY(${miring}deg) scale(${skala})`;
        b.style.opacity=String(Math.max(.45,1-Math.abs(jarak)*.32));
        b.style.zIndex=String(20-Math.round(Math.abs(jarak)*4));
        if(Math.abs(jarak)<jarakMin){jarakMin=Math.abs(jarak);terdekat=i;}
      });
      titik.forEach((d,i)=>d.classList.toggle('aktif',i===terdekat));
    };
    const geserKe=i=>{const b=btns[Math.max(0,Math.min(btns.length-1,i))];
      if(b)galeri.scrollTo({left:b.offsetLeft-(galeri.clientWidth-b.offsetWidth)/2,behavior:'smooth'});};
    const indeksTerdekat=()=>{const tengah=galeri.scrollLeft+galeri.clientWidth/2;let k=0,m=1e9;
      btns.forEach((b,i)=>{const j=Math.abs(b.offsetLeft+b.offsetWidth/2-tengah);if(j<m){m=j;k=i;}});return k;};
    nav.querySelector('.cf-prev').addEventListener('click',()=>geserKe(indeksTerdekat()-1));
    nav.querySelector('.cf-next').addEventListener('click',()=>geserKe(indeksTerdekat()+1));
    galeri.addEventListener('scroll',()=>{if(tick)return;tick=true;
      requestAnimationFrame(()=>{atur();tick=false;});},{passive:true});
    requestAnimationFrame(()=>{geserKe(0);atur();});
  }
  /* kotak kado tap-to-open sebelum amplop digital */
  const amplopBlok=isi.querySelector('[data-bagian="amplop"]');
  if(amplopBlok&&!amplopBlok.querySelector('.kotak-kado')){
    const kartu=[...amplopBlok.querySelectorAll('.amplop')];
    const kotak=document.createElement('button');kotak.type='button';
    kotak.className='kotak-kado';kotak.setAttribute('aria-expanded','false');
    kotak.innerHTML='<span class="kk-tutup" aria-hidden="true"></span><span class="kk-badan" aria-hidden="true">🎁</span><span class="kk-teks">Ketuk untuk membuka amplop digital</span>';
    if(kartu[0])kartu[0].before(kotak);
    amplopBlok.classList.add('amplop-tertutup');
    kotak.addEventListener('click',()=>{
      const buka=amplopBlok.classList.toggle('amplop-tertutup')===false;
      kotak.setAttribute('aria-expanded',String(buka));
      kotak.querySelector('.kk-teks').textContent=buka?'Amplop digital terbuka 💌':'Ketuk untuk membuka amplop digital';
      if(buka)kartu.forEach((k,i)=>{k.style.animationDelay=(i*.14)+'s';k.classList.add('amplop-muncul');});
    });
  }
}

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
    <div class="aksi-tema"><a class="btn tema-utama" href="contoh.html?tema=${t.slug}&amp;to=Bapak%2FIbu%20Tamu%20Undangan">Lihat Contoh Live →</a><a class="btn pesan-mini" target="_blank" rel="noopener" href="https://wa.me/6285136947971?text=${encodeURIComponent(window.formPesanWa?window.formPesanWa({tema:t.nama}):'Halo NALA DIGITAL, saya mau pesan undangan tema premium '+t.nama)}">💬 Pesan</a></div></div>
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
    `<a target="_blank" rel="noopener" href="https://wa.me/6285136947971?text=${encodeURIComponent(window.formPesanWa?window.formPesanWa({tema:t.nama}):'Halo NALA DIGITAL, saya mau pesan undangan tema premium '+t.nama)}">Pesan tema ini</a>`;}
  terapkanIsiTema(t);
  pasangFiturPremium(t);
  const dc=document.querySelector('.dresscode');
  if(dc&&!dc.querySelector('.palet-dresscode')){const pal=document.createElement('span');pal.className='palet-dresscode';pal.setAttribute('aria-label','Palet warna dresscode');
    pal.innerHTML=[t.utama,t.aksen,t.lembut,t.bg].map(c=>`<span style="background:${c}"></span>`).join('');dc.appendChild(pal);}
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
    panel.innerHTML=`<img class="panel-gunungan" src="${A.gunungan}" alt=""><div class="panel-label">The Wedding Of</div><div class="panel-script">Rizki &amp; Ayu</div><div class="panel-tanggal">MINGGU · 14 FEBRUARI 2027</div><img class="panel-bunga" src="${B.bunga}" alt="">`;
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
    pembuka.innerHTML=`<div class="joglo-lapis"><img class="joglo-img" src="${B.joglo}" alt="Ilustrasi joglo Jawa dengan janur dan pohon ukiran"><div class="pembuka-overlay"><span class="pembuka-tag">Jawa Keraton</span><div class="pembuka-nama">Rizki &amp; Ayu</div><p class="pembuka-teks">${(ISI_TEMA['jawa-keraton']||{}).buka||''}</p><span class="pembuka-tanggal">Minggu · 14 Februari 2027</span></div></div>`;
    isi.prepend(pembuka);pembuka.classList.add('tampil');
    const imgPembuka=pembuka.querySelector('.joglo-img,.ilustrasi-img');
    const aturRasio=()=>{if(imgPembuka&&imgPembuka.naturalWidth){const lapis=imgPembuka.parentElement;const rasio=Math.max(.8,Math.min(1.55,imgPembuka.naturalWidth/imgPembuka.naturalHeight));lapis.style.aspectRatio=String(rasio);}};
    if(imgPembuka){if(imgPembuka.complete)aturRasio();else imgPembuka.addEventListener('load',aturRasio);}
    if(gerak){let tick=false;addEventListener('scroll',()=>{if(tick)return;tick=true;
      requestAnimationFrame(()=>{const r=pembuka.getBoundingClientRect();
        const img=pembuka.querySelector('.joglo-img');
        if(img&&r.bottom>0&&r.top<innerHeight)img.style.transform=`translateY(${Math.max(-14,Math.min(14,(-r.top)*0.05))}px) scale(1.1)`;
        tick=false;});},{passive:true});}
    /* gunungan motif berulang, ukuran beda antar bagian */
    const ukuran=[46,58,50,64,48,56];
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
        const gp=pembuka.querySelector('.pembuka-nama');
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
    panel.innerHTML=`<img class="panel-ornamen" src="${A.ornamen}" alt=""><div class="panel-label">The Wedding Of</div><div class="panel-script">Rizki &amp; Ayu</div><div class="panel-tanggal">MINGGU · 14 FEBRUARI 2027</div><div class="panel-tema-nama">${escPremium(t.nama)}</div>`;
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
    pembuka.innerHTML=`<div class="ilustrasi-lapis"><img class="ilustrasi-img" src="${A.ilustrasi}" alt="Ilustrasi pembuka tema ${escPremium(t.nama)}"><div class="pembuka-overlay"><span class="pembuka-tag">${escPremium(t.nama)}</span><div class="pembuka-nama">Rizki &amp; Ayu</div><p class="pembuka-teks">${escPremium((ISI_TEMA[t.slug]||{}).buka||'')}</p><span class="pembuka-tanggal">Minggu · 14 Februari 2027</span></div></div>`;
    isi.prepend(pembuka);pembuka.classList.add('tampil');
    const imgPembuka=pembuka.querySelector('.joglo-img,.ilustrasi-img');
    const aturRasio=()=>{if(imgPembuka&&imgPembuka.naturalWidth){const lapis=imgPembuka.parentElement;const rasio=Math.max(.8,Math.min(1.55,imgPembuka.naturalWidth/imgPembuka.naturalHeight));lapis.style.aspectRatio=String(rasio);}};
    if(imgPembuka){if(imgPembuka.complete)aturRasio();else imgPembuka.addEventListener('load',aturRasio);}
    if(gerak){let tick=false;addEventListener('scroll',()=>{if(tick)return;tick=true;
      requestAnimationFrame(()=>{const r=pembuka.getBoundingClientRect();
        const img=pembuka.querySelector('.ilustrasi-img');
        if(img&&r.bottom>0&&r.top<innerHeight)img.style.transform=`translateY(${Math.max(-14,Math.min(14,(-r.top)*0.05))}px) scale(1.1)`;
        document.querySelectorAll('.ornamen-divider-img').forEach(g=>{const gr=g.getBoundingClientRect();
          if(gr.bottom>0&&gr.top<innerHeight)g.style.translate=`0 ${((innerHeight/2-gr.top)*0.04).toFixed(1)}px`;});
        tick=false;});},{passive:true});}
    const ukuran=[46,58,50,64,48,56];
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
        const gp=pembuka.querySelector('.pembuka-nama');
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
