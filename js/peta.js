'use strict'
// Peta perjalanan hutan → sungai → desa (dibuka dari menu).
// - Tempat yang pernah dibuka disimpan di peramban, jadi peta tetap aktif setelah MAIN LAGI.
//   Hanya MAIN BARU yang menghapusnya, bersama poin dan lencana.
// - Jalan yang dilalui pada permainan sekarang digambar sebagai jejak kaki Kiko.
// - Cabang yang belum pernah dibuka abu-abu dengan tanda tanya.
// - Simpul hewan yang sudah ditemui berwarna; bintang menyala bila lencananya sudah didapat (lencana.js).
// - Saat peta dibuka, kepala Kiko berjalan dari tempat sebelumnya ke tempat sekarang.
const SIMPUL=[
 {kode:['01','02'],nama:'Hutan',gambar:'hutan.png',x:150,y:270},
 {kode:['03a'],nama:'Bebek',gambar:'kepala/bebek.webp',x:440,y:130,hewan:true},
 {kode:['03b'],nama:'Bubu',gambar:'kepala/bubu.webp',x:440,y:410,hewan:true},
 {kode:['04'],nama:'Sungai',gambar:'sungai.png',x:730,y:270},
 {kode:['05a'],nama:'Kura-kura',gambar:'kepala/kurakura.webp',x:1020,y:130,hewan:true},
 {kode:['05b'],nama:'Kuda nil',gambar:'kepala/kudanil.webp',x:1020,y:410,hewan:true},
 {kode:['06'],nama:'Desa',gambar:'desa.png',x:1310,y:270,ibu:true}
]
const GARIS=[[0,1],[0,2],[1,3],[2,3],[3,4],[3,5],[4,6],[5,6]]
const codeOf=s=>s.split('-')[0]
const PETA_SIMPAN='kiko-peta'
const opened=new Set(JSON.parse(localStorage.getItem(PETA_SIMPAN)||'[]'))
// Dipanggil setiap adegan tampil (alur.js).
function rememberPlace(scene){
 const code=codeOf(scene)
 if(!SIMPUL.some(n=>n.kode.includes(code))||opened.has(code))return
 opened.add(code);localStorage.setItem(PETA_SIMPAN,JSON.stringify([...opened]))
}
// MAIN BARU: peta kembali kosong.
function forgetPlaces(){opened.clear();localStorage.removeItem(PETA_SIMPAN)}
const nodeOf=code=>SIMPUL.findIndex(n=>n.kode.includes(code))
// Jejak kaki di sepanjang garis a→b, tidak menutupi lingkaran simpul (jari-jari ±110).
function footprints(p,q){
 const dx=q.x-p.x,dy=q.y-p.y,len=Math.hypot(dx,dy),deg=Math.atan2(dy,dx)*180/Math.PI
 let out=''
 for(let d=115,i=0;d<len-110;d+=46,i++){
  const side=i%2?9:-9,x=p.x+dx*d/len-dy/len*side,y=p.y+dy*d/len+dx/len*side
  out+='<use href="#tapak" transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+') rotate('+(deg+90).toFixed(1)+')"/>'
 }
 return out
}
function drawMap(){
 const run=[...trail.map(([s])=>codeOf(s)),codeOf(id)],seen=new Set(run),now=codeOf(id)
 const walked=n=>n.kode.some(k=>seen.has(k)),open=n=>walked(n)||n.kode.some(k=>opened.has(k))
 // Garis tempat Kiko berjalan pada permainan ini: pasangan simpul berurutan di riwayat.
 const steps=new Set()
 run.map(nodeOf).filter(i=>i>=0).reduce((a,b)=>{if(a!==b)steps.add(Math.min(a,b)+'-'+Math.max(a,b));return b},-1)
 const lines=GARIS.map(([a,b])=>{
  const p=SIMPUL[a],q=SIMPUL[b],key=a+'-'+b
  if(steps.has(key))return footprints(p,q)
  return '<line x1="'+p.x+'" y1="'+p.y+'" x2="'+q.x+'" y2="'+q.y+'" class="'+(open(p)&&open(q)?'pernah':'')+'"/>'
 }).join('')
 const animals=SIMPUL.filter(n=>n.hewan),won=n=>badges.has(n.kode[0])
 $('lencana-peta').innerHTML=animals.map(n=>'<i class="'+(won(n)?'dapat':'')+'" title="'+n.nama+'"></i>').join('')
 $('lencana-peta').setAttribute('aria-label','Lencana '+badges.size+' dari '+animals.length)
 // Simpul yang sudah terbuka bisa diketuk untuk pindah ke adegan itu; simpul lain terkunci.
 const nodes=SIMPUL.map(n=>{
  const code=[...n.kode].reverse().find(k=>seen.has(k)||opened.has(k))
  return '<button class="simpul'+(open(n)?' lewat':' kunci')+(walked(n)?' kini-jalan':'')+(n.kode.includes(now)?' kini':'')+'" style="left:'+n.x+'px;top:'+n.y+'px"'
  +(open(n)?' data-kode="'+code+'" aria-label="Ke '+n.nama+'"':' disabled aria-label="'+n.nama+' belum terbuka"')+'>'
  +'<span style="background-image:url('+root+n.gambar+')"></span><b>'+n.nama+'</b>'
  +(n.ibu?'<i style="background-image:url('+root+'kepala/ibu.webp)"></i>':'')
  +(n.hewan&&won(n)?'<em class="bintang" aria-hidden="true"></em>':'')
  +(open(n)?'':'<em class="tanya" aria-hidden="true">?</em>')+'</button>'
 }).join('')
 $('jalur').innerHTML='<svg viewBox="0 0 1460 540" aria-hidden="true"><defs><symbol id="tapak" viewBox="-12 -14 24 28" width="24" height="28" x="-12" y="-14">'
  +'<ellipse cx="0" cy="4" rx="7" ry="8"/><circle cx="-7" cy="-7" r="3.2"/><circle cx="0" cy="-10" r="3.2"/><circle cx="7" cy="-7" r="3.2"/></symbol></defs>'
  +lines+'</svg>'+nodes+'<img class="kiko-peta" src="'+root+'kepala/kiko.webp" alt="Kiko di sini">'
 walkKiko(run.map(nodeOf).filter(i=>i>=0))
}
// Kepala Kiko berjalan dari tempat sebelumnya ke tempat sekarang.
function walkKiko(path){
 const head=$('jalur').querySelector('.kiko-peta'),to=SIMPUL[path[path.length-1]]
 if(!to){head.remove();return}
 const prev=[...path].reverse().find(i=>SIMPUL[i]!==to),from=prev==null?to:SIMPUL[prev]
 const at=n=>({left:(n.x-90)+'px',top:(n.y-125)+'px'})
 Object.assign(head.style,at(to))
 if(from!==to)head.animate([at(from),at(from),at(to)],{duration:1800,easing:'ease-in-out'})
}
// Pindah ke adegan dari peta: bila adegan itu ada di riwayat, riwayat dipotong sampai sebelumnya.
let jumping=false
function jump(code){
 const at=trail.findIndex(([s])=>codeOf(s)===code)
 if(at>=0)trail=trail.slice(0,at)
 jumping=true;$('peta').close()
 const start=()=>{stop();leaving=false;id=Object.keys(scenes).find(k=>codeOf(k)===code);line=0;showScene()}
 if(id===STORY.awal)enterStory(start);else start()
}
$('jalur').onclick=e=>{const b=e.target.closest('button[data-kode]');if(b)jump(b.dataset.kode)}
$('buka-peta').onclick=()=>{stop();drawMap();$('peta').showModal()}
$('tutup-peta').onclick=()=>$('peta').close()
// Peristiwa close datang terlambat, jadi penanda jumping baru dibersihkan di sini.
$('peta').onclose=()=>{if(jumping)jumping=false;else resume()}
