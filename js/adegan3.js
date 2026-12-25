'use strict'
// Koreografi adegan 3a (Bebek) dan 3b (Bubu), ditambahkan ke SETUP dan REAKSI di kiko.js.
// Setiap reaksi memastikan keadaan panggung sesuai kalimat, sehingga Lanjut, Kembali,
// dan Ulangi tetap menampilkan tokoh di tempat yang benar.

// Tokoh teman: letak, arah hadap, gerak pindah, goyah, dan menunjuk.
function placeFriend(c){
 const o=c.obj,m=o.m,z=o.s
 o.el.style.left=(c.x-(c.flip?m.w-m.ax:m.ax)*z)+'px';o.el.style.top=(c.feet-m.ay*z)+'px'
 o.el.style.transform=c.flip?'scaleX(-1)':''
}
function friendTo(name,x,seconds=0){
 const c=cast[name];if(!c)return
 c.x=x;c.obj.el.style.transition=seconds?'left '+seconds+'s linear':'none';placeFriend(c)
}
function friendFace(name,flip){const c=cast[name];if(c&&c.flip!==flip){c.flip=flip;c.obj.el.style.transition='none';placeFriend(c)}}
function friendShow(name,on){const c=cast[name];if(c)c.obj.el.style.visibility=on?'':'hidden'}
function wobble(name,strong){
 const el=cast[name]?.obj.el;if(!el)return
 el.classList.remove('goyah','goyah-kuat');void el.offsetWidth;el.classList.add(strong?'goyah-kuat':'goyah')
}
function point(x,y){if(!document.querySelector('.panah'))element('panah',x,y,170).innerHTML=svg('lanjut')}
function unpoint(){document.querySelector('.panah')?.remove()}
// Kiko yang dilewati kalimatnya (Lanjut) langsung dipindah ke tempat seharusnya.
function kikoAt(x){if(kiko&&!kiko.walking&&Math.abs(kiko.x-x)>5){kiko.x=x;kiko.shade?.remove();kiko.shade=element('bayang',x,kiko.feet,300*kiko.s)}}

// 3a: Kiko mengikuti jejak bot ke kanan; Bebek baru datang berjalan saat kalimat "kok ada sepatu?".
const BEBEK_X=1298
function bebekAway(){unpoint();friendFace('bebek',true);friendTo('bebek',2250)}
function bebekIn(seconds=0){
 const c=cast.bebek;if(!c)return
 unpoint();bootBack();friendFace('bebek',true)
 if(c.x!==BEBEK_X){friendTo('bebek',BEBEK_X,seconds);if(seconds)sfx('langkah-bot',.5)}
}
// "Satu bot hampir lepas": Bebek diam (frame 0 tanpa bot depan), bot depan terpisah merosot
// dan bergoyang sampai telapak kaki terlihat, lalu tertahan sampai anak menemukan kata "bot" (bootFix). Potongan dibuat oleh
// dokumentasi/kerja/bot-bebek.py; letak bot di sel 414x612 adalah (208, 432).
const KAKI='<svg class="kaki" viewBox="-4 -4 78 34"><path d="M0 10Q10 0 30 4L70 14Q60 26 40 24L8 22Q-2 18 0 10Z" fill="#f7a440" stroke="#4a2a12" stroke-width="4" stroke-linejoin="round"/></svg>'
function bootSlip(){
 const c=cast.bebek;if(!c)return
 bootBack()
 const m=c.obj.m,z=c.obj.s,box=element('bebek-diam',c.x-(c.flip?m.w-m.ax:m.ax)*z,c.feet-m.ay*z,m.w*z)
 box.style.height=m.h*z+'px';box.style.setProperty('--z',z);if(c.flip)box.style.transform='scaleX(-1)'
 box.innerHTML='<img src="'+root+'bebek-satu-bot.webp" alt="">'+KAKI+'<img class="bot" src="'+root+'bot.webp" alt="">'
 c.obj.el.style.visibility='hidden'
}
// Bot didorong masuk lagi, lalu Bebek kembali memakai gambar geraknya.
function bootFix(){
 const box=document.querySelector('.bebek-diam');if(!box)return
 box.classList.add('pasang')
 box.querySelector('.bot').onanimationend=()=>{if(box.isConnected){bootBack();sfx('mendarat',.5)}}
}
function bootBack(){
 document.querySelector('.bebek-diam')?.remove()
 if(cast.bebek)cast.bebek.obj.el.style.visibility=''
}
function bebekPoint(){bebekIn();friendFace('bebek',false);point(1450,400)}
SETUP['03a']=()=>{
 for(let i=0;i<5;i++){const f=element('jejak tampak',900+i*200,600+(i%2)*40,110);f.innerHTML=svg('jejak');f.style.animationDelay=(i*.25)+'s'}
 friend('bebek',2250,668,.86,true)
 kikoEnter(-200,680,680,.81,3,'tenang')
}
REAKSI['03a']={
 0:bebekAway,
 1:()=>{bebekIn(2.4);kikoDo('kaget')},
 2:()=>{bebekIn();kikoDo('dengar')},
 3:()=>bebekIn(),
 4:()=>{bebekIn();wobble('bebek',false)},
 5:()=>{bebekIn();bootSlip();sfx('swoosh',.35);kikoDo('kaget')},
 6:()=>{bebekIn();kikoDo('dengar')},
 7:()=>{bebekPoint();kikoDo('tenang')}
}

// 3b: Kiko mengintip dari balik semak kiri; Bubu bersembunyi di semak kanan lalu melompat keluar.
const KIKO_3B=800,BUBU_X=1320
function bubuAway(){unpoint();friendShow('bubu',false);friendFace('bubu',false);friendTo('bubu',1640)}
function bubuIn(hop=false){
 const c=cast.bubu;if(!c)return
 unpoint();friendFace('bubu',false);friendShow('bubu',true)
 if(c.x!==BUBU_X){
  friendTo('bubu',BUBU_X,hop?.8:0)
  if(hop){c.obj.el.classList.remove('loncat');void c.obj.el.offsetWidth;c.obj.el.classList.add('loncat');sfx('semak',.5)}
 }
}
function bubuPoint(){bubuIn();friendFace('bubu',true);point(1460,360)}
// Mengintip: pose tatap ditahan lalu digerakkan naik-turun dan miring di balik semak depan.
function peek(){
 if(!kiko||kiko.walking||Math.abs(kiko.x-420)>5||kiko.obj?.el.classList.contains('intip'))return
 kikoDo('tatap',{hold:true});kiko.obj?.el.classList.add('intip')
}
function shakeBush(){
 const b=document.querySelector('.semak.kanan');if(!b)return
 b.classList.remove('goyang');void b.offsetWidth;b.classList.add('goyang');sfx('semak',.6)
}
SETUP['03b']=()=>{
 friend('bubu',1640,660,.8);friendShow('bubu',false)
 kiko={x:420,feet:699,s:.84,flip:false,rest:'tenang',seq:0}
 kiko.shade=element('bayang',420,699,250);peek()
 element('semak depan besar',20,360,800)
 element('semak depan kanan',1420,436,440)
}
REAKSI['03b']={
 0:()=>{bubuAway();peek()},
 1:()=>{bubuAway();kikoWalkTo(KIKO_3B)},
 2:()=>{bubuAway();kikoAt(KIKO_3B);shakeBush();meow();kikoDo('kaget')},
 3:()=>{kikoAt(KIKO_3B);bubuIn(true);kikoDo('kaget')},
 4:()=>{kikoAt(KIKO_3B);bubuIn();meow();kikoDo('tenang')},
 5:()=>{kikoAt(KIKO_3B);bubuIn();kikoDo('dengar')},
 6:()=>{kikoAt(KIKO_3B);bubuPoint();kikoDo('dengar')},
 7:()=>{kikoAt(KIKO_3B);bubuPoint();kikoDo('tenang')}
}
