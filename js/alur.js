'use strict'
// Alur cerita yang berjalan sendiri: anak cukup mengetuk PLAY dan memilih cabang.
let id=STORY.awal,line=0,trail=[],session=0,track=0,timer,autoTimer,glow=0,leaving=false
const audio=new Audio()
// Tempo untuk pembaca pemula: sorotan per suku kata, kalimat utuh menyala, lalu jeda.
const JEDA=2000,PER_SUKU=550,UTUH=700
function notice(msg){
 clearTimeout(timer);$('pesan').textContent=msg
 if(msg)timer=setTimeout(()=>$('pesan').textContent='',3300)
}
function stop(){
 ++track;clearTimeout(autoTimer);cancelAnimationFrame(glow)
 audio.onended=audio.onerror=audio.onloadedmetadata=null;audio.pause()
 $('ulangi').classList.remove('berbunyi')
 $('teks').querySelector('.aktif')?.classList.remove('aktif')
}
function later(fn,ms){clearTimeout(autoTimer);autoTimer=setTimeout(fn,ms)}
// Susun kalimat sebagai suku kata agar bisa disorot satu per satu.
function writeLine(k){
 const box=$('teks'),parts=[]
 box.replaceChildren();box.setAttribute('aria-label',k.teks)
 for(const part of k.sukuKata.match(/[a-z]+|[^a-z]/gi)){
  if(part==='·'){const dot=document.createElement('i');dot.textContent=part;box.append(dot)}
  else if(/[a-z]/i.test(part)){const span=document.createElement('span');span.textContent=part;parts.push(span);box.append(span)}
  else box.append(part)
 }
 fitLine(box)
 box.classList.remove('muncul');void box.offsetWidth;box.classList.add('muncul')
 return parts
}
// Kalimat panjang dikecilkan agar tidak menabrak tombol Ulangi, paling kecil 64 px.
function fitLine(box){
 box.style.fontSize=''
 const room=box.clientWidth,need=box.scrollWidth
 if(need>room)box.style.fontSize=Math.max(64,Math.floor(96*room/need))+'px'
}
// Sorot suku kata merata sepanjang durasi (rekaman atau perkiraan waktu baca).
function sweep(parts,token,seconds,clock,done){
 let active=-1
 function step(){
  if(track!==token)return
  const t=clock(),next=Math.min(parts.length-1,Math.floor(t/seconds*parts.length))
  if(next!==active){parts[active]?.classList.remove('aktif');parts[next]?.classList.add('aktif');active=next}
  if(t<seconds)glow=requestAnimationFrame(step)
  else{parts[active]?.classList.remove('aktif');done()}
 }
 step()
}
function read(){
 speak(scenes[id].kalimat[line],id.split('-')[0]+'-'+String(line+1).padStart(2,'0'),()=>later(next,JEDA-UTUH))
}
// Menampilkan dan membacakan satu kalimat (cerita atau mini game), lalu memanggil done.
function speak(k,key,done){
 stop()
 const token=track,parts=writeLine(k)
 const finish=()=>{
  if(track!==token)return
  $('ulangi').classList.remove('berbunyi');$('teks').classList.add('utuh')
  later(()=>{$('teks').classList.remove('utuh');done()},UTUH)
 }
 function silent(){
  if(track!==token)return
  const start=performance.now(),seconds=parts.length*PER_SUKU/1000+.4
  sweep(parts,token,seconds,()=>(performance.now()-start)/1000,finish)
 }
 audio.onerror=silent
 audio.onloadedmetadata=()=>{
  if(track!==token)return
  $('ulangi').classList.add('berbunyi')
  audio.play().then(()=>sweep(parts,token,Math.max(.5,audio.duration-.3),()=>audio.currentTime,()=>{})).catch(silent)
 }
 audio.onended=finish
 audio.src='assets/audio/narasi/'+key+'.mp3'
}
// Mini game di tengah cerita muncul setelah kalimat "setelah" di story.js; won: sudah selesai atau dilewati.
function next(won=false){
 const a=scenes[id]
 if(!won&&startGame(id,line,()=>next(true)))return
 if(line<a.kalimat.length-1){trail.push([id,line]);line++;showLine();return}
 const options=Object.entries(a.pilihan||{})
 // Adegan 1 berakhir dengan ajakan, jadi anak menjawab sendiri lewat papan MAU!.
 if(options.length>1||id==='06-desa'||id===scenes[STORY.awal].pilihan.PLAY)showChoices(options)
 else if(KETUK[id])showChoices([[KETUK[id],a.berikutnya]])
 else leave(1,a.berikutnya||options[0]?.[1])
}
// Kiko berjalan keluar ke arah tujuan sebelum adegan berganti.
// Mini game "setelah pilihan" diselesaikan dahulu (won) tanpa mengubah jalan yang dipilih anak.
function leave(dx,dest,won=false){
 if(leaving)return
 if(!won&&startGame(id,'pilihan',()=>leave(dx,dest,true))){stage.classList.remove('memilih');return}
 leaving=true;stop();stage.classList.remove('memilih')
 if(id==='06-desa'){go(dest);return}
 if(KELUAR[dest])KELUAR[dest](()=>go(dest))
 else kikoExit(dx||1,()=>go(dest))
}
function go(dest){
 stop();leaving=false
 if(id==='06-desa'){trail=[];resetSolved()}else trail.push([id,line])
 id=dest;line=0;showScene()
}
function showChoices(options){
 const box=$('pilih');box.replaceChildren();sfx('ding',.35)
 options.forEach(([label,dest],i)=>{
  const b=document.createElement('button'),[x,y]=PAPAN[id]?.[i]||[960,640]
  // Papan MAIN LAGI di desa berupa papan kayu tua, serasi dengan rumah dan pagar bambu.
  b.className='papan '+(id==='06-desa'?'kayu':i?'hijau':'kuning');b.style.left=x+'px';b.style.top=y+'px'
  b.innerHTML='<span>'+label+svg(label==='Ikut jejak'?'jejak':label==='Ikut suara'?'suara':id==='06-desa'?'putar':'lanjut')+'</span>'
  b.onclick=()=>leave(x-(kiko?.x??x),dest);box.append(b)
 })
 if(id==='06-desa'){showSummary(box);clearProgress()}
 stage.classList.add('memilih')
}
function showLine(){
 const a=scenes[id]
 endGame();stage.classList.remove('memilih')
 react(id,line)
 $('titik').innerHTML=a.kalimat.map((_,i)=>'<i class="'+(i<line?'dulu':i===line?'kini':'')+'"></i>').join('')
 read()
}
const readyClips=new Map()
function clip(a){
 if(!a||!KLIP.includes(a.video))return null
 if(!readyClips.has(a.video)){
  const v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='auto';v.src=a.video;readyClips.set(a.video,v)
 }
 return readyClips.get(a.video)
}
// Di tempat yang sama cukup kedip singkat; pindah tempat memakai tirai lingkaran.
let shownPlace=''
function showScene(back=false){
 const seq=++session,home=id===STORY.awal,place=home?'':placeOf(id)
 const cut=!home&&shownPlace&&place!==shownPlace?'gelap':'sekilas'
 stop();endGame();sfxStopAll();stage.classList.add(cut);if(cut==='gelap')sfx('swoosh',.45)
 setTimeout(()=>{if(seq===session){shownPlace=place;draw(seq,home,back)}},home?0:cut==='gelap'?700:220)
}
function draw(seq,home,back){
 const a=scenes[id]
 illustrate(id)
 // Tempat yang dibuka dicatat untuk peta (peta.js), adegan terakhir untuk LANJUTKAN (simpan.js).
 rememberPlace(id);saveProgress()
 stage.classList.toggle('beranda',home)
 stage.classList.remove('gelap','sekilas','memilih')
 $('film').querySelector('video')?.pause();$('film').replaceChildren()
 ambience(home?'':placeOf(id))
 $('awal').hidden=!home;$('cerita').hidden=home;$('layar').hidden=!home;if(home){closeMenu();openHome()}
 $('teks').replaceChildren();$('titik').replaceChildren()
 for(const dest of a.pilihan?Object.values(a.pilihan):[a.berikutnya])clip(scenes[dest])
 const v=clip(a)
 const start=()=>{if(seq===session&&!home)later(showLine,back?0:1200)}
 if(!v||back||a.bingkaiDiam===0){start();return}
 v.loop=home;v.currentTime=0;v.onended=start
 v.onerror=()=>{v.remove();start()};$('film').append(v)
 v.play().catch(()=>{v.remove();start()})
}
$('mundur').onclick=()=>{
 stop();const prev=trail.pop()
 leaving=false
 if(!prev){id=STORY.awal;line=0;showScene();return}
 const sameScene=prev[0]===id;[id,line]=prev
 if(sameScene)showLine();else showScene(true)
}
// Ulangi memutar ulang kalimat beserta gerak Kiko pada kalimat itu.
$('ulangi').onclick=()=>game?game.say():showLine()
$('lanjut').onclick=()=>{stop();if(game)skipGame();else next()}
$('baru').onclick=()=>{stop();askReset('Mulai dari awal?','MAIN BARU')}
$('batal').onclick=()=>{$('konfirmasi').close();resume()}
$('mulai').onclick=()=>{$('konfirmasi').close();forgetPlaces();forgetBadges();clearProgress();resetSolved();trail=[];id=STORY.awal;line=0;leaving=false;showScene()}
$('layar').onclick=$('layar-menu').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{notice('Layar penuh tidak tersedia.')}}
document.onfullscreenchange=()=>{
 const on=!!document.fullscreenElement
 $('layar').innerHTML=svg(on?'kecil':'layar')
 $('layar-menu').replaceChildren();$('layar-menu').insertAdjacentHTML('afterbegin',svg(on?'kecil':'layar')+(on?'Layar kecil':'Layar penuh'));$('layar-menu').setAttribute('aria-label',on?'Keluar dari layar penuh':'Layar penuh')
 $('layar').setAttribute('aria-label',on?'Keluar dari layar penuh':'Layar penuh')
 resize()
}
