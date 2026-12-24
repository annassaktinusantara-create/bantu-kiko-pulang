'use strict'
// Dua tombol di halaman Tentang.
// Perbarui game: mengambil ulang kode dari internet (melewati cache browser), lalu memuat ulang halaman; simpanan tetap ada.
// Hapus data main: mengosongkan peta, lencana, dan cerita tersimpan setelah guru yakin (jendela yang sama dengan MAIN BARU).
function askReset(title,label){$('judul-konfirmasi').textContent=title;$('mulai').textContent=label;$('konfirmasi').showModal()}
async function refreshGame(){
 const b=$('perbarui');b.disabled=true;b.textContent='Memperbarui…'
 // Dibuka dari flashdisk atau komputer: tidak ada cache, cukup muat ulang.
 if(location.protocol!=='file:'){
  const files=[location.pathname,...[...document.querySelectorAll('script[src],link[rel=stylesheet]')].map(e=>e.src||e.href)]
  try{
   for(const r of await Promise.all(files.map(f=>fetch(f,{cache:'reload'}))))if(!r.ok)throw Error(r.url)
  }catch{b.disabled=false;b.textContent='Perbarui game';infoBoard.close();notice('Belum bisa. Periksa internet.');return}
 }
 location.reload()
}
$('perbarui').onclick=refreshGame
$('hapus-data').onclick=()=>{infoBoard.close();askReset('Hapus data main?','HAPUS')}
