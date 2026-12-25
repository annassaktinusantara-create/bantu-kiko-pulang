'use strict'
// Koreografi adegan 5a (naik kura-kura) dan 5b (batu ternyata kuda nil).
// Susunan awal sama dengan akhir adegan 4 (Kiko di tepi kiri, kura-kura di air, batu bundar),
// lalu setiap kalimat narasi menggerakkan tokohnya. Setiap reaksi menyusun ulang panggung
// sesuai kalimat, sehingga Lanjut, Kembali, dan Ulangi tetap konsisten.
// Memakai hop, rock, KURA_X, PUNGGUNG_KURA, ATAS_BATU (adegan4.js) dan friendTo/placeFriend (adegan3.js).
const TEPI_KIRI={x:236,feet:461},TEPI_KANAN={x:1730,feet:425}
function kikoPut(x,feet,shade,rest='tenang'){
 cancelAnimationFrame(anim);if(flying){drop(flying);flying=null}
 if(!kiko)kiko={s:.5,flip:false,seq:0}
 Object.assign(kiko,{x,feet,rest,standing:shade,walking:false})
 kiko.shade?.remove();kiko.shade=shade?element('bayang',x,feet,300*kiko.s):null
}
// 5a tanpa batu (kura-kura tidak tampak berenang di atas batu); 5b tanpa kura-kura (cabang yang tidak dipilih).
function riverStage(withRock=true,withTurtle=true){
 if(solved.has('04-sungai'))standSign()
 if(withRock)element('batu',1256,470)
 if(withTurtle){friend('kurakura',KURA_X,600,.66,true);cast.kurakura.obj.el.classList.add('renang');turtleLook(true)}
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

// 5a: kura-kura menjemput Kiko menghadap kiri, lalu berbalik dan berenang maju ke kanan. Saat mengantuk ia
// berbalik lagi menghadap kiri dan tertidur; dengkurnya keluar dari mulut sebagai gelembung ke kiri,
// dan gelembung itu mendorong kura-kura mundur ke tepi kanan.
// Saat berbalik, tempurung tetap di bawah kaki Kiko, jadi titik kaki kura-kura bergeser 2×PUNGGUNG_KURA.dx.
const BALIK=2*PUNGGUNG_KURA.dx,KURA_BERANGKAT=KURA_X+BALIK
const KURA_TENGAH=1150,KURA_TENGAH_MAJU=KURA_TENGAH+BALIK,KURA_TEPI=1480
// Letak mulut dan ubun-ubun kura-kura yang menghadap kiri, relatif terhadap titik kakinya (skala .66).
const MULUT={dx:-180,dy:-156},UBUN={dx:-190,dy:-250}
// Selisih punggung terhadap titik kaki: +dx saat menghadap kiri, -dx saat menghadap kanan.
function backDx(flip){return flip?PUNGGUNG_KURA.dx:-PUNGGUNG_KURA.dx}
function turtleAt(x,flip=true){
 const c=cast.kurakura;if(!c)return
 c.x=x;c.flip=flip;c.obj.el.style.transition='none';placeFriend(c)
}
// Kura-kura berbalik di tempat (memipih sebentar), Kiko tetap berdiri di punggungnya.
function turtleTurn(flip){
 const c=cast.kurakura;if(!c||c.flip===flip)return
 const el=c.obj.el;el.classList.remove('putar');void el.offsetWidth;el.classList.add('putar')
 cueAfter(200,()=>turtleAt(c.x+backDx(c.flip)-backDx(flip),flip))
}
function riderAt(x,rest='tertawa',flip=true){kikoPut(x+backDx(flip),PUNGGUNG_KURA.feet,false,rest)}
function rideTo(x,seconds){
 friendTo('kurakura',x,seconds)
 // Huruf z ikut bergeser bersama kepala kura-kura.
 const z=document.querySelector('.zzz')
 if(z){void z.offsetWidth;z.style.transition='left '+seconds+'s linear';z.style.left=(x+UBUN.dx)+'px'}
 if(!kiko?.obj)return
 kiko.x=x+backDx(cast.kurakura?.flip!==false)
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
 kikoPut(TEPI_KIRI.x,TEPI_KIRI.feet,true);kikoDo('tatap',{hold:true})
}
REAKSI['05a']={
 0:()=>{
  cueReset();clearBubbles();turtleAt(KURA_X);turtleSleep(0);kikoPut(TEPI_KIRI.x,TEPI_KIRI.feet,true)
  hop(KURA_X+PUNGGUNG_KURA.dx,PUNGGUNG_KURA.feet,1,()=>{kiko.rest='tertawa';kikoDo('tertawa');cueAfter(500,()=>turtleTurn(false))})
 },
 // "Mereka hampir sampai": kura-kura (sudah menghadap kanan) berenang maju, makin pelan, lalu mengantuk:
 // ia berbalik menghadap kiri, huruf z muncul, dan matanya terpejam di akhir kalimat.
 1:()=>{
  cueReset();clearBubbles();turtleAt(KURA_BERANGKAT,false);turtleSleep(0);riderAt(KURA_BERANGKAT,'tertawa',false);kikoDo('tertawa')
  rideTo(KURA_TENGAH_MAJU,2.4);sfx('air',.4,2.6)
  cueAfter(2500,()=>turtleTurn(true));cueAfter(3000,()=>zzz(1));cueAfter(3500,()=>turtleSleep(1))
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
  kikoDo('tertawa');snoreBubbles(6,true);rideTo(KURA_TEPI,2.6);sfx('air',.4,2.6)
 },
 6:()=>{
  cueReset();clearBubbles();turtleAt(KURA_TEPI);turtleSleep(2);riderAt(KURA_TEPI,'tatap');kikoDo('tatap',{hold:true})
  hop(TEPI_KANAN.x,TEPI_KANAN.feet,.9,()=>{kikoPut(TEPI_KANAN.x,TEPI_KANAN.feet,true,'tertawa');kikoDo('tertawa')})
 },
 7:()=>{cueReset();clearBubbles();turtleAt(KURA_TEPI);turtleSleep(2);kikoPut(TEPI_KANAN.x,TEPI_KANAN.feet,true,'tertawa');kikoDo('tertawa')}
}

// 5b: batu berkedip, timbul menjadi kuda nil, bersin, dan Kiko terlempar ke tepi kanan.
// Semburan bersin membuat kuda nil terdorong mundur (ke kiri), menjauh dari rumput tempat Kiko mendarat.
const NIL={x:1420,feet:640,s:.72},PUNGGUNG_NIL={x:1350,feet:395},NIL_MUNDUR=1290
function rockEyes(on){
 const b=document.querySelector('.batu');if(!b)return
 b.classList.toggle('melek',on);if(on&&!b.children.length)b.innerHTML='<i></i><i></i>'
}
function hippo(show,rise,x=NIL.x){
 const c=cast.kudanil;if(!c)return
 c.x=x
 noseTwitch(false)
 drop(c.obj);c.obj=sprite('kudanil',c.x,c.feet,c.s,c.flip);c.obj.el.classList.add('renang')
 c.obj.el.style.visibility=show?'':'hidden'
 if(rise)c.obj.el.classList.add('timbul-nil')
 rock(!show)
}
SETUP['05b']=()=>{
 cueReset();riverStage(true,false)
 friend('kudanil',NIL.x,NIL.feet,NIL.s);hippo(false)
 kikoPut(TEPI_KIRI.x,TEPI_KIRI.feet,true);kikoDo('tatap',{hold:true})
}
// Batu bergoyang sebentar (tanda batu itu hidup) sebelum kalimat "Ternyata itu kuda nil!".
function rockShake(){const b=document.querySelector('.batu');if(!b)return;b.classList.remove('goyah');void b.offsetWidth;b.classList.add('goyah')}
// Garis kedut di lubang hidung kuda nil (relatif terhadap titik kakinya, skala .72); kuat = hampir bersin.
const HIDUNG={dx:236,dy:-175}
function noseTwitch(on,strong){
 document.querySelector('.kedut')?.remove()
 const c=cast.kudanil;if(!on||!c)return
 element('kedut'+(strong?' kuat':''),c.x+HIDUNG.dx,c.feet+HIDUNG.dy).innerHTML='<i></i><i></i><i></i>'
}
// Kuda nil menarik napas sebelum bersin.
function hippoInhale(){noseTwitch(true,true);cast.kudanil?.obj.el.classList.add('tarik')}
// Kiko terlempar dari punggung kuda nil ke rumput tepi kanan.
function throwKiko(){
 kikoPut(PUNGGUNG_NIL.x,PUNGGUNG_NIL.feet,false);friendTo('kudanil',NIL_MUNDUR,.8)
 fly(PUNGGUNG_NIL.x,PUNGGUNG_NIL.feet,TEPI_KANAN.x,TEPI_KANAN.feet,.5,1.3,()=>{kikoPut(TEPI_KANAN.x,TEPI_KANAN.feet,true,'tertawa');kikoDo('kaget',{done:()=>{kikoDo('tertawa');sfx('tawa',.45)}})})
}
// Frame 26 lembar "bersin" (12 fps) adalah saat semburan bersin.
// Bunyinya mulai sedikit lebih awal, sama seperti di video asli (detik 5,55; lembar mulai detik 3,5).
const SAAT_BERSIN=26/12*1000,BUNYI_BERSIN=2000
REAKSI['05b']={
 // Setelah Kiko mendarat, batu berkedip sekali sebagai penanda kalimat berikutnya.
 0:()=>{cueReset();hippo(false);rockEyes(false);kikoPut(TEPI_KIRI.x,TEPI_KIRI.feet,true)
  hop(ATAS_BATU.x,ATAS_BATU.feet,1.1,()=>{kiko.rest='tertawa';kikoDo('tertawa');cueAfter(900,()=>{rockEyes(true);cueAfter(500,()=>rockEyes(false))})})},
 1:()=>{cueReset();hippo(false);rockEyes(true);kikoPut(ATAS_BATU.x,ATAS_BATU.feet,false,'tatap');kikoDo('kaget',{done:()=>kikoDo('tatap',{hold:true})});cueAfter(2000,rockShake)},
 2:()=>{cueReset();hippo(true,true);kikoPut(PUNGGUNG_NIL.x,PUNGGUNG_NIL.feet,false);kikoDo('kaget',{done:()=>kikoDo('tatap',{hold:true})});kiko.obj.el.classList.add('timbul-nil');cueAfter(1800,()=>noseTwitch(true))},
 // "Hidung kuda nil bergerak": hidung berkedut, lalu di akhir kalimat kuda nil menarik napas (sebelum "bersin").
 3:()=>{cueReset();hippo(true);kikoPut(PUNGGUNG_NIL.x,PUNGGUNG_NIL.feet,false);kikoDo('dengar',{hold:true});noseTwitch(true);sfx('endus',.5);cueAfter(2000,hippoInhale)},
 // "Kuda nil bersin": semburan bersin langsung melempar Kiko (sebelum kalimat "Kiko terlempar").
 4:()=>{cueReset();hippo(true);kikoPut(PUNGGUNG_NIL.x,PUNGGUNG_NIL.feet,false);kikoDo('kaget',{hold:true})
  const c=cast.kudanil;drop(c.obj);c.obj=sprite('bersin',c.x,c.feet,c.s,c.flip,()=>hippo(true,false,NIL_MUNDUR));c.obj.el.classList.add('renang')
  cueAfter(BUNYI_BERSIN,()=>sfx('bersin',.8))
  cueAfter(SAAT_BERSIN,()=>{sfx('swoosh',.4);throwKiko()})},
 // Jika Kiko sudah mendarat karena bersin, ia hanya kaget lalu tertawa; jika kalimat dibuka langsung, lemparan diulang.
 5:()=>{cueReset()
  const landed=kiko&&!flying&&kiko.x===TEPI_KANAN.x
  if(landed){kikoDo('kaget',{done:()=>kikoDo('tertawa')});return}
  if(flying)return
  hippo(true,false,NIL_MUNDUR);throwKiko()},
 6:()=>{cueReset();hippo(true,false,NIL_MUNDUR);kikoPut(TEPI_KANAN.x,TEPI_KANAN.feet,true,'tertawa');kikoDo('dengar')},
 7:()=>{cueReset();hippo(true,false,NIL_MUNDUR);kikoPut(TEPI_KANAN.x,TEPI_KANAN.feet,true,'tertawa');kikoDo('tertawa')}
}

