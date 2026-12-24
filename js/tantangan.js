'use strict'
// Mini game membaca di dalam adegan. Isinya berasal dari "tantangan" di story.js.
// Contoh pertama: adegan 2 "Panggil Kiko" (jenis "susun"): ketuk daun suku kata berurutan.
// Tidak ada bunyi gagal, batas waktu, atau pengurangan poin.
const JEJAK_HADIAH=3
// Titik tengah atas daun jawaban: setengah bawah layar, tidak menutupi Kiko (x 630–1130).
const TEMPAT_DAUN=[[430,610],[1340,610],[1650,560]]
let game=null
// Tantangan yang selesai pada permainan ini; setiap tantangan bernilai 3 jejak kaki.
const solved=new Set()
function resetSolved(){solved.clear()}
function shuffle(list){
 const out=[...list]
 for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}
 return out
}
// Menghapus mini game dari layar (selesai, dilewati guru, atau pindah kalimat/adegan).
function endGame(){
 if(!game)return
 game=null;stage.classList.remove('bermain');$('tantangan').replaceChildren()
}
// Memulai mini game adegan ini. done dipanggil setelah selesai; false bila adegan belum punya mini game.
function startGame(scene,done){
 const a=scenes[scene],t=a.tantangan
 if(t?.jenis!=='susun')return false
 stop();endGame()
 const box=$('tantangan'),code=scene.split('-')[0]
 const g=game={step:0,wrong:0,done,say:null}
 stage.classList.add('bermain');$('titik').replaceChildren()
 box.innerHTML='<div class="jejak-poin">'+svg('jejak')+'<b>'+solved.size*JEJAK_HADIAH+'</b></div>'
  +'<div class="papan-nama">'+t.jawaban.map(()=>'<span></span>').join('')+'</div>'
 shuffle(t.opsi).forEach((label,i)=>{
  const b=document.createElement('button'),[x,y]=TEMPAT_DAUN[i]
  b.className='suku';b.textContent=label;b.style.left=x+'px';b.style.top=y+'px';b.style.setProperty('--tunda',i*.15+'s')
  b.onclick=()=>pick(g,b,label);box.append(b)
 })
 markSlot()
 if(kiko&&!kiko.walking){kiko.flip=false;kikoDo('menangis')}
 say(g,t.perintah,code+'-perintah')
 return true
}
// Kalimat mini game disimpan agar tombol Ulangi dan penutupan menu membacakan bagian yang sama.
function say(g,k,key,after){g.say=()=>speak(k,key,()=>{if(game===g)after?.()});g.say()}
function markSlot(){
 $('tantangan').querySelectorAll('.papan-nama span').forEach((s,i)=>s.classList.toggle('giliran',i===game.step))
}
function pick(g,b,label){
 const t=scenes[id].tantangan
 if(game!==g||g.step>=t.jawaban.length)return
 if(label===t.jawaban[g.step])place(g,b,label)
 else miss(g,b)
}
// Salah pertama: daun meredup dan petunjuk dibacakan. Salah kedua: daun yang benar berdenyut.
function miss(g,b){
 const t=scenes[id].tantangan,code=id.split('-')[0]
 g.wrong++;b.classList.add('redup');b.disabled=true
 if(g.wrong>1)for(const s of $('tantangan').querySelectorAll('.suku'))s.classList.toggle('tuntun',s.textContent===t.jawaban[g.step])
 say(g,t.petunjuk[g.step],code+'-petunjuk-'+(g.step+1))
}
// Benar: daun terbang ke papan nama, lalu daun yang tadi meredup bisa dipilih lagi.
function place(g,b,label){
 const box=$('tantangan'),slot=box.querySelectorAll('.papan-nama span')[g.step],t=scenes[id].tantangan
 b.disabled=true;b.classList.remove('tuntun');b.classList.add('terbang')
 const board=slot.parentElement
 const dx=board.offsetLeft+slot.offsetLeft+slot.offsetWidth/2-(b.offsetLeft+b.offsetWidth/2)
 const dy=board.offsetTop+slot.offsetTop+slot.offsetHeight/2-(b.offsetTop+b.offsetHeight/2)
 sfx('swoosh',.4)
 b.animate([{transform:'none'},{transform:'translate('+dx+'px,'+dy+'px) scale(.8)'}],{duration:500,easing:'ease-in-out',fill:'forwards'})
 g.step++;g.wrong=0
 for(const s of box.querySelectorAll('.redup')){s.classList.remove('redup');s.disabled=false}
 markSlot()
 const last=g.step===t.jawaban.length
 if(last){stop();box.querySelectorAll('.suku:not(.terbang)').forEach(s=>s.classList.add('gugur'))}
 setTimeout(()=>{
  if(game!==g)return
  b.remove();slot.textContent=label;slot.classList.add('isi');sfx('ding',.5)
  if(last)win(g);else if(kiko&&!kiko.walking)kikoDo('menoleh',{hold:true})
 },500)
}
// Selesai: Kiko tertawa, kata dibaca bersama, tiga jejak kaki didapat, lalu cerita berlanjut.
function win(g){
 const t=scenes[id].tantangan,code=id.split('-')[0]
 $('tantangan').querySelector('.papan-nama').classList.add('jadi')
 if(kiko&&!kiko.walking)kikoDo('tertawa')
 say(g,t.baca,code+'-baca',()=>{
  reward()
  say(g,t.pujian,code+'-pujian',()=>{endGame();g.done()})
 })
}
function reward(){
 solved.add(id)
 const box=$('tantangan'),count=box.querySelector('.jejak-poin'),total=solved.size*JEJAK_HADIAH
 for(let i=0;i<JEJAK_HADIAH;i++){
  const p=document.createElement('div');p.className='jejak-baru';p.innerHTML=svg('jejak')
  p.style.animationDelay=i*.3+'s';p.onanimationend=()=>p.remove();box.append(p)
 }
 sfx('ding',.6)
 count.querySelector('b').textContent=total;count.classList.add('tambah')
}
// Tombol Lanjut di menu guru melewati mini game.
function skipGame(){const g=game;endGame();g.done()}
