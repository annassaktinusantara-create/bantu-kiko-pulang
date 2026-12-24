'use strict'
// Aset dimuat selagi menu awal terbuka. Setelah PLAY, bar berjalan paling sedikit LAMA_MUAT sambil Kiko
// mengitari pohon; bila aset belum siap, bar menunggu sungguhan (paling lama BATAS_MUAT agar tidak macet).
const LAMA_MUAT=2600,BATAS_MUAT=15000,loadBar=$('muat-bar')
function mediaReady(m){return new Promise(ok=>{
 if(m.readyState>=3||m.error)return ok()
 m.addEventListener('canplaythrough',ok,{once:true});m.addEventListener('error',ok,{once:true})
})}
const loadWaits=[...images.map(img=>img.decode().catch(()=>{})),mediaReady(ibuClip),...Object.values(sfxBank).map(mediaReady),document.fonts.ready]
let loaded=0
for(const w of loadWaits)w.then(()=>{if(++loaded===loadWaits.length)stage.dataset.siap='true'})
// Menutup menu awal, menampilkan bar, lalu menjalankan start (adegan 1, lanjutan, atau tempat di peta).
function enterStory(start){
 if(stage.classList.contains('memuat'))return
 closeSound();stage.classList.add('memuat');openingFrom(-1.5)
 const begin=performance.now()
 function step(){
  const time=performance.now()-begin,part=Math.min(time/LAMA_MUAT,loaded/loadWaits.length)
  const done=part>=1||time>BATAS_MUAT,shown=done?1:part
  loadBar.style.setProperty('--isi',shown);loadBar.setAttribute('aria-valuenow',Math.round(shown*100))
  if(!done){setTimeout(step,50);return}
  setTimeout(()=>{stage.classList.remove('memuat');start()},250)
 }
 step()
}
// Layar awal digambar di sini karena berkas ini dimuat terakhir: semua fungsi menu sudah ada.
showScene()
