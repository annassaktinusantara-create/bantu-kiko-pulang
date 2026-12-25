'use strict'
// Gambar dunia cerita: latar, sprite tokoh dari video Gemini, dan reaksi per kalimat.
const $=id=>document.getElementById(id)
const stage=$('panggung'), sky=$('dunia'), world=$('pentas'), scenes=STORY.adegan
const icons={
 play:'<path fill="currentColor" stroke="none" d="M14 10Q14 3 21 7L55 27Q64 32 55 37L21 57Q14 61 14 54Z"/>',
 layar:'<path d="M23 9H9V23M41 9H55V23M23 55H9V41M41 55H55V41"/>',
 menu:'<path d="M12 18H52M12 32H52M12 46H52"/>',
 tutup:'<path d="M16 16L48 48M48 16L16 48"/>',
 peta:'<path d="M8 14L24 8L40 14L56 8V50L40 56L24 50L8 56Z"/><path d="M24 8V50M40 14V56"/>',
 kecil:'<path d="M8 22H22V8M56 22H42V8M8 42H22V56M56 42H42V56"/>',
 rumah:'<path d="M7 30L32 8L57 30M14 25V55H26V38H38V55H50V25"/>',
 mundur:'<path d="M54 32H10M30 12L10 32L30 52"/>',
 lanjut:'<path d="M10 32H54M34 12L54 32L34 52"/>',
 putar:'<path d="M50 22A21 21 0 1 0 53 40"/><path d="M52 8V23H37"/>',
 ulang:'<path d="M8 25H18L33 13V51L18 39H8Z" fill="currentColor"/><path d="M43 22Q52 32 43 42M51 12Q69 32 51 52"/>',
 suara:'<path d="M24 46V15L51 9V39M24 23L51 17"/><ellipse cx="15" cy="47" rx="9" ry="7" fill="currentColor"/><ellipse cx="42" cy="40" rx="9" ry="7" fill="currentColor"/>',
 jejak:'<g fill="currentColor" stroke="none"><ellipse cx="16" cy="36" rx="9" ry="14" transform="rotate(-17 16 36)"/><ellipse cx="22" cy="56" rx="7" ry="5"/><ellipse cx="46" cy="16" rx="9" ry="14" transform="rotate(17 46 16)"/><ellipse cx="40" cy="36" rx="7" ry="5"/></g>'
}
function svg(name){return '<svg aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>'}
for(const key of ['layar','mundur','ulang','lanjut','play','menu'])$(key).insertAdjacentHTML('afterbegin',svg(key))
$('buka-peta').insertAdjacentHTML('afterbegin',svg('peta'));$('layar-menu').insertAdjacentHTML('afterbegin',svg('layar'))
$('baru').insertAdjacentHTML('afterbegin',svg('putar'));$('ke-beranda').insertAdjacentHTML('afterbegin',svg('rumah'));$('peta-awal').insertAdjacentHTML('afterbegin',svg('peta'))
const root='assets/images/'
const places=['hutan','sungai','desa']
// Posisi tokoh dirancang untuk jendela setinggi 762 px; geser ke bawah agar latar 16:9 memenuhi layar.
const offset={hutan:280,sungai:280,desa:238}
// Latar khusus: adegan 3a dan 3b memakai hutan tanpa pohon besar agar terasa sudah pindah tempat.
const LATAR={'03a':'hutan-jalan','03b':'hutan-jalan'}
function placeOf(id){const c=id.split('-')[0];return c==='06'?'desa':/^(04|05)/.test(c)?'sungai':'hutan'}
function resize(){
 // clientWidth, bukan innerWidth: di HP innerWidth ikut membesar oleh panggung yang belum diperkecil.
 const page=document.documentElement,scale=Math.min(page.clientWidth/1920,page.clientHeight/1080)
 stage.style.transform='translate(-50%, -50%) scale('+scale+')'
 stage.style.setProperty('--skala',Math.min(1,scale))
}
resize();window.addEventListener('resize',resize)
let anim=0
function element(cls,x,y,w){
 const el=document.createElement('div');el.className=cls
 el.style.left=x+'px';el.style.top=y+'px';if(w)el.style.width=w+'px'
 world.append(el);return el
}
const ibu=new Image();ibu.alt='';ibu.src=root+'ibu.webp'

// Gerak diam yang tenang: paruh akhir "dengar" (Kiko sudah tersenyum, ekor bergoyang) diputar maju-mundur.
GERAK.tenang={...GERAK.dengar,loop:true,n:28,lembar:'dengar',urut:[...Array(28).keys()].map(i=>i<15?15+i:43-i)}

// Mesin sprite: satu putaran animasi untuk semua lembar sprite, 12 gambar per detik.
const sprites=new Set()
// Sprite ditempatkan pada jangkar kakinya (ax, ay) dan diperbesar dengan faktor k dari klip.js,
// sehingga telapak kaki tetap di (x, feet) dan tinggi Kiko sama untuk setiap gerak.
// hold: gerak sekali berhenti di gambar terakhir.
function sprite(name,x,feet,s,flip=false,onEnd=null,hold=false){
 const m=GERAK[name],el=document.createElement('div'),z=s*m.k
 el.className='sprite'
 el.style.cssText='width:'+m.w*z+'px;height:'+m.h*z+'px;left:'+(x-(flip?m.w-m.ax:m.ax)*z)+'px;top:'+(feet-m.ay*z)+'px;background-image:url('+root+'gerak/'+(m.lembar||name)+'.webp);background-size:'+m.cols*m.w*z+'px auto'+(flip?';transform:scaleX(-1)':'')
 const obj={el,m,s:z,onEnd,hold,start:performance.now()}
 sprites.add(obj);world.append(el);return obj
}
// fade: sprite lama memudar singkat agar pergantian gerak tidak meloncat.
function drop(obj,fade=false){
 if(!obj)return
 if(!fade){sprites.delete(obj);obj.el.remove();return}
 obj.el.classList.add('keluar');setTimeout(()=>{sprites.delete(obj);obj.el.remove()},180)
}
function tick(now){
 for(const o of sprites){
  let f=Math.floor((now-o.start)/1000*12)
  if(o.m.loop)f%=o.m.n
  else if(f>=o.m.n){f=o.m.n-1;if(o.onEnd){const cb=o.onEnd;o.onEnd=null;cb()}}
  if(o.m.urut)f=o.m.urut[f]
  o.el.style.backgroundPosition=(-(f%o.m.cols)*o.m.w*o.s)+'px '+(-Math.floor(f/o.m.cols)*o.m.h*o.s)+'px'
 }
 requestAnimationFrame(tick)
}
requestAnimationFrame(tick)

// Kiko: berjalan dengan sprite langkah, lalu berganti gerakan sesuai kalimat.
let kiko=null
// opt.hold: berhenti di gambar terakhir; opt.done: dipanggil saat gerak sekali selesai (ganti kembali ke rest).
function kikoDo(state,opt={}){
 if(!kiko||kiko.walking)return
 const loop=GERAK[state].loop,me=kiko,seq=me.seq
 if(loop)me.rest=state
 // Gerak berulang yang sedang berjalan tidak dimulai ulang saat kalimat berganti (tidak tersentak ke frame awal).
 const at=[state,me.x,me.feet,me.s,me.flip].join()
 if(loop&&!opt.hold&&me.obj?.at===at&&me.obj.el?.isConnected)return
 drop(me.obj,true)
 // Bila kalimat berganti saat gerak sekali masih berjalan, rangkaian lama dibatalkan,
 // tetapi Kiko tetap kembali ke gerak diam agar tidak membeku di gambar terakhir.
 let obj=null
 const end=loop||opt.hold?null:()=>{
  if(kiko!==me)return
  if(me.seq===seq){if(opt.done)opt.done();else kikoDo(me.rest)}
  else if(me.obj===obj)kikoDo(me.rest)
 }
 obj=me.obj=sprite(state,me.x,me.feet,me.s,me.flip,end,opt.hold);obj.at=at
}
// Kiko berpindah tempat di dalam adegan, lalu done (atau kembali ke rest).
function kikoWalkTo(to,done){
 const me=kiko;if(!me||me.walking)return
 // Sudah di tujuan (mis. saat Ulangi): tidak perlu berjalan di tempat.
 if(Math.abs(to-me.x)<5){if(done)done();else kikoDo(me.rest);return}
 const seq=me.seq;drop(me.obj,true);me.obj=null;me.shade?.remove();me.walking=true
 walk(me.x,to,me.feet,me.s,Math.max(.4,Math.abs(to-me.x)/290),me.rest,()=>{
  if(kiko!==me)return
  me.x=to;me.flip=false;me.walking=false;me.shade=element('bayang',to,me.feet,300*me.s)
  if(me.seq!==seq){kikoDo(me.rest);const next=me.pending;me.pending=null;next?.()}
  else if(done)done();else kikoDo(me.rest)
 })
}
function frameOf(cat,n){cat.style.backgroundPosition=(-660*(n%6))+'px '+(-520*Math.floor(n/6))+'px'}
// Sel langkah 660x520: telapak kaki di (356, 497), juga titik asal skala di css .actor.
function placeWalker(cat,x,feet,sx,sy){cat.style.transform='translate('+(x-356)+'px,'+(feet-497)+'px) scale('+sx+','+sy+')'}
// Selama rest masih "menangis" langkahnya berurai air mata; setelah itu memakai langkah yang tersenyum.
function walk(from,to,feet,s,seconds,rest,done){
 const shade=element('bayang',from,feet,330*s),cat=element(rest==='menangis'?'actor':'actor tenang',0,0),flip=to<from?-1:1
 const start=performance.now();let step=-1
 const place=x=>{placeWalker(cat,x,feet,flip*s,s);shade.style.left=x+'px'}
 place(from)
 function frame(now){
  const t=Math.min(1,(now-start)/(1000*seconds)),x=from+(to-from)*t
  const f=Math.floor(t*seconds*12)
  frameOf(cat,f%LANGKAH);place(x)
  // Bunyi langkah setiap setengah detik selama Kiko berjalan.
  if(Math.floor(f/6)!==step){step=Math.floor(f/6);sfx('langkah',.3)}
  if(t<1)anim=requestAnimationFrame(frame)
  else{shade.remove();cat.classList.add('keluar');setTimeout(()=>cat.remove(),180);done?.()}
 }
 anim=requestAnimationFrame(frame)
}
function kikoEnter(from,to,feet,s,seconds,rest='menangis'){
 const me={x:to,feet,s,flip:false,rest,walking:true,standing:true,seq:0}
 kiko=me
 walk(from,to,feet,s,seconds,rest,()=>{
  if(kiko!==me)return
  me.shade=element('bayang',to,feet,300*s);me.walking=false
  kikoDo(me.rest);const next=me.pending;me.pending=null;next?.()
 })
}
// Kiko berjalan keluar layar ke arah dx; done dipanggil setelah ia hilang.
function kikoExit(dx,done){
 if(!kiko||kiko.walking||!kiko.standing){done();return}
 const k=kiko,to=dx>0?2150:-250;kiko=null;drop(k.obj);k.shade?.remove()
 walk(k.x,to,k.feet,k.s,Math.abs(to-k.x)/620,k.rest,done)
}
// Pembuka: Kiko mengitari pohon (pusat x 920, jari-jari 500) di luar akar dalam 12 detik per putaran.
// Kaki selalu menapak tanah: jalur depan turun sampai y 940, jalur belakang tetap di jalur rumput (y 770–795)
// dan hanya mengecil, supaya Kiko tidak tampak melayang di atas semak.
// Kiko baru tertutup batang dan rumput pangkal pohon saat d < -0,15; saat itu tubuhnya sudah lepas dari tepi batang.
// openStart digeser openingFrom() agar Kiko mulai dari depan pohon saat loading setelah PLAY.
let openPos=null,openStart=0
function openingFrom(angle){openStart=performance.now()-(angle-.45)*6000/Math.PI}
function opening(){
 const shade=element('bayang',0,0,330),cat=element('actor',0,0)
 openStart=performance.now()
 const trunk=element('batang',0,0)
 function frame(now){
  const time=(now-openStart)/1000,t=time*Math.PI/6+.45
  const x=920+500*Math.sin(t),d=Math.cos(t),back=d<0
  const y=back?795+25*d:795+145*d,scale=back?.80+.25*d:.80+.21*d,behind=d<-.15
  openPos={x,front:d>0}
  frameOf(cat,Math.floor(now/1000*12)%LANGKAH)
  placeWalker(cat,x,y,d<0?-scale:scale,scale)
  trunk.style.visibility=behind?'visible':'hidden'
  shade.style.cssText='width:'+330*scale+'px;left:'+x+'px;top:'+y+'px;opacity:'+(behind?0:1)
  anim=requestAnimationFrame(frame)
 }
 frame(openStart)
}
function ambient(place){
 if(place==='sungai')for(let i=0;i<5;i++){
  const k=element('kilau',120+i*370,520+(i%2)*90,260);k.style.animationDelay=(-i*1.3)+'s'
 }
 for(let i=0;i<(place==='sungai'?3:6);i++){
  const leaf=element('daun',150+i*310,-320-(i%3)*60);leaf.style.animationDelay=(-i*2.1)+'s'
  leaf.style.animationDuration=(9+i%3*2)+'s'
 }
}
// Tokoh pendamping yang dapat berganti gerakan (misalnya kuda nil bersin).
const cast={}
function friend(name,x,feet,s,flip=false){cast[name]={x,feet,s,flip,obj:sprite(name,x,feet,s,flip)}}
function friendDo(name,state,back){
 const c=cast[name];if(!c)return
 drop(c.obj);c.obj=sprite(state,c.x,c.feet,c.s,c.flip,back?()=>friendDo(name,back):null)
}
// Kiko terbang melengkung dari punggung kuda nil ke seberang sungai.
// flying menyimpan sprite yang sedang terbang agar bisa dihapus bila kalimat diulang di tengah jalan.
let flying=null
function fly(x0,y0,x1,y1,s,seconds,done){
 drop(kiko?.obj);kiko=null;if(flying)drop(flying)
 const fl=flying=sprite('terlempar',x0,y0,s),start=performance.now(),m=GERAK.terlempar
 sfx('peluit',.5)
 function frame(now){
  const t=Math.min(1,(now-start)/(1000*seconds)),x=x0+(x1-x0)*t,y=y0+(y1-y0)*t-420*Math.sin(Math.PI*t)
  fl.el.style.left=(x-m.ax*fl.s)+'px';fl.el.style.top=(y-m.ay*fl.s)+'px';fl.el.style.rotate=(t*360)+'deg'
  if(t<1)anim=requestAnimationFrame(frame);else{drop(fl);flying=null;sfx('mendarat',.7);done()}
 }
 anim=requestAnimationFrame(frame)
}
// Susunan awal tiap adegan.
const SETUP={
 // Setelah PLAY, Kiko melanjutkan langkah dari tempatnya di pembuka menuju bawah pohon.
 '01':()=>{
  const from=openPos?.front?openPos.x:-200
  kikoEnter(from,1010,686,.97,Math.max(.8,Math.abs(1010-from)/290))
 },
 // Adegan 2: jejak besar di kanan (arah papan "Ikut jejak"), semak di kiri (arah papan "Ikut suara").
 '02':()=>{
  // Semak dibuat lebih dulu agar tergambar di belakang Kiko yang masuk dari kiri.
  element('semak',-30,337,420)
  kikoEnter(-200,900,683,.88,4)
  for(let i=0;i<5;i++){const f=element('jejak',1130+i*120,540-i*24,150-i*16);f.innerHTML=svg('jejak');f.style.animationDelay=(i*.3)+'s'}
 },
}
// Adegan 1: bayangan Ibu muncul samar di samping Kiko lalu memudar ("Tadi, Ibu ada di sini").
function memory(){
 const img=new Image();img.alt='';img.src=root+'ibu.webp';img.className='kenangan';img.width=600
 img.style.left=(1600-300)+'px';img.style.top=(690-600*.844)+'px';world.append(img)
}
// Adegan 1: Kiko mencari ibunya, berjalan ke kiri, menoleh, ke kanan, menoleh, lalu kembali ke bawah pohon.
function search(){
 const home=kiko.x
 kikoWalkTo(home-260,()=>{kiko.flip=true;kikoDo('menoleh',{done:()=>
  kikoWalkTo(home+260,()=>{kiko.flip=false;kikoDo('menoleh',{done:()=>kikoWalkTo(home)})})})})
}
// Adegan 2: jejak menyala satu per satu; semak (gambar G12) bergoyang dan bergema.
function showPrints(){document.querySelectorAll('.jejak').forEach(f=>f.classList.add('tampak'))}
function rustle(sound){
 const b=document.querySelector('.semak');if(!b)return
 b.classList.remove('goyang');void b.offsetWidth;b.classList.add('goyang');sfx('semak',.6)
 if(sound){meow();for(let i=0;i<3;i++){const g=element('gema',400,470,90+i*40);g.style.height=g.style.width;g.style.animationDelay=(i*.3)+'s';g.onanimationend=()=>g.remove()}}
}
// Reaksi tokoh menurut kalimat yang sedang dibaca.
const REAKSI={
 '01':{
  1:()=>{kikoDo('menangis');sfx('tangis',.45)},
  2:()=>{memory();kiko.flip=false;kikoDo('menoleh',{hold:true})},
  3:()=>{kiko.flip=true;kikoDo('menoleh')},
  4:()=>{kiko.flip=false;kikoDo('menoleh')},
  5:()=>kikoDo('kaget'),
  6:search,
  8:()=>{kiko.flip=false;kikoDo('tatap',{hold:true})}
 },
 '02':{
  1:()=>{kiko.flip=true;kikoDo('menoleh',{done:()=>{kiko.flip=false;kikoDo('menoleh')}})},
  2:()=>{showPrints();kiko.flip=false;kikoDo('kaget',{done:()=>kikoDo('menoleh',{hold:true})})},
  3:()=>kikoWalkTo(1060,()=>kikoDo('menoleh',{hold:true})),
  4:()=>{rustle(false);kiko.flip=true;kikoDo('kaget',{done:()=>kikoDo('menoleh',{hold:true})})},
  5:()=>{rustle(true);kiko.flip=true;kikoDo('dengar',{hold:true})},
  6:()=>kikoWalkTo(900,()=>{kiko.flip=true;kikoDo('menoleh',{done:()=>{kiko.flip=false;kikoDo('menoleh',{hold:true})}})})
 }
}
function illustrate(id){
 const code=id.split('-')[0],home=id===STORY.awal,place=placeOf(id)
 cancelAnimationFrame(anim);for(const o of [...sprites])drop(o);world.replaceChildren()
 kiko=null;for(const k in cast)delete cast[k]
 sky.className=place+(home?'':' adegan')
 sky.style.backgroundImage='url('+root+(LATAR[code]||place)+'.png)'
 world.style.transform=home?'':'translateY('+offset[place]+'px)'
 if(home){opening();return}
 ambient(place)
 SETUP[code]()
}
// Reaksi yang datang saat Kiko masih berjalan masuk ditunda sampai ia berhenti.
function react(id,line){
 const fn=REAKSI[id.split('-')[0]]?.[line]
 // Kalimat baru membatalkan rangkaian gerak kalimat sebelumnya.
 if(kiko){kiko.seq=(kiko.seq||0)+1;kiko.pending=null}
 // Kalimat tanpa reaksi melepas pose tahan (hold) agar Kiko kembali bergerak diam.
 if(!fn){if(kiko&&!kiko.walking&&kiko.obj?.hold)kikoDo(kiko.rest);return}
 if(kiko?.walking)kiko.pending=fn;else if(kiko||cast.kudanil||cast.ibu)fn()
}
// Adegan tanpa cabang yang tetap menunggu ketukan anak sebelum pindah (label papan).
const KETUK={'03a-bebek':'Ke sungai!','03b-bubu':'Ke sungai!'}
// Papan pilihan di dalam adegan (koordinat layar, titik tengah atas), urut sesuai story.js.
const PAPAN={
 '01-di-bawah-pohon':[[1560,600]],
 '02-hilang':[[1500,600],[400,600]],
 '03a-bebek':[[1680,600]],
 '03b-bubu':[[1640,600]],
 '04-sungai':[[700,900],[1420,900]],
 // Adegan 6: di depan semak kiri, supaya tidak menutupi Kiko dan Ibu yang berpelukan di kanan.
 '06-desa':[[560,560]]
}
const images=[ibu,...[...places.map(n=>n+'.png'),'hutan-jalan.png','langkah.webp','langkah-tenang.webp','poster-kiko.png',...Object.keys(GERAK).filter(n=>!GERAK[n].lembar).map(n=>'gerak/'+n+'.webp')].map(file=>{
 const img=new Image();img.src=root+file;return img
})]
Promise.allSettled(images.map(img=>img.decode())).then(()=>stage.dataset.ready='true')
