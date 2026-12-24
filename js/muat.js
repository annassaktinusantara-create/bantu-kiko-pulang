'use strict'
// Layar muat: bar maju setiap satu aset (gambar, video Ibu, efek suara, huruf) siap.
// Layar judul baru terbuka setelah semuanya siap; batas 15 detik agar layar tidak pernah macet.
// Layar judul digambar di sini karena berkas ini dimuat terakhir: semua fungsi menu sudah ada.
showScene()
const loadScreen=$('muat'),loadBar=$('muat-bar')
function mediaReady(m){return new Promise(ok=>{
 if(m.readyState>=3||m.error)return ok()
 m.addEventListener('canplaythrough',ok,{once:true});m.addEventListener('error',ok,{once:true})
})}
const loadWaits=[...images.map(img=>img.decode().catch(()=>{})),mediaReady(ibuClip),...Object.values(sfxBank).map(mediaReady),document.fonts.ready]
let loaded=0
function loadStep(part){loadBar.style.setProperty('--isi',part);loadBar.setAttribute('aria-valuenow',Math.round(part*100))}
loadWaits.forEach(w=>w.then(()=>loadStep(++loaded/loadWaits.length)))
const loadMinimum=new Promise(ok=>setTimeout(ok,1500))
Promise.race([Promise.all(loadWaits),new Promise(ok=>setTimeout(ok,15000))]).then(()=>loadMinimum).then(()=>{
 loadStep(1)
 setTimeout(()=>{loadScreen.classList.add('selesai');setTimeout(()=>{loadScreen.hidden=true},600)},450)
})
