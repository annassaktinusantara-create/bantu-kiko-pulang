'use strict'
// Tangis Kiko terdengar terus selama gambarnya menangis (duduk atau berjalan) dan berhenti saat ia tidak menangis.
// tangis.mp3 dan gerak/menangis.webp berasal dari detik yang sama di kiko-menangis.mp4, jadi bunyi diputar ulang
// setiap putaran gambar dan isaknya jatuh pada gerak mulutnya. Bunyi mengecil selama narasi dibacakan.
const cry=sfxBank.tangis,CRY_LOOP=GERAK.menangis.n/12
let cryTurn=-1
function cryingSince(){
 if(document.hidden||stage.classList.contains('menu-buka')||document.querySelector('dialog[open]'))return null
 for(const o of sprites)if(o.m===GERAK.menangis&&!o.el.classList.contains('keluar'))return o.start
 // Langkah sambil menangis: di cerita, dan saat loading setelah PLAY.
 const walker=world.querySelector('.actor:not(.tenang):not(.keluar)')
 return walker&&(id!==STORY.awal||stage.classList.contains('memuat'))?0:null
}
function cryTick(){
 const since=cryingSince()
 if(since===null){if(!cry.paused)cry.pause();cryTurn=-1;return}
 cry.volume=volume.efek*(audio.paused?.4:.15)
 const time=(performance.now()-since)/1000,turn=since+':'+Math.floor(time/CRY_LOOP)
 if(turn===cryTurn)return
 cryTurn=turn;cry.currentTime=time%CRY_LOOP;cry.play().catch(()=>{})
}
// setInterval, bukan requestAnimationFrame, agar bunyi juga berhenti saat tab disembunyikan.
setInterval(cryTick,60)
document.addEventListener('visibilitychange',cryTick)
