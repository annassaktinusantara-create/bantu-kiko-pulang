'use strict'
// Panel suara: tombol pengeras suara di kanan bawah membuka tiga penggeser tegak
// (Cerita = narasi, Efek = SFX, Latar = suara sungai). Ketuk di batang atau geser naik-turun.
const soundBoard=$('papan-suara')
$('ulangi').innerHTML=svg('putar')
function openSound(){
 closeMenu();soundBoard.hidden=false
 $('ulang').setAttribute('aria-expanded','true');$('ulang').classList.add('terbuka')
}
function closeSound(){
 soundBoard.hidden=true
 $('ulang').setAttribute('aria-expanded','false');$('ulang').classList.remove('terbuka')
}
$('ulang').onclick=()=>soundBoard.hidden?openSound():closeSound()
// Terapkan tingkat suara ke narasi dan suara latar, lalu simpan.
function applyVolume(){
 audio.volume=volume.cerita;river.volume=.3*volume.latar
 localStorage.setItem('kiko-volume',JSON.stringify(volume))
}
for(const kind of ['cerita','efek','latar']){
 const input=$('vol-'+kind)
 input.value=Math.round(volume[kind]*100)
 const show=()=>input.parentElement.style.setProperty('--isi',input.value+'%')
 show()
 input.oninput=()=>{volume[kind]=input.value/100;show();applyVolume()}
 // Contoh bunyi setelah penggeser dilepas, supaya guru langsung mendengar hasilnya.
 input.onchange=()=>{if(kind==='efek')sfx('ding',.6);if(kind==='latar'&&river.paused){river.currentTime=0;river.play().catch(()=>{});setTimeout(()=>ambience(placeOf(id)),1500)}}
}
applyVolume()
