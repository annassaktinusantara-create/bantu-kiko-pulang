'use strict'
// Koreografi adegan 4 (tepi sungai), ditambahkan ke SETUP dan REAKSI di kiko.js.
// Kura-kura baru berenang mendekat saat kalimatnya dibaca, batu bundar baru timbul
// dari air pada kalimat "Ada juga batu bundar.", supaya gambar mengikuti cerita.
// Memakai friendTo, friendFace, dan friendShow dari adegan3.js.
const KURA_X=700,KURA_JAUH=2300
// Kura-kura bangun (mata setengah terbuka) atau tidur mendengkur. Sprite baru disisipkan di tempat sprite lama
// agar urutan tumpukan (di belakang Kiko) tidak berubah, lalu sprite lama memudar singkat.
function turtleLook(awake){
 const c=cast.kurakura;if(!c||!!c.awake===awake)return
 const old=c.obj,o=sprite(awake?'kuramelek':'kurakura',c.x,c.feet,c.s,c.flip)
 o.el.className=old.el.className.replace(' keluar','').replace(' putar','');o.el.style.visibility=old.el.style.visibility
 old.el.before(o.el);drop(old,true);c.obj=o;c.awake=awake
}
function kuraAway(){
 const c=cast.kurakura;if(!c)return
 friendShow('kurakura',false);friendTo('kurakura',KURA_JAUH)
}
function kuraIn(seconds=0){
 const c=cast.kurakura;if(!c)return
 friendShow('kurakura',true);if(c.x!==KURA_X)friendTo('kurakura',KURA_X,seconds)
}
function rock(show,rise){
 const b=document.querySelector('.batu');if(!b)return
 b.classList.toggle('sembunyi',!show)
 if(rise){b.classList.remove('timbul');void b.offsetWidth;b.classList.add('timbul');sfx('gelembung',.5)}
}
// Papan arah "seberang sungai" di pinggir sungai, berdiri setelah anak menyusun tulisannya.
// Tetap berdiri di adegan 5 karena tempatnya sama.
function standSign(fresh){
 if(document.querySelector('.papan-arah'))return
 const p=element('papan-arah'+(fresh?' baru':''),550,190);p.innerHTML='<span>seberang<br>sungai</span>';world.prepend(p)
 if(fresh)sfx('mendarat',.6)
}
SETUP['04']=()=>{
 // Batu dibuat lebih dulu supaya kura-kura (yang membawa Kiko) berenang di depannya.
 element('batu sembunyi',1256,470)
 friend('kurakura',KURA_JAUH,600,.66,true)
 cast.kurakura.obj.el.classList.add('renang');turtleLook(true);friendShow('kurakura',false)
 kikoEnter(-120,236,461,.5,2,'tenang')
}
REAKSI['04']={
 0:()=>{kuraAway();rock(false)},
 1:()=>{kuraAway();rock(false);kikoDo('menoleh')},
 2:()=>{kuraAway();rock(false);kikoDo('tatap')},
 // "Mungkin Ibu sudah pulang.": Kiko ragu, tetapi tidak menangis lagi.
 3:()=>{kuraAway();rock(false);kikoDo('menoleh',{hold:true})},
 4:()=>{rock(false);kuraIn(3);sfx('gelembung',.4);kikoDo('kaget')},
 5:()=>{kuraIn();rock(true,true);kikoDo('dengar')},
 6:()=>{kuraIn();rock(true);kikoDo('menoleh')}
}

// Lompatan Kiko (dipakai adegan 5) dan cara keluar adegan 4 (dipanggil leave() di alur.js).
const PUNGGUNG_KURA={dx:60,feet:405},ATAS_BATU={x:1420,feet:480}
function hop(x1,feet1,seconds,done){
 const k=kiko;if(!k||k.walking){done();return}
 kikoDo('tatap',{hold:true});k.shade?.remove();k.shade=null
 const o=k.obj,m=o.m,z=o.s,x0=k.x,y0=k.feet,start=performance.now()
 sfx('swoosh',.4)
 function frame(now){
  const t=Math.min(1,(now-start)/(1000*seconds)),x=x0+(x1-x0)*t,y=y0+(feet1-y0)*t-200*Math.sin(Math.PI*t)
  o.el.style.left=(x-m.ax*z)+'px';o.el.style.top=(y-m.ay*z)+'px';o.el.style.rotate=(-10*Math.sin(Math.PI*t))+'deg'
  if(t<1){anim=requestAnimationFrame(frame);return}
  o.el.style.rotate='';k.x=x1;k.feet=feet1;sfx('mendarat',.6)
  o.el.classList.remove('mendarat');void o.el.offsetWidth;o.el.classList.add('mendarat')
  done()
 }
 anim=requestAnimationFrame(frame)
}
// Setelah papan diketuk Kiko hanya menatap tujuan; aksi naik/melompat terjadi di adegan 5
// bersamaan dengan narasinya ("Kiko naik ke punggung Kura-kura.", "Kiko melompat ke atas batu.").
const KELUAR={
 '05a-kurakura':done=>{kikoDo('tatap',{hold:true});setTimeout(done,500)},
 '05b-kudanil':done=>{kikoDo('tatap',{hold:true});setTimeout(done,500)}
}
