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
 baru:'<path d="M7 30L32 8L57 30M14 25V55H26V38H38V55H50V25"/>',
 mundur:'<path d="M54 32H10M30 12L10 32L30 52"/>',
 lanjut:'<path d="M10 32H54M34 12L54 32L34 52"/>',
 putar:'<path d="M50 22A21 21 0 1 0 53 40"/><path d="M52 8V23H37"/>',
 ulang:'<path d="M8 25H18L33 13V51L18 39H8Z" fill="currentColor"/><path d="M43 22Q52 32 43 42M51 12Q69 32 51 52"/>',
 suara:'<path d="M24 46V15L51 9V39M24 23L51 17"/><ellipse cx="15" cy="47" rx="9" ry="7" fill="currentColor"/><ellipse cx="42" cy="40" rx="9" ry="7" fill="currentColor"/>',
 jejak:'<g fill="currentColor" stroke="none"><ellipse cx="16" cy="36" rx="9" ry="14" transform="rotate(-17 16 36)"/><ellipse cx="22" cy="56" rx="7" ry="5"/><ellipse cx="46" cy="16" rx="9" ry="14" transform="rotate(17 46 16)"/><ellipse cx="40" cy="36" rx="7" ry="5"/></g>'
}
function svg(name){return '<svg aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>'}
for(const key of ['layar','baru','mundur','ulang','lanjut','play','menu'])$(key).insertAdjacentHTML('afterbegin',svg(key))
$('buka-peta').insertAdjacentHTML('afterbegin',svg('peta'));$('layar-menu').insertAdjacentHTML('afterbegin',svg('layar'))
const root='assets/images/'
const places=['hutan','sungai','desa']
// Posisi tokoh dirancang untuk jendela setinggi 762 px; geser ke bawah agar latar 16:9 memenuhi layar.
const offset={hutan:280,sungai:280,desa:238}
function placeOf(id){const c=id.split('-')[0];return c==='06'?'desa':/^(04|05)/.test(c)?'sungai':'hutan'}
function resize(){
 const scale=Math.min(innerWidth/1920,innerHeight/1080)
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

// Mesin sprite: satu putaran animasi untuk semua lembar sprite, 12 gambar per detik.
const sprites=new Set()
// Sprite ditempatkan pada jangkar kakinya (ax, ay) dan diperbesar dengan faktor k dari klip.js,
// sehingga telapak kaki tetap di (x, feet) dan tinggi Kiko sama untuk setiap gerak.
// hold: gerak sekali berhenti di gambar terakhir.
function sprite(name,x,feet,s,flip=false,onEnd=null,hold=false){
 const m=GERAK[name],el=document.createElement('div'),z=s*m.k
 el.className='sprite'
 el.style.cssText='width:'+m.w*z+'px;height:'+m.h*z+'px;left:'+(x-(flip?m.w-m.ax:m.ax)*z)+'px;top:'+(feet-m.ay*z)+'px;background-image:url('+root+'gerak/'+name+'.webp);background-size:'+m.cols*m.w*z+'px auto'+(flip?';transform:scaleX(-1)':'')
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
 drop(kiko.obj,true)
 const loop=GERAK[state].loop,me=kiko,seq=me.seq
 if(loop)me.rest=state
 // Bila kalimat berganti saat gerak sekali masih berjalan, rangkaian lama dibatalkan,
 // tetapi Kiko tetap kembali ke gerak diam agar tidak membeku di gambar terakhir.
 let obj=null
 const end=loop||opt.hold?null:()=>{
  if(kiko!==me)return
  if(me.seq===seq){if(opt.done)opt.done();else kikoDo(me.rest)}
  else if(me.obj===obj)kikoDo(me.rest)
 }
 obj=me.obj=sprite(state,me.x,me.feet,me.s,me.flip,end,opt.hold)
}
// Kiko berpindah tempat di dalam adegan, lalu done (atau kembali ke rest).
function kikoWalkTo(to,done){
 const me=kiko;if(!me||me.walking)return
 const seq=me.seq;drop(me.obj,true);me.obj=null;me.shade?.remove();me.walking=true
 walk(me.x,to,me.feet,me.s,Math.max(.4,Math.abs(to-me.x)/290),()=>{
  if(kiko!==me)return
  me.x=to;me.flip=false;me.walking=false;me.shade=element('bayang',to,me.feet,300*me.s)
  if(me.seq!==seq){kikoDo(me.rest);const next=me.pending;me.pending=null;next?.()}
  else if(done)done();else kikoDo(me.rest)
 })
}
function frameOf(cat,n){cat.style.backgroundPosition=(-660*(n%6))+'px '+(-520*Math.floor(n/6))+'px'}
// Sel langkah 660x520: telapak kaki di (356, 497), juga titik asal skala di css .actor.
function placeWalker(cat,x,feet,sx,sy){cat.style.transform='translate('+(x-356)+'px,'+(feet-497)+'px) scale('+sx+','+sy+')'}
function walk(from,to,feet,s,seconds,done){
 const shade=element('bayang',from,feet,330*s),cat=element('actor',0,0),flip=to<from?-1:1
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
 walk(from,to,feet,s,seconds,()=>{
  if(kiko!==me)return
  me.shade=element('bayang',to,feet,300*s);me.walking=false
  kikoDo(me.rest);const next=me.pending;me.pending=null;next?.()
 })
}
// Kiko berjalan keluar layar ke arah dx; done dipanggil setelah ia hilang.
function kikoExit(dx,done){
 if(!kiko||kiko.walking||!kiko.standing){done();return}
 const k=kiko,to=dx>0?2150:-250;kiko=null;drop(k.obj);k.shade?.remove()
 walk(k.x,to,k.feet,k.s,Math.abs(to-k.x)/620,done)
}
// Pembuka: Kiko mengitari pohon (pusat x 920, jari-jari 500) di luar akar dalam 12 detik per putaran.
// Kaki selalu menapak tanah: jalur depan turun sampai y 940, jalur belakang tetap di jalur rumput (y 770–795)
// dan hanya mengecil, supaya Kiko tidak tampak melayang di atas semak.
// Kiko baru tertutup batang dan rumput pangkal pohon saat d < -0,15; saat itu tubuhnya sudah lepas dari tepi batang.
let openPos=null
function opening(){
 const shade=element('bayang',0,0,330),cat=element('actor',0,0),start=performance.now()
 const trunk=element('batang',0,0)
 function frame(now){
  const time=(now-start)/1000,t=time*Math.PI/6+.45
  const x=920+500*Math.sin(t),d=Math.cos(t),back=d<0
  const y=back?795+25*d:795+145*d,scale=back?.80+.25*d:.80+.21*d,behind=d<-.15
  openPos={x,front:d>0}
  frameOf(cat,Math.floor(time*12)%LANGKAH)
  placeWalker(cat,x,y,d<0?-scale:scale,scale)
  trunk.style.visibility=behind?'visible':'hidden'
  shade.style.cssText='width:'+330*scale+'px;left:'+x+'px;top:'+y+'px;opacity:'+(behind?0:1)
  anim=requestAnimationFrame(frame)
 }
 frame(start)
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
function bubbles(){sfx('gelembung',.5);for(let i=0;i<4;i++){const b=element('buih',1260+60*i,420,52+i*20);b.style.height=b.style.width;b.style.animationDelay=(-i*.9)+'s'}}
// Kiko terbang melengkung dari punggung kuda nil ke seberang sungai.
function fly(x0,y0,x1,y1,s,seconds,done){
 drop(kiko?.obj);kiko=null
 const fl=sprite('terlempar',x0,y0,s),start=performance.now(),m=GERAK.terlempar
 sfx('peluit',.5)
 function frame(now){
  const t=Math.min(1,(now-start)/(1000*seconds)),x=x0+(x1-x0)*t,y=y0+(y1-y0)*t-420*Math.sin(Math.PI*t)
  fl.el.style.left=(x-m.ax*fl.s)+'px';fl.el.style.top=(y-m.ay*fl.s)+'px';fl.el.style.rotate=(t*360)+'deg'
  if(t<1)anim=requestAnimationFrame(frame);else{drop(fl);sfx('mendarat',.7);done()}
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
 '03a':()=>{kikoEnter(-200,680,680,.81,3);friend('bebek',1298,668,.86,true)},
 '03b':()=>{kikoEnter(-200,699,680,.84,3);friend('bubu',1300,660,.8)},
 '04':()=>{kikoEnter(-120,236,461,.48,2);friend('kurakura',834,649,1.02);element('batu',1320,506)},
 '05a':()=>{friend('kurakura',951,692,1.18);kiko={x:900,feet:430,s:.62,flip:false,rest:'menangis'};kikoDo('menangis')},
 '05b':()=>{friend('kudanil',774,697,1.25);kiko={x:690,feet:300,s:.5,flip:false,rest:'menangis'};kikoDo('menangis')},
 '06':()=>{
  element('poster',1030,175).innerHTML='DI CARI<br>KIKO';setTimeout(()=>sfx('kertas',.5),900)
  element('bayang',1552,664,428);ibu.width=701;ibu.className='idle napas'
  ibu.style.left=(1552-350)+'px';ibu.style.top=(669-701*.844)+'px';world.append(ibu)
  kikoEnter(-200,685,681,.82,3.6)
 }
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
const hug=()=>{
 const k=kiko;if(!k||k.walking)return
 drop(k.obj);k.shade?.remove();kiko=null
 walk(k.x,1260,k.feet,k.s,1.1,()=>{kiko={x:1260,feet:k.feet,s:k.s,flip:false,rest:'tertawa',standing:true};kikoDo('tertawa')})
}
// Reaksi tokoh menurut kalimat yang sedang dibaca.
const REAKSI={
 '01':{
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
 },
 '03a':{1:()=>kikoDo('kaget'),2:()=>kikoDo('dengar'),5:()=>kikoDo('tertawa'),6:()=>kikoDo('dengar')},
 '03b':{2:()=>{meow();kikoDo('kaget')},3:()=>kikoDo('dengar'),4:()=>kikoDo('tertawa'),5:()=>kikoDo('dengar')},
 '04':{2:()=>kikoDo('dengar'),4:()=>kikoDo('kaget'),6:()=>kikoDo('dengar')},
 '05a':{2:()=>{kikoDo('kaget');bubbles()},3:()=>kikoDo('dengar'),5:()=>kikoDo('tertawa')},
 '05b':{1:()=>kikoDo('kaget'),2:()=>kikoDo('kaget'),4:()=>friendDo('kudanil','bersin','kudanil'),
  5:()=>{if(kiko)fly(kiko.x,kiko.feet,1737,462,kiko.s,1.3,()=>{kiko={x:1737,feet:462,s:.62,flip:true,rest:'tertawa',standing:true};kikoDo('tertawa')})}},
 '06':{0:()=>kikoDo('kaget'),2:()=>kikoDo('dengar'),3:()=>kikoDo('dengar'),4:()=>kikoDo('tertawa'),6:hug}
}
function illustrate(id){
 const code=id.split('-')[0],home=id===STORY.awal,place=placeOf(id)
 cancelAnimationFrame(anim);for(const o of [...sprites])drop(o);world.replaceChildren()
 kiko=null;for(const k in cast)delete cast[k]
 sky.className=place+(home?'':' adegan')
 sky.style.backgroundImage='url('+root+place+'.png)'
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
 if(kiko?.walking)kiko.pending=fn;else if(kiko||cast.kudanil)fn()
}
// Papan pilihan di dalam adegan (koordinat layar, titik tengah atas), urut sesuai story.js.
const PAPAN={
 '02-hilang':[[1500,600],[400,600]],
 '04-sungai':[[780,600],[1420,600]],
 '06-desa':[[960,640]]
}
const images=[ibu,...[...places.map(n=>n+'.png'),'langkah.webp','poster-kiko.png',...Object.keys(GERAK).map(n=>'gerak/'+n+'.webp')].map(file=>{
 const img=new Image();img.src=root+file;return img
})]
Promise.allSettled(images.map(img=>img.decode())).then(()=>stage.dataset.ready='true')
