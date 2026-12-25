'use strict'
// Efek suara, termasuk suara hewan dari video aset (dokumentasi/kerja/suara-video.py), dari assets/audio/sfx. Sumber dan lisensi: produksi/sfx/SUMBER.md.
// Suara dimuat lebih dulu dan diputar dari salinan, sehingga suara yang sama bisa tumpang tindih.
const SFX_FILE=['semak','langkah','gelembung','air','swoosh','peluit','mendarat','kertas','ding','klik','konfirmasi','meong-1','meong-2','meong-3','bersin','endus','langkah-bot','tawa','tangis']
// Tingkat suara (0–1) per jenis, diatur dari panel suara dan disimpan di peramban.
const volume=Object.assign({cerita:1,efek:.8,latar:.6},JSON.parse(localStorage.getItem('kiko-volume')||'{}'))
const sfxBank={}
for(const name of SFX_FILE){const a=new Audio('assets/audio/sfx/'+name+'.mp3');a.preload='auto';sfxBank[name]=a}
// Salinan yang sedang berbunyi dicatat agar bisa dihentikan saat pindah adegan.
const sfxPlaying=new Set()
// len (detik, opsional) memotong suara panjang, mis. percikan dari rekaman sungai 22 detik, dengan memudar.
function sfx(name,level=.6,len){
 const a=sfxBank[name]?.cloneNode();if(!a)return
 // Salinan suara sungai ikut membawa atribut loop; efek sekali bunyi tidak boleh berulang.
 a.loop=false;a.volume=Math.min(1,level*volume.efek);a.startedAt=performance.now()
 sfxPlaying.add(a);a.onended=()=>sfxPlaying.delete(a)
 a.play().catch(()=>sfxPlaying.delete(a))
 if(len)setTimeout(()=>sfxFade(a),len*1000)
}
function sfxFade(a){
 const step=()=>{if(a.paused)return;a.volume=Math.max(0,a.volume-.04);if(a.volume>0)setTimeout(step,40);else{a.pause();sfxPlaying.delete(a)}}
 step()
}
// Saat pindah adegan, efek dari adegan lama dihentikan; bunyi tombol yang baru saja diketuk dibiarkan selesai.
function sfxStopAll(){
 const now=performance.now()
 for(const a of sfxPlaying)if(now-a.startedAt>300){a.pause();sfxPlaying.delete(a)}
}
// Bunyi tertunda hanya diputar bila adegan belum berganti.
function sfxLater(ms,name,level){const scene=id;setTimeout(()=>{if(id===scene)sfx(name,level)},ms)}
// Dua meong berurutan (dipotong dari suara video Bubu, assets/raw_video/bubu-meniru.mp4).
function meow(){sfx('meong-1',.7);sfxLater(1300,'meong-2',.7)}
// Suara latar sungai berulang pelan selama Kiko berada di sungai.
const river=sfxBank.air;river.loop=true;river.volume=.3*volume.latar
function ambience(place){if(place==='sungai')river.play().catch(()=>{});else river.pause()}
// Setiap tombol berbunyi klik; papan pilihan cabang berbunyi konfirmasi.
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return
 sfx(b.closest('#pilih')?'konfirmasi':'klik',.5)
},true)
