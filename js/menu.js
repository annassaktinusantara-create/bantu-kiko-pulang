'use strict'
// Menu guru: satu tombol di kiri bawah membuka papan berisi Peta, Kembali, Lanjut, Layar penuh, dan Main baru.
// Narasi berhenti selama menu atau peta terbuka, lalu dilanjutkan dari kalimat yang sama saat ditutup.
const menuBoard=$('papan-menu')
function openMenu(){
 closeSound();stop();menuBoard.hidden=false;stage.classList.add('menu-buka')
 $('menu').setAttribute('aria-expanded','true');$('menu').innerHTML=svg('tutup')
}
function closeMenu(){
 // Panel suara (suara.js) bisa belum termuat saat layar pertama digambar.
 if(typeof closeSound==='function')closeSound()
 menuBoard.hidden=true;stage.classList.remove('menu-buka')
 $('menu').setAttribute('aria-expanded','false');$('menu').innerHTML=svg('menu')
}
function resume(){if(id===STORY.awal)return;if(game)game.say();else if(!stage.classList.contains('memilih')&&!leaving)read()}
$('menu').onclick=()=>{if(menuBoard.hidden)openMenu();else{closeMenu();resume()}}
// Menu tetap terbuka saat Kembali, Lanjut, atau Layar penuh diketuk, supaya guru bisa mengetuk berkali-kali;
// hanya Peta dan Main baru (yang membuka jendela) menutupnya. Tombol menu sendiri berfungsi buka/tutup.
for(const key of ['buka-peta','baru'])$(key).addEventListener('click',closeMenu,{capture:true})
