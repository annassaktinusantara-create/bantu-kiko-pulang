'use strict'
// Adegan 6 (desa) memakai video Gemini yang dibuat tembus pandang (assets/video/06-ibu.webm, dibuat oleh
// dokumentasi/kerja/video-ibu.py). Videonya 26 dtk: 15 dtk video menempel poster diambil utuh,
// lalu disambung 11 dtk terakhir video pelukan. Ibu menempel poster "DI CARI KIKO" (0-13 dtk),
// turun ke empat kaki dan diam (13,6 dtk), menoleh (13,6-15,5 dtk), lalu bertemu dan memeluk Kiko (16-26 dtk).
// Tulisan dan gambar poster sudah ada di dalam video, jadi tidak ada lagi tulisan HTML di atas poster.
// Setiap kalimat memutar rentang videonya sendiri, sehingga Lanjut, Kembali, dan Ulangi tetap konsisten.
// Jika peramban tidak bisa memutar WebM tembus pandang, adegan memakai gambar Ibu diam seperti sebelumnya.
const ibuClip=document.createElement('video')
ibuClip.muted=true;ibuClip.playsInline=true;ibuClip.preload='auto';ibuClip.className='ibu-video'
ibuClip.src='assets/video/06-ibu.webm'
const VIDEO_IBU=!!ibuClip.canPlayType('video/webm; codecs="vp9"')
// Letak video di dunia desa: skala .85 dari 1280x720, kaki Ibu di y 575 (dunia), poster di dinding rumah.
const DESA={left:821,top:28,s:.85},KAKI_DESA=575,KIKO_DESA=.64
// Titik Kiko berdiri sebelum digantikan Kiko di dalam video (tengah kaki Kiko video pada detik 16).
const TEMU_X=DESA.left+400*DESA.s
// Ibu menempel poster sekali, lalu menunggu diam di DIAM dengan keempat kaki di tanah sampai kalimat 4.
// Di kalimat 4 Ibu menoleh mencari suara tawa, lalu diam lagi di TOLEH. KIKO_MUNCUL: Kiko video mulai tampak.
const DIAM=13.63,TOLEH=15.5,KIKO_MUNCUL=16
let ibuLoop=null,ibuStop=null
// Memutar video dari detik "from" (null = lanjut dari posisi sekarang). "loop" berupa rentang [awal, akhir]
// yang diulang, atau satu angka: detik video berhenti dan diam.
function ibuPlay(from,loop){
 if(from!=null)ibuClip.currentTime=from
 ibuLoop=Array.isArray(loop)?loop:null;ibuStop=Array.isArray(loop)?null:loop
 if(ibuStop!=null&&ibuClip.currentTime>=ibuStop-.03){ibuClip.pause();return}
 ibuClip.play().catch(()=>{});watchStop()
}
function stopAt(t){if(ibuStop!=null&&t>=ibuStop-.03){ibuClip.pause();ibuClip.currentTime=ibuStop;return true}}
// Diperiksa setiap frame agar video berhenti tepat di DIAM, tidak terlambat sampai gerak berikutnya.
function watchStop(){ibuClip.requestVideoFrameCallback?.((now,m)=>{if(ibuStop!=null&&!stopAt(m.mediaTime))watchStop()})}
ibuClip.ontimeupdate=()=>{if(stopAt(ibuClip.currentTime))return;if(ibuLoop&&ibuClip.currentTime>=ibuLoop[1])ibuClip.currentTime=ibuLoop[0]}
// Jika kalimat diulang atau dilompati, video dipindah ke awal rentang kalimat itu.
function ibuAt(lo,hi,start,loop){
 const t=ibuClip.currentTime
 ibuPlay(t<lo||t>hi?start:null,loop)
}
// Kiko web dimunculkan lagi bila kalimat sebelum pelukan dibuka setelah Kiko video tampil.
function kikoBack(x,rest='dengar'){
 if(kiko&&(kiko.obj||kiko.walking))return
 kikoPut(x,KAKI_DESA,true,rest);kiko.s=KIKO_DESA;kiko.shade.style.width=300*KIKO_DESA+'px';kikoDo(rest)
}
function kikoHide(){if(kiko){cancelAnimationFrame(anim);drop(kiko.obj);kiko.shade?.remove();kiko=null}}
function line6(n,kikoRest,before){
 if(!VIDEO_IBU)return
 if(n<6)kikoBack(n===5?TEMU_X:520,kikoRest)
 before?.()
}
SETUP['06']=()=>{
 cueReset()
 if(!VIDEO_IBU){desaStill();return}
 element('bayang',1560,KAKI_DESA+4,430)
 ibuClip.style.left=DESA.left+'px';ibuClip.style.top=DESA.top+'px';ibuClip.width=1280*DESA.s
 world.append(ibuClip);ibuPlay(0,DIAM);cast.ibu={}
 // Bunyi kertas saat poster menyentuh dinding (detik 1,8 video).
 sfxLater(1800,'kertas',.5)
 kikoEnter(-200,520,KAKI_DESA,KIKO_DESA,3,'tenang')
}
// Kiko web memudar tepat saat Kiko di video muncul, lalu pelukan diulang pada rentang 20,33–23,75 dtk:
// dua frame itu paling mirip (selisih 1,8 dari 255), jadi sambungan ulangnya tidak tersentak.
const PELUK=[20.33,23.75]
function hugStart(from=KIKO_MUNCUL){if(kiko){cancelAnimationFrame(anim);drop(kiko.obj,true);kiko.shade?.remove();kiko=null}ibuPlay(from,PELUK)}
REAKSI['06']={
 0:()=>{cueReset();if(!VIDEO_IBU)return kikoDo('kaget');line6(0,'tenang',()=>ibuAt(0,DIAM+.05,0,DIAM));kikoDo('kaget')},
 // "Ibu sedang menempel poster": Kiko menoleh ke arah Ibu dan diam memandang (bukan gerak "dengar" yang dipakai lagi di kalimat 3).
 1:()=>{cueReset();line6(1,'tenang',()=>ibuAt(0,DIAM+.05,2.5,DIAM));kikoDo('menoleh',{hold:true})},
 // "Tulisannya Dicari Kiko": Kiko menatap poster.
 2:()=>{cueReset();line6(2,'tatap',()=>ibuAt(5,DIAM+.05,6.5,DIAM));kikoDo('tatap',{hold:true})},
 // "Kok kumisku miring, Bu?": Kiko bertanya, lalu mulai terkikik sebelum kalimat "Kiko pun tertawa".
 3:()=>{cueReset();line6(3,'dengar',()=>ibuAt(5,DIAM+.05,6.5,DIAM));kikoDo('dengar');cueAfter(2300,()=>{if(kiko&&!kiko.walking){kiko.rest='tertawa';kikoDo('tertawa');sfx('tawa',.5)}})},
 // "Kiko pun tertawa": tawa dari kalimat 3 berlanjut tanpa mulai ulang; Ibu menoleh mencari suara tawa, lalu diam.
 4:()=>{cueReset();line6(4,'tertawa',()=>ibuAt(5,TOLEH+.05,DIAM,DIAM));kikoDo('tertawa');if(VIDEO_IBU)cueAfter(2000,()=>ibuPlay(null,TOLEH))},
 // "Ibu, aku di sini!": Kiko berlari ke Ibu; begitu sampai, Kiko video menggantikannya dan pelukan dimulai
 // (sebelum kalimat "Ibu memeluk Kiko erat-erat").
 5:()=>{
  cueReset();if(!VIDEO_IBU)return
  line6(5,'tatap',()=>ibuAt(DIAM,TOLEH+.05,DIAM,TOLEH))
  kikoWalkTo(TEMU_X,()=>{kiko.rest='tatap';kikoDo('tatap',{hold:true});cueAfter(500,hugStart)})
 },
 6:()=>{cueReset();if(!VIDEO_IBU)return hugStill();if(kiko||ibuClip.currentTime<KIKO_MUNCUL)hugStart()},
 7:()=>{cueReset();if(!VIDEO_IBU)return;if(kiko||ibuClip.currentTime<KIKO_MUNCUL)hugStart(PELUK[0])},
 8:()=>{cueReset();if(!VIDEO_IBU)return;if(kiko||ibuClip.currentTime<KIKO_MUNCUL)hugStart(PELUK[0])}
}
// Cadangan tanpa video: Ibu diam di depan rumah, poster di dinding, Kiko berjalan ke pelukan Ibu.
function desaStill(){
 element('poster',1030,175).innerHTML='DI CARI<br>KIKO';sfxLater(900,'kertas',.5)
 element('bayang',1552,664,428);ibu.width=701;ibu.className='idle napas'
 ibu.style.left=(1552-350)+'px';ibu.style.top=(669-701*.844)+'px';world.append(ibu)
 kikoEnter(-200,685,681,.82,3.6)
}
function hugStill(){
 const k=kiko;if(!k||k.walking)return
 drop(k.obj);k.shade?.remove();kiko=null
 walk(k.x,1260,k.feet,k.s,1.1,k.rest,()=>{kiko={x:1260,feet:k.feet,s:k.s,flip:false,rest:'tertawa',standing:true};kikoDo('tertawa')})
}
