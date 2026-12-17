'use strict'
// Menu guru: satu tombol di kiri bawah membuka papan berisi Peta, Kembali, Lanjut, Layar penuh, dan Main baru.
// Narasi berhenti selama menu atau peta terbuka, lalu dilanjutkan dari kalimat yang sama saat ditutup.
const menuBoard=$('papan-menu')
function openMenu(){
 closeSound();stop();menuBoard.hidden=false;stage.classList.add('menu-buka')
 $('menu').setAttribute('aria-expanded','true');$('menu').innerHTML=svg('tutup')
}
function closeMenu(){
 // Panel suara (suara.js) bisa belum termuat saat layar pertama digambar.
 if(typeof closeSound==='function')closeSound()
 menuBoard.hidden=true;stage.classList.remove('menu-buka')
 $('menu').setAttribute('aria-expanded','false');$('menu').innerHTML=svg('menu')
}
function resume(){if(!stage.classList.contains('memilih')&&!leaving)read()}
$('menu').onclick=()=>{if(menuBoard.hidden)openMenu();else{closeMenu();resume()}}
// Menu tetap terbuka saat Kembali, Lanjut, atau Layar penuh diketuk, supaya guru bisa mengetuk berkali-kali;
// hanya Peta dan Main baru (yang membuka jendela) menutupnya. Tombol menu sendiri berfungsi buka/tutup.
for(const key of ['buka-peta','baru'])$(key).addEventListener('click',closeMenu,{capture:true})

// Peta konsep perjalanan: tempat (lingkaran latar) dan tokoh di setiap cabang (lingkaran kepala).
// Simpul yang sudah dilewati menyala dan garisnya tegas; Kiko kecil menandai tempat sekarang.
const SIMPUL=[
 {kode:['01','02'],nama:'Hutan',gambar:'hutan.png',x:150,y:270},
 {kode:['03a'],nama:'Bebek',gambar:'kepala/bebek.webp',x:440,y:130},
 {kode:['03b'],nama:'Bubu',gambar:'kepala/bubu.webp',x:440,y:410},
 {kode:['04'],nama:'Sungai',gambar:'sungai.png',x:730,y:270},
 {kode:['05a'],nama:'Kura-kura',gambar:'kepala/kurakura.webp',x:1020,y:130},
 {kode:['05b'],nama:'Kuda nil',gambar:'kepala/kudanil.webp',x:1020,y:410},
 {kode:['06'],nama:'Desa',gambar:'desa.png',x:1310,y:270,ibu:true}
]
const GARIS=[[0,1],[0,2],[1,3],[2,3],[3,4],[3,5],[4,6],[5,6]]
const codeOf=s=>s.split('-')[0]
function drawMap(){
 const seen=new Set([...trail.map(([s])=>codeOf(s)),codeOf(id)]),now=codeOf(id)
 const on=n=>n.kode.some(k=>seen.has(k))
 const lines=GARIS.map(([a,b])=>{
  const p=SIMPUL[a],q=SIMPUL[b]
  return '<line x1="'+p.x+'" y1="'+p.y+'" x2="'+q.x+'" y2="'+q.y+'" class="'+(on(p)&&on(q)?'jalan':'')+'"/>'
 }).join('')
 // Simpul yang sudah dilewati berupa tombol untuk kembali ke adegan itu; simpul lain terkunci.
 const nodes=SIMPUL.map(n=>'<button class="simpul'+(on(n)?' lewat':'')+(n.kode.includes(now)?' kini':'')+'" style="left:'+n.x+'px;top:'+n.y+'px"'
  +(on(n)?' data-kode="'+[...n.kode].reverse().find(k=>seen.has(k))+'" aria-label="Kembali ke '+n.nama+'"':' disabled')+'>'
  +'<span style="background-image:url('+root+n.gambar+')"></span><b>'+n.nama+'</b>'
  +(n.ibu?'<i style="background-image:url('+root+'kepala/ibu.webp)"></i>':'')
  +(n.kode.includes(now)?'<img src="'+root+'kepala/kiko.webp" alt="Kiko di sini">':'')+'</button>').join('')
 $('jalur').innerHTML='<svg viewBox="0 0 1460 540" aria-hidden="true">'+lines+'</svg>'+nodes
}
// Kembali ke adegan dari peta: riwayat dipotong sampai sebelum adegan itu, lalu adegan diputar dari awal.
let jumping=false
function jump(code){
 const at=trail.findIndex(([s])=>codeOf(s)===code)
 if(at>=0)trail=trail.slice(0,at)
 jumping=true;$('peta').close();jumping=false
 stop();leaving=false;id=Object.keys(scenes).find(k=>codeOf(k)===code);line=0;showScene()
}
$('jalur').onclick=e=>{const b=e.target.closest('button[data-kode]');if(b)jump(b.dataset.kode)}
$('buka-peta').onclick=()=>{stop();drawMap();$('peta').showModal()}
$('tutup-peta').onclick=()=>$('peta').close()
$('peta').onclose=()=>{if(!jumping)resume()}
