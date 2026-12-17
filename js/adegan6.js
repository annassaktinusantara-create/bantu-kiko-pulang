'use strict'
// Adegan 6 (desa) memakai video Gemini "adegan terakhir (gabungan 10-11)" yang dibuat tembus pandang
// (assets/video/06-ibu.webm, dibuat oleh dokumentasi/kerja/video-ibu.cjs). Videonya berisi dua bagian:
// Ibu memasang poster (0-13 dtk) dan Ibu bertemu lalu memeluk Kiko (13-30 dtk).
// Setiap kalimat memutar rentang videonya sendiri, sehingga Lanjut, Kembali, dan Ulangi tetap konsisten.
// Jika peramban tidak bisa memutar WebM tembus pandang, adegan memakai gambar Ibu diam seperti sebelumnya.
const ibuClip=document.createElement('video')
ibuClip.muted=true;ibuClip.playsInline=true;ibuClip.preload='auto';ibuClip.className='ibu-video'
ibuClip.src='assets/video/06-ibu.webm'
const VIDEO_IBU=!!ibuClip.canPlayType('video/webm; codecs="vp9"')
// Letak video di dunia desa: skala .85 dari 1280x720, kaki Ibu di y 575 (dunia), poster di dinding rumah.
const DESA={left:821,top:28,s:.85},KAKI_DESA=575,KIKO_DESA=.64
// Titik Kiko berdiri sebelum digantikan Kiko di dalam video (tengah kaki Kiko video pada detik 20).
const TEMU_X=DESA.left+400*DESA.s
let ibuLoop=null
// Memutar video dari detik "from" (null = lanjut dari posisi sekarang), lalu mengulang rentang "loop".
function ibuPlay(from,loop){
 if(from!=null)ibuClip.currentTime=from
 ibuLoop=loop;ibuClip.play().catch(()=>{})
}
ibuClip.ontimeupdate=()=>{if(ibuLoop&&ibuClip.currentTime>=ibuLoop[1])ibuClip.currentTime=ibuLoop[0]}
// Jika kalimat diulang atau dilompati, video dipindah ke awal rentang kalimat itu.
function ibuAt(lo,hi,start,loop){
 const t=ibuClip.currentTime
 ibuPlay(t<lo||t>hi?start:null,loop)
}
// Tulisan dan gambar jelek Kiko ditempel di atas kertas kosong dalam video (teks tetap HTML).
function posterShow(show){document.querySelector('.poster-video')?.classList.toggle('tampak',show)}
// Kiko web dimunculkan lagi bila kalimat sebelum pelukan dibuka setelah Kiko video tampil.
function kikoBack(x,rest='dengar'){
 if(kiko&&(kiko.obj||kiko.walking))return
 kikoPut(x,KAKI_DESA,true,rest);kiko.s=KIKO_DESA;kiko.shade.style.width=300*KIKO_DESA+'px';kikoDo(rest)
}
function kikoHide(){if(kiko){cancelAnimationFrame(anim);drop(kiko.obj);kiko.shade?.remove();kiko=null}}
function line6(n,kikoRest,before){
 if(!VIDEO_IBU)return
 posterShow(n>=2)
 if(n<6)kikoBack(n===5?TEMU_X:520,kikoRest)
 before?.()
}
SETUP['06']=()=>{
 if(!VIDEO_IBU){desaStill();return}
 element('bayang',1560,KAKI_DESA+4,430)
 ibuClip.style.left=DESA.left+'px';ibuClip.style.top=DESA.top+'px';ibuClip.width=1280*DESA.s
 world.append(ibuClip);ibuPlay(0,[6.5,12.8]);cast.ibu={}
 const p=element('poster-video',DESA.left+222*DESA.s,DESA.top+124*DESA.s)
 p.innerHTML='DI CARI<br>KIKO'
 setTimeout(()=>sfx('kertas',.5),900)
 kikoEnter(-200,520,KAKI_DESA,KIKO_DESA,3)
}
REAKSI['06']={
 0:()=>{if(!VIDEO_IBU)return kikoDo('kaget');line6(0,'menangis',()=>ibuAt(0,6.5,0,[6.5,12.8]));kikoDo('kaget')},
 1:()=>line6(1,'dengar',()=>ibuAt(0,6.5,2.5,[6.5,12.8])),
 2:()=>{line6(2,'dengar',()=>ibuAt(5,13,6.5,[6.5,12.8]));sfx('kertas',.4);kikoDo('dengar')},
 3:()=>{line6(3,'dengar',()=>ibuAt(5,13,6.5,[6.5,12.8]));kikoDo('dengar')},
 4:()=>{line6(4,'tertawa',()=>ibuAt(5,13,6.5,[6.5,12.8]));kikoDo('tertawa')},
 // "Ibu, aku di sini!": Ibu turun dan menoleh, Kiko berlari ke dekat poster tempat Kiko video muncul.
 5:()=>{
  if(!VIDEO_IBU)return
  line6(5,'tatap',()=>ibuAt(12.5,19.6,13,[14,19.6]))
  kikoWalkTo(TEMU_X,()=>{kiko.rest='tatap';kikoDo('tatap',{hold:true})})
 },
 // Kiko web digantikan Kiko di video tepat pada detik 20, lalu pelukan diulang lembut.
 6:()=>{if(!VIDEO_IBU)return hugStill();posterShow(true);kikoHide();ibuPlay(20,[25,29.5])},
 7:()=>{if(!VIDEO_IBU)return;posterShow(true);if(kiko||ibuClip.currentTime<20){kikoHide();ibuPlay(20,[25,29.5])}},
 8:()=>{if(!VIDEO_IBU)return;posterShow(true);if(kiko||ibuClip.currentTime<20){kikoHide();ibuPlay(25,[25,29.5])}}
}
// Cadangan tanpa video: Ibu diam di depan rumah, poster di dinding, Kiko berjalan ke pelukan Ibu.
function desaStill(){
 element('poster',1030,175).innerHTML='DI CARI<br>KIKO';setTimeout(()=>sfx('kertas',.5),900)
 element('bayang',1552,664,428);ibu.width=701;ibu.className='idle napas'
 ibu.style.left=(1552-350)+'px';ibu.style.top=(669-701*.844)+'px';world.append(ibu)
 kikoEnter(-200,685,681,.82,3.6)
}
function hugStill(){
 const k=kiko;if(!k||k.walking)return
 drop(k.obj);k.shade?.remove();kiko=null
 walk(k.x,1260,k.feet,k.s,1.1,()=>{kiko={x:1260,feet:k.feet,s:k.s,flip:false,rest:'tertawa',standing:true};kikoDo('tertawa')})
}
