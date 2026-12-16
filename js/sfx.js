'use strict'
// Efek suara (non-hewan) dari assets/audio/sfx. Sumber dan lisensi: produksi/sfx/SUMBER.md.
// Suara dimuat lebih dulu dan diputar dari salinan, sehingga suara yang sama bisa tumpang tindih.
const SFX_FILE=['semak','langkah','gelembung','air','swoosh','peluit','mendarat','kertas','ding','klik','konfirmasi','meong-1','meong-2','meong-3']
// Tingkat suara (0–1) per jenis, diatur dari panel suara dan disimpan di peramban.
const volume=Object.assign({cerita:1,efek:.8,latar:.6},JSON.parse(localStorage.getItem('kiko-volume')||'{}'))
const sfxBank={}
for(const name of SFX_FILE){const a=new Audio('assets/audio/sfx/'+name+'.mp3');a.preload='auto';sfxBank[name]=a}
function sfx(name,level=.6){
 const a=sfxBank[name]?.cloneNode();if(!a)return
 a.volume=Math.min(1,level*volume.efek);a.play().catch(()=>{})
}
// Dua meong berurutan (dipotong dari suara video Bubu, assets/raw_video/bubu-meniru.mp4).
function meow(){sfx('meong-1',.7);setTimeout(()=>sfx('meong-2',.7),1300)}
// Suara latar sungai berulang pelan selama Kiko berada di sungai.
const river=sfxBank.air;river.loop=true;river.volume=.3*volume.latar
function ambience(place){if(place==='sungai')river.play().catch(()=>{});else river.pause()}
// Setiap tombol berbunyi klik; papan pilihan cabang berbunyi konfirmasi.
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return
 sfx(b.closest('#pilih')?'konfirmasi':'klik',.5)
},true)
