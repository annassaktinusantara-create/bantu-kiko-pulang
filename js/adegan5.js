'use strict'
// Koreografi adegan 5a (naik kura-kura) dan 5b (batu ternyata kuda nil).
// Susunan awal sama dengan akhir adegan 4 (Kiko di tepi kiri, kura-kura di air, batu bundar),
// lalu setiap kalimat narasi menggerakkan tokohnya. Setiap reaksi menyusun ulang panggung
// sesuai kalimat, sehingga Lanjut, Kembali, dan Ulangi tetap konsisten.
// Memakai hop, rock, KURA_X, PUNGGUNG_KURA, ATAS_BATU (adegan4.js) dan friendTo/placeFriend (adegan3.js).
const TEPI_KIRI={x:236,feet:461},TEPI_KANAN={x:1800,feet:425}
function kikoPut(x,feet,shade,rest='menangis'){
 cancelAnimationFrame(anim);if(flying){drop(flying);flying=null}
 if(!kiko)kiko={s:.5,flip:false,seq:0}
 Object.assign(kiko,{x,feet,rest,standing:shade,walking:false})
 kiko.shade?.remove();kiko.shade=shade?element('bayang',x,feet,300*kiko.s):null
}
// Jalur kura-kura tanpa batu, supaya kura-kura tidak tampak berenang di atas batu.
function riverStage(withRock=true){
 if(withRock)element('batu',1256,470)
 friend('kurakura',KURA_X,600,.66,true);cast.kurakura.obj.el.classList.add('renang');turtleLook(true)
}
function bubbleAt(x,y,n=4){
 sfx('gelembung',.5)
 for(let i=0;i<n;i++){const b=element('buih',x+40*i,y,46+i*16);b.style.height=b.style.width;b.style.animationDelay=(-i*.8)+'s'}
}
function clearBubbles(){document.querySelectorAll('.buih').forEach(b=>b.remove())}

// Gerak penanda dibuat lebih dulu daripada kalimat yang menyebutnya (mis. kura-kura sudah mengantuk dan
// tertidur sebelum kalimat "tertidur"). cueAfter() membatalkan penanda lama bila kalimat berganti atau diulang.
let cue=0
function cueReset(){cue++}
function cueAfter(ms,fn){const my=cue;setTimeout(()=>{if(my===cue)fn()},ms)}

// 5a: kura-kura tetap menghadap kiri (kepala ke arah Kiko datang). Saat tertidur, dengkurnya keluar dari mulut
// sebagai gelembung ke belakang (kiri), dan gelembung itu mendorong kura-kura mundur ke tepi kanan.
const KURA_TENGAH=1150,KURA_TEPI=1480
// Letak mulut dan ubun-ubun kura-kura yang menghadap kiri, relatif terhadap titik kakinya (skala .66).
const MULUT={dx:-180,dy:-156},UBUN={dx:-190,dy:-250}
function turtleAt(x){
 const c=cast.kurakura;if(!c)return
 c.x=x;c.flip=true;c.obj.el.style.transition='none';placeFriend(c)
}
function riderAt(x,rest='tertawa'){kikoPut(x+PUNGGUNG_KURA.dx,PUNGGUNG_KURA.feet,false,rest)}
function rideTo(x,seconds){
 friendTo('kurakura',x,seconds)
 // Huruf z ikut bergeser bersama kepala kura-kura.
 const z=document.querySelector('.zzz')
 if(z){void z.offsetWidth;z.style.transition='left '+seconds+'s linear';z.style.left=(x+UBUN.dx)+'px'}
 if(!kiko?.obj)return
 kiko.x=x+PUNGGUNG_KURA.dx
 const o=kiko.obj,el=o.el;void el.offsetWidth
 el.style.transition='left '+seconds+'s ease-in-out';el.style.left=(kiko.x-o.m.ax*o.s)+'px'
}
// Gelembung dengkur keluar dari mulut lalu melayang ke kiri-atas.
function snoreBubbles(n,big){
 const c=cast.kurakura;if(!c)return
 sfx('gelembung',big?.6:.45)
 for(let i=0;i<n;i++){
  const d=(big?60:40)+i*14,b=element('buih kiri',c.x+MULUT.dx-d/2,c.feet+MULUT.dy-d/2,d)
  b.style.height=b.style.width;b.style.animationDelay=(-i*(3.6/n))+'s'
 }
}
// Huruf "z" melayang dari kepala; kecil = mulai mengantuk, besar = tertidur pulas.
function zzz(level){
 document.querySelector('.zzz')?.remove()
 const c=cast.kurakura;if(!c||!level)return
 const z=element('zzz'+(level>1?' pulas':''),c.x+UBUN.dx,c.feet+UBUN.dy)
 z.innerHTML='<b>z</b><b>z</b><b>Z</b>'
}
function turtleSleep(level){turtleLook(!level);zzz(level)}
SETUP['05a']=()=>{
 cueReset();riverStage(false)
 kikoPut(TEPI_KIRI.x,TEPI_KIRI.feet,true,'menangis');kikoDo('tatap',{hold:true})
}
REAKSI['05a']={
 0:()=>{
  cueReset();clearBubbles();turtleAt(KURA_X);turtleSleep(0);kikoPut(TEPI_KIRI.x,TEPI_KIRI.feet,true)
  hop(KURA_X+PUNGGUNG_KURA.dx,PUNGGUNG_KURA.feet,1,()=>{kiko.rest='tertawa';kikoDo('tertawa')})
 },
 // "Mereka hampir sampai": kura-kura berenang, makin pelan, mulai mengantuk, lalu terpejam di akhir kalimat.
 1:()=>{
  cueReset();clearBubbles();turtleAt(KURA_X);turtleSleep(0);riderAt(KURA_X);kikoDo('tertawa')
  rideTo(KURA_TENGAH,3.2);sfx('air',.4)
  cueAfter(2400,()=>zzz(1));cueAfter(3400,()=>turtleSleep(1))
 },
 2:()=>{cueReset();clearBubbles();turtleAt(KURA_TENGAH);turtleSleep(2);riderAt(KURA_TENGAH,'tatap');kikoDo('kaget',{done:()=>kikoDo('tatap',{hold:true})})},
 // "Kok malah tidur?": Kiko menoleh ke kepala kura-kura; satu gelembung kecil mulai keluar dari mulut.
 3:()=>{
  cueReset();clearBubbles();turtleAt(KURA_TENGAH);turtleSleep(2);riderAt(KURA_TENGAH,'tatap')
  kiko.flip=true;kikoDo('dengar',{done:()=>kikoDo('tatap',{hold:true})})
  cueAfter(1500,()=>snoreBubbles(1))
 },
 // "Dengkurnya jadi gelembung": gelembung dari mulut, kura-kura mulai terdorong pelan.
 4:()=>{
  cueReset();clearBubbles();turtleAt(KURA_TENGAH);turtleSleep(2);riderAt(KURA_TENGAH,'tatap')
  kiko.flip=true;kikoDo('tatap',{hold:true});snoreBubbles(4);cueAfter(1200,()=>rideTo(KURA_TENGAH+60,2.5))
 },
 5:()=>{
  cueReset();clearBubbles();turtleAt(KURA_TENGAH+60);turtleSleep(2);riderAt(KURA_TENGAH+60)
  kikoDo('tertawa');snoreBubbles(6,true);rideTo(KURA_TEPI,2.6);sfx('air',.4)
 },
 6:()=>{
  cueReset();clearBubbles();turtleAt(KURA_TEPI);turtleSleep(2);riderAt(KURA_TEPI,'tatap');kikoDo('tatap',{hold:true})
  hop(TEPI_KANAN.x,TEPI_KANAN.feet,.9,()=>{kikoPut(TEPI_KANAN.x,TEPI_KANAN.feet,true,'tertawa');kikoDo('tertawa')})
 },
 7:()=>{cueReset();clearBubbles();turtleAt(KURA_TEPI);turtleSleep(2);kikoPut(TEPI_KANAN.x,TEPI_KANAN.feet,true,'tertawa');kikoDo('tertawa')}
}

// 5b: batu berkedip, timbul menjadi kuda nil, bersin, dan Kiko terlempar ke tepi kanan.
const NIL={x:1420,feet:640,s:.72},PUNGGUNG_NIL={x:1350,feet:395}
function rockEyes(on){
 const b=document.querySelector('.batu');if(!b)return
 b.classList.toggle('melek',on);if(on&&!b.children.length)b.innerHTML='<i></i><i></i>'
}
function hippo(show,rise){
 const c=cast.kudanil;if(!c)return
 drop(c.obj);c.obj=sprite('kudanil',c.x,c.feet,c.s,c.flip);c.obj.el.classList.add('renang')
 c.obj.el.style.visibility=show?'':'hidden'
 if(rise)c.obj.el.classList.add('timbul-nil')
 rock(!show)
}
SETUP['05b']=()=>{
 cueReset();riverStage()
 friend('kudanil',NIL.x,NIL.feet,NIL.s);hippo(false)
 kikoPut(TEPI_KIRI.x,TEPI_KIRI.feet,true,'menangis');kikoDo('tatap',{hold:true})
}
// Batu bergoyang sebentar (tanda batu itu hidup) sebelum kalimat "Ternyata itu kuda nil!".
function rockShake(){const b=document.querySelector('.batu');if(!b)return;b.classList.remove('goyah');void b.offsetWidth;b.classList.add('goyah')}
// Kiko terlempar dari punggung kuda nil ke rumput tepi kanan.
function throwKiko(){
 kikoPut(PUNGGUNG_NIL.x,PUNGGUNG_NIL.feet,false)
 fly(PUNGGUNG_NIL.x,PUNGGUNG_NIL.feet,TEPI_KANAN.x,TEPI_KANAN.feet,.5,1.3,()=>{kikoPut(TEPI_KANAN.x,TEPI_KANAN.feet,true,'tertawa');kikoDo('kaget',{done:()=>kikoDo('tertawa')})})
}
// Frame 26 lembar "bersin" (12 fps) adalah saat semburan bersin.
const SAAT_BERSIN=26/12*1000
REAKSI['05b']={
 // Setelah Kiko mendarat, batu berkedip sekali sebagai penanda kalimat berikutnya.
 0:()=>{cueReset();hippo(false);rockEyes(false);kikoPut(TEPI_KIRI.x,TEPI_KIRI.feet,true)
  hop(ATAS_BATU.x,ATAS_BATU.feet,1.1,()=>{kiko.rest='tertawa';kikoDo('tertawa');cueAfter(900,()=>{rockEyes(true);cueAfter(500,()=>rockEyes(false))})})},
 1:()=>{cueReset();hippo(false);rockEyes(true);kikoPut(ATAS_BATU.x,ATAS_BATU.feet,false,'tatap');kikoDo('kaget',{done:()=>kikoDo('tatap',{hold:true})});cueAfter(2000,rockShake)},
 2:()=>{cueReset();hippo(true,true);kikoPut(PUNGGUNG_NIL.x,PUNGGUNG_NIL.feet,false);kikoDo('kaget',{done:()=>kikoDo('tatap',{hold:true})});kiko.obj.el.classList.add('timbul-nil')},
 3:()=>{cueReset();hippo(true);kikoPut(PUNGGUNG_NIL.x,PUNGGUNG_NIL.feet,false);kikoDo('dengar',{hold:true});wobble('kudanil')},
 // "Kuda nil bersin": semburan bersin langsung melempar Kiko (sebelum kalimat "Kiko terlempar").
 4:()=>{cueReset();hippo(true);kikoPut(PUNGGUNG_NIL.x,PUNGGUNG_NIL.feet,false);kikoDo('kaget',{hold:true})
  const c=cast.kudanil;drop(c.obj);c.obj=sprite('bersin',c.x,c.feet,c.s,c.flip,()=>hippo(true));c.obj.el.classList.add('renang')
  cueAfter(SAAT_BERSIN,()=>{sfx('swoosh',.4);throwKiko()})},
 // Jika Kiko sudah mendarat karena bersin, ia hanya kaget lalu tertawa; jika kalimat dibuka langsung, lemparan diulang.
 5:()=>{cueReset()
  const landed=kiko&&!flying&&kiko.x===TEPI_KANAN.x
  if(landed){kikoDo('kaget',{done:()=>kikoDo('tertawa')});return}
  if(flying)return
  hippo(true);throwKiko()},
 6:()=>{cueReset();hippo(true);kikoPut(TEPI_KANAN.x,TEPI_KANAN.feet,true,'tertawa');kikoDo('dengar')},
 7:()=>{cueReset();hippo(true);kikoPut(TEPI_KANAN.x,TEPI_KANAN.feet,true,'tertawa');kikoDo('tertawa')}
}

